#!/bin/sh
# Check a normal GET against the policy for this HTTPS site.
set -eu
cd "$(dirname "$0")/.."
headers=$(curl -fsS --max-time 15 -D - -o /dev/null https://stack.lauterstar.com/)
headers=$(printf "%s" "$headers" | tr -d '\r') || exit 1
printf '%s\n' "$headers" | grep -Eq '^HTTP/[^ ]+ 200( |$)' || exit 1
failed=0
while read -r directive name value; do
  [ "$directive" = add_header ] || continue
  value=${value%\" always;}
  value=${value#\"}
  if ! printf '%s\n' "$headers" | grep -Fxiq "$name: $value"; then
    echo "Missing or different: $name"
    failed=1
  fi
done < deploy/stack-https.conf
exit "$failed"
