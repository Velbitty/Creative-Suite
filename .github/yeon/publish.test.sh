#!/usr/bin/env bash
# Run with bash .github/yeon/publish.test.sh. All pushes stay in a temporary repo.
set -euo pipefail
script=$(cd "$(dirname "$0")" && pwd)/publish.sh
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
git init -q --bare origin.git
git init -q -b main suite
cd suite
git remote add origin "$tmp/origin.git"
git -c user.name=test -c user.email=test@example.org commit -qm initial --allow-empty
git push -q origin main HEAD:refs/heads/gh-pages
old=$(git rev-parse HEAD)
echo '{"illustracy":{"revision":"test"}}' > yeon-release.json
git add yeon-release.json
export GITHUB_REPOSITORY=Velbitty/Creative-Suite GITHUB_REF=refs/heads/main
export GITHUB_STEP_SUMMARY="$tmp/summary"

sleep() { :; }
run_record() {
  local status=completed
  if [[ "$3" == null ]]; then status=in_progress; fi
  printf '{"name":"pages build and deployment","head_branch":"main","run_number":%s,"head_sha":"%s","status":"%s","conclusion":%s}\n' "$1" "$2" "$status" "$3"
}
history() {
  local current
  current=$(git rev-parse HEAD)
  run_record 154 "$old" '"success"'
  case "$scenario" in
    mismatch)
      if (( poll == 2 )); then run_record 155 "$old" '"cancelled"'; run_record 156 "$old" null; fi
      if (( poll >= 3 )); then run_record 156 "$old" '"success"'; fi
      if (( poll >= 4 )); then run_record 157 "$current" '"success"'; fi ;;
    published|changed_at_finish) run_record 157 "$current" '"success"' ;;
    superseded)
      run_record 155 "$current" '"success"'
      run_record 156 "$old" '"success"'
      if (( poll >= 2 )); then run_record 157 "$current" '"success"'; fi ;;
    parallel)
      run_record 159 "$current" '"cancelled"'
      if (( poll == 1 )); then run_record 158 "$current" null; else run_record 158 "$current" '"success"'; fi ;;
    delayed)
      run_record 159 "$current" '"cancelled"'
      if (( poll >= 4 )); then run_record 158 "$current" '"success"'; fi ;;
    stale|advanced) run_record "$((154 + poll))" "$old" '"success"' ;;
    busy) run_record 155 "$current" null ;;
    missing) ;;
  esac
}
gh() {
  local poll
  poll=$(cat poll)
  case "$2" in
    */pages) echo '{"cname":"yeony.app","build_type":"legacy","source":{"branch":"main","path":"/"}}' ;;
    */heads/main)
      if [[ "$scenario" == advanced && "$poll" == 2 ]]; then echo newer; else git rev-parse origin/main; fi ;;
    */heads/gh-pages)
      if [[ "$scenario" == changed_at_finish && "$poll" == 1 ]]; then
        echo newer
      elif [[ "$scenario" == mismatch && ! -e lag && "$(git rev-parse origin/gh-pages)" != "$old" ]]; then
        touch lag
        echo "$old"
      else git rev-parse origin/gh-pages; fi ;;
    */actions/runs\?*)
      poll=$((poll + 1))
      echo "$poll" > poll
      history | jq -sc '{workflow_runs:.}' ;;
    --method)
      [[ "$3" == POST && "$4" == */pages/builds ]] || return 2
      echo "$poll" >> requests
      echo queued ;;
    *) return 2 ;;
  esac
}

check() {
  local scenario=$1 rc=0
  echo 0 > poll
  : > requests
  set +e
  (source "$script") > log 2>&1
  rc=$?
  set -e
  if [[ "$rc" != "$2" || "$(paste -sd, requests)" != "$3" ]] || ! grep -Fq "$4" log; then
    cat log
    echo "FAIL $scenario, exit $rc, build requests at polls $(paste -sd, requests)"
    exit 1
  fi
  echo "PASS $scenario"
}

# The first case also creates a real release commit and simulates ref lag.
check mismatch 0 1,3 'Pages #157'
grep -q 'Waiting for both refs' log
test "$(git rev-parse origin/main)" = "$(git rev-parse origin/gh-pages)"
check published 0 '' 'Pages #157'
check superseded 0 1 'Pages #157'
check parallel 0 '' 'Pages #158'
check delayed 0 1 'Pages #158'
check advanced 1 1 'Stopping this release'
check changed_at_finish 1 '' 'Stopping this release'
check stale 1 1,2,3 'Could not verify'
check missing 1 1,10,19 'Could not verify'
check busy 1 '' 'busy=true'
