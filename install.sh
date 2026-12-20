#!/usr/bin/env bash
# Desire UI/UX Skill — safe installer
# Copies SKILL.md + references/ + templates/ into a target skills folder.
# Never deletes anything. If the target already exists, it is backed up
# (timestamped) before copying, unless --force is given.
#
# Usage:
#   ./install.sh [TARGET_DIR] [--force]
# Examples:
#   ./install.sh                                  # ~/.muse/skills/desire-ui-ux
#   ./install.sh ~/.muse/skills/desire-ui-ux
#   ./install.sh ./.muse/skills/desire-ui-ux --force
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${HOME}/.muse/skills/desire-ui-ux"
FORCE=0

for arg in "$@"; do
  case "$arg" in
    --force) FORCE=1 ;;
    -h|--help)
      echo "Usage: ./install.sh [TARGET_DIR] [--force]"
      exit 0
      ;;
    *) TARGET="$arg" ;;
  esac
done

if [ ! -f "$SCRIPT_DIR/SKILL.md" ]; then
  echo "Error: SKILL.md not found next to install.sh ($SCRIPT_DIR)" >&2
  exit 1
fi

if [ -e "$TARGET" ] && [ "$FORCE" -ne 1 ]; then
  BACKUP="${TARGET}.backup-$(date +%Y%m%d-%H%M%S)"
  echo "Target exists: $TARGET"
  echo "Backing it up to: $BACKUP"
  cp -R "$TARGET" "$BACKUP"
fi

mkdir -p "$TARGET/references" "$TARGET/templates"
cp "$SCRIPT_DIR/SKILL.md" "$TARGET/SKILL.md"
cp "$SCRIPT_DIR"/references/*.md "$TARGET/references/"
cp "$SCRIPT_DIR"/templates/* "$TARGET/templates/"

echo "Installed Desire UI/UX Skill to: $TARGET"
echo "Next: restart your AI agent, then ask it to use the desire-ui-ux skill."
