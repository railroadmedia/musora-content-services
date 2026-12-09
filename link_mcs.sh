#!/bin/bash
# Points a consumer's node_modules/musora-content-services at this checkout.
# Usage: ./link_mcs.sh [consumer folder in applications/, default musora-platform-frontend]
# On the host it reruns itself in the railenvironment manager container.

set -e

CONSUMER="${1:-musora-platform-frontend}"
MCS_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ ! -f /.dockerenv ]; then
  exec docker exec railenvironmentdocker_manager bash -ic \
    "nvm use 22 >/dev/null && '/app/${MCS_DIR#*/applications/}/link_mcs.sh' '$CONSUMER'"
fi

CONSUMER_DIR="/app/$CONSUMER"
[ -d "$CONSUMER_DIR" ] || { echo "Directory not found: $CONSUMER_DIR"; exit 1; }

echo "Installing musora-content-services dependencies..."
(cd "$MCS_DIR" && npm install)

if [ ! -d "$CONSUMER_DIR/node_modules" ]; then
  echo "Installing $CONSUMER dependencies..."
  (cd "$CONSUMER_DIR" && npm install)
fi

LINK="$CONSUMER_DIR/node_modules/musora-content-services"
rm -rf "$LINK"
ln -s "$(realpath --relative-to="$CONSUMER_DIR/node_modules" "$MCS_DIR")" "$LINK"

echo "Linked $CONSUMER/node_modules/musora-content-services to $MCS_DIR."
echo "Rerun this after npm install in $CONSUMER, which replaces the link."
