#!/usr/bin/env bash
# Publish the notes: commit and push changes in notes/ to main. A push to main rebuilds the site.
# Only notes/ is committed; anything else in the working copy (site code) is left alone.
#
#   notes/_scripts/publish.sh                 interactive: shows changes, asks, commits, pushes
#   notes/_scripts/publish.sh "post: qaryz"   same, with your own commit message
#   notes/_scripts/publish.sh -y              skip the confirmation
#   notes/_scripts/publish.sh -n              dry run: show what would be published and stop
set -euo pipefail

# Always act on the repo this script lives in, wherever it is called from (e.g. via an alias)
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

yes=0; dry=0; message=""
for arg in "$@"; do
  case "$arg" in
    -y|--yes) yes=1 ;;
    -n|--dry-run) dry=1 ;;
    -h|--help) sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) message="$arg" ;;
  esac
done

branch="$(git branch --show-current)"
if [ "$branch" != "main" ]; then
  echo "You are on '$branch'. Notes are published only from 'main'." >&2
  echo "Switch with: git switch main   (your unsaved notes come with you)" >&2
  exit 1
fi

if [ -z "$(git status --porcelain -- notes)" ]; then
  echo "Nothing to publish: no changes in notes/."
  exit 0
fi

echo "Changes to publish (notes/ only):"
git status --short -- notes
echo

if [ "$dry" -eq 1 ]; then
  echo "Dry run: nothing committed or pushed."
  exit 0
fi

if [ "$yes" -ne 1 ]; then
  read -r -p "Commit and push to main (this rebuilds the public site)? [y/N] " answer
  case "$answer" in y|Y|yes) ;; *) echo "Cancelled."; exit 1 ;; esac
fi

git add -A -- notes
# `-- notes` commits only notes/, even if other files are staged.
# The pre-commit hook runs here; if it blocks, nothing is committed or pushed.
git commit -q -m "${message:-notes: update}" -- notes
# main also gets merged pull requests: take them first, keeping any unsaved code as it is.
git pull -q --rebase --autostash origin main
git push -q origin main
echo
echo "Pushed. The site rebuilds in about a minute: https://almaz.design"
