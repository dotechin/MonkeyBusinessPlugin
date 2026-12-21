#!/usr/bin/env bash

set -Eeuo pipefail

readonly dotnet_dir="${DOTNET_ROOT:-"$HOME/.dotnet"}"
readonly installer="$(mktemp)"

cleanup() {
    rm -f "$installer"
}
trap cleanup EXIT

if command -v dotnet >/dev/null 2>&1 &&
    dotnet --list-sdks | awk '$1 ~ /^11\./ { found = 1 } END { exit !found }'; then
    echo ".NET 11 SDK is already installed."
else
    echo "Downloading the official .NET SDK installer..."
    curl --fail --silent --show-error --location \
        https://dot.net/v1/dotnet-install.sh \
        --output "$installer"

    chmod +x "$installer"
    "$installer" --channel 11.0 --install-dir "$dotnet_dir"
fi

path_line='export PATH="$HOME/.dotnet:$PATH"'

profiles=("$HOME/.profile")
[[ -f "$HOME/.bashrc" ]] && profiles+=("$HOME/.bashrc")
[[ -f "$HOME/.zshrc" ]] && profiles+=("$HOME/.zshrc")

for profile in "${profiles[@]}"; do
    if ! grep -Fqx "$path_line" "$profile" 2>/dev/null; then
        printf '\n# .NET SDK installed for this user\n%s\n' "$path_line" >> "$profile"
    fi
done

export DOTNET_ROOT="$dotnet_dir"
export PATH="$dotnet_dir:$PATH"

echo
dotnet --version
echo "The .NET 11 SDK is ready. Restart your shell or run: export PATH=\"$dotnet_dir:\$PATH\""
