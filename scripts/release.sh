#!/usr/bin/env bash
# Commit, push, and tag the current version for release.
# Usage:
#   scripts/release.sh
#   scripts/release.sh "Commit message"
# The version comes from <Version> in MonkeyTransferPlugin.csproj.
# The pushed tag starts the Publish workflow.

set -Eeuo pipefail

usage() {
  cat <<'EOF'
Usage: scripts/release.sh [commit message...]

Run this from the repo after you bump the version in MonkeyTransferPlugin.csproj
and update CHANGELOG.md and README.md.

The script:
  1. reads the version from MonkeyTransferPlugin.csproj
  2. checks that the version tag does not exist yet
  3. builds and runs the tests
  4. commits all changes
  5. pushes the branch
  6. creates and pushes the version tag

If you do not give a commit message, the message is:
  Release <version> [skip version bump]
The text [skip version bump] is added when it is missing.
EOF
}

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ]; then
  usage
  exit 0
fi

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(git -C "$script_dir/.." rev-parse --show-toplevel)"
cd "$repo"

version="$(sed -n 's:.*<Version>\([^<]*\)</Version>.*:\1:p' MonkeyTransferPlugin.csproj | head -n 1 | tr -d '[:space:]')"
if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Error: could not read a version like 1.2.3 from MonkeyTransferPlugin.csproj." >&2
  exit 1
fi

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" = "HEAD" ]; then
  echo "Error: HEAD is detached. Check out a branch first." >&2
  exit 1
fi

if ! git rev-parse --abbrev-ref --symbolic-full-name '@{u}' >/dev/null 2>&1; then
  echo "Error: branch '$branch' has no upstream branch." >&2
  echo "Run this first: git push -u origin $branch" >&2
  exit 1
fi

echo "Repo:    $repo"
echo "Branch:  $branch"
echo "Version: $version"
echo

if [ "$branch" != "main" ]; then
  echo "Warning: you are on branch '$branch', not 'main'."
fi
if ! grep -q "^## \[$version\]" CHANGELOG.md; then
  echo "Warning: CHANGELOG.md has no section for $version."
fi
if ! grep -q "$version" README.md; then
  echo "Warning: README.md does not mention $version."
fi

if git rev-parse -q --verify "refs/tags/$version" >/dev/null; then
  echo "Error: tag $version already exists locally." >&2
  exit 1
fi
if git ls-remote --exit-code --tags origin "refs/tags/$version" >/dev/null 2>&1; then
  echo "Error: tag $version already exists on origin." >&2
  exit 1
fi
echo

echo "--- Build (Release) ---"
dotnet build MonkeyTransferPlugin.csproj -c Release
echo

echo "--- Tests ---"
dotnet run --project Tests/CommandAliases.Tests.csproj -c Release
echo

message="$*"
if [ -z "$message" ]; then
  message="Release $version"
fi
if [[ "$message" != *"[skip version bump]"* ]]; then
  message="$message [skip version bump]"
fi

echo "--- Changes to commit ---"
git status --short
echo

git add -A
if git diff --cached --quiet; then
  echo "No file changes to commit."
else
  git commit -m "$message"
fi
echo

echo "--- Push branch $branch ---"
git push
echo

echo "--- Create and push tag $version ---"
git tag "$version"
git push origin "$version"
echo

echo "Done. The tag push starts the Publish workflow for $version."
if command -v gh >/dev/null 2>&1; then
  echo "Check it with: gh run list --limit 5"
fi
