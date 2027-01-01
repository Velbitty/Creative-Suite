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
  git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit -m 'Publish verified app releases to yeony.app'
fi
target=$(git rev-parse HEAD)
config=$(gh api "$api/pages")
jq -c '{cname,build_type,source,status}' <<<"$config"
jq -e '.cname=="yeony.app" and (.source.branch=="main" or .source.branch=="gh-pages") and .source.path=="/" and .build_type=="legacy"' <<<"$config" >/dev/null
source_branch=$(jq -r '.source.branch' <<<"$config")

read_heads() {
  main_head=$(gh api "$api/git/ref/heads/main" --jq .object.sha)
  pages_head=$(gh api "$api/git/ref/heads/gh-pages" --jq .object.sha)
}
require_heads() {
  if [[ "$main_head" != "$1" || "$pages_head" != "$2" ]]; then
    echo "::error::Expected main=$1 gh-pages=$2, found main=$main_head gh-pages=$pages_head. Stopping this release."
    exit 1
  fi
}

read_heads
require_heads "$base" "$pages"
if [[ "$target" != "$pages" ]]; then
  git -c 'credential.helper=!gh auth git-credential' push --atomic origin HEAD:refs/heads/main HEAD:refs/heads/gh-pages
  # Wait for the push to propagate. Only the two pre-push values can be stale.
  for check in {1..12}; do
    sleep 5
    read_heads
    if [[ "$main_head" == "$target" && "$pages_head" == "$target" ]]; then break; fi
    if [[ "$main_head" != "$base" && "$main_head" != "$target" ]] ||
       [[ "$pages_head" != "$pages" && "$pages_head" != "$target" ]]; then break; fi
    echo "Waiting for both refs to reach $target ($check/12)"
  done
  require_heads "$target" "$target"
fi

# Query all SHAs. Pages can register the previous SHA even after a successful
# push. A sibling run may be cancelled while the real deployment is still busy.
pages_state() {
  gh api "$api/actions/runs?event=dynamic&per_page=25" |
    jq -er --arg branch "$source_branch" '
      [.workflow_runs[] | select(.name=="pages build and deployment" and .head_branch==$branch)] |
      (map(select(.conclusion=="success")) | max_by([.updated_at, .run_number])) as $ok |
      [max_by(.run_number).run_number // 0, any(.status!="completed"),
       $ok.run_number // 0, $ok.head_sha // "-"] | @tsv'
}

# Compare successful runs only. A cancelled sibling can have a higher number
# than a successful build. Allow 90s for each requested build to appear.
requests=0
prior_success=0
sent_at=0
for poll in {1..49}; do
  if (( poll > 1 )); then sleep 10; fi
  state=$(pages_state)
  read -r newest busy success deployed_sha <<<"$state"
  if [[ "$busy" == true ]]; then
    echo "Waiting for Pages to finish (latest run #$newest)"
    continue
  fi
  if [[ "$deployed_sha" == "$target" ]] && (( success > prior_success )); then
    read_heads
    require_heads "$target" "$target"
    echo "GitHub Pages deployment verified for https://yeony.app/ at $target (Pages #$success, $requests build requests)" | tee -a "$GITHUB_STEP_SUMMARY"
    jq -r 'to_entries[] | "- " + .key + " · " + .value.revision' yeon-release.json >> "$GITHUB_STEP_SUMMARY"
    exit 0
  fi
  if (( requests > 0 && success <= prior_success && poll - sent_at < 9 )); then continue; fi
  if (( requests >= 3 || poll == 49 )); then break; fi

  read_heads
  require_heads "$target" "$target"
  if (( requests > 0 )); then
    echo "::warning::Pages still reports #$success ($deployed_sha), expected $target. Retrying in this run."
  fi
  if (( success > prior_success )); then prior_success=$success; fi
  sent_at=$poll
  requests=$((requests + 1))
  echo "Requesting Pages build $requests/3 for $target"
  gh api --method POST "$api/pages/builds" --jq '.status'
done
echo "::error::Could not verify $target after $requests build requests. Latest Pages success #$success ($deployed_sha), busy=$busy."
exit 1
