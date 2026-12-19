#!/usr/bin/env bash
set -euo pipefail
test "$GITHUB_REPOSITORY" = Velbitty/Creative-Suite
test "$GITHUB_REF" = refs/heads/main
api="repos/$GITHUB_REPOSITORY"
base=$(git rev-parse HEAD)
pages=$(git rev-parse origin/gh-pages)
git merge-base --is-ancestor "$pages" "$base" || { echo 'Pages diverged, refusing to overwrite.'; exit 1; }
if ! git diff --cached --quiet; then
  git diff --cached --stat
  git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit -m 'Publish verified app releases to yeon.pro'
fi
target=$(git rev-parse HEAD)
fetch_live() {
  curl -fsS --max-time 30 --proto '=https' --compressed "https://yeon.pro/$1?v=$target" -o "$RUNNER_TEMP/live-file" &&
    cmp -s "$RUNNER_TEMP/live-file" "$1"
}
if [[ "$target" == "$pages" && "$GITHUB_EVENT_NAME" == schedule ]] && fetch_live yeon-release.json; then
  echo 'No new releases.' >> "$GITHUB_STEP_SUMMARY"
  exit 0
fi
config=$(gh api "$api/pages")
jq -c '{cname,build_type,source,status}' <<<"$config"
jq -e '.cname=="yeon.pro" and (.source.branch=="main" or .source.branch=="gh-pages") and .source.path=="/" and .build_type=="legacy"' <<<"$config" >/dev/null
test "$(gh api "$api/git/ref/heads/main" --jq .object.sha)" = "$base"
test "$(gh api "$api/git/ref/heads/gh-pages" --jq .object.sha)" = "$pages"
if [[ "$target" != "$pages" ]]; then
  git -c 'credential.helper=!gh auth git-credential' push --atomic origin HEAD:refs/heads/main HEAD:refs/heads/gh-pages
fi
# A push made with the built-in Actions token does not start a branch Pages build.
if [[ "$target" != "$pages" ]] || ! fetch_live yeon-release.json; then
  gh api --method POST "$api/pages/builds" --jq '.status'
fi
for attempt in {1..32}; do
  if fetch_live yeon-release.json && fetch_live sw.js; then
    echo "Published and verified https://yeon.pro/ at $target" | tee -a "$GITHUB_STEP_SUMMARY"
    jq -r 'to_entries[] | "- " + .key + " · " + .value.revision' yeon-release.json >> "$GITHUB_STEP_SUMMARY"
    exit 0
  fi
  sleep 10
done
echo 'Live site did not return the expected release record and service worker.'
exit 1
