#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${PGDATABASE:?Select the source database}" "${BACKUP_DIR:?Set a private backup directory}"
mkdir -p "$BACKUP_DIR"
file="$BACKUP_DIR/olive-$(date -u +%Y%m%dT%H%M%SZ).dump"
pg_dump --no-owner --no-acl -Fc -f "$file.partial"
pg_restore -l "$file.partial" >/dev/null
mv "$file.partial" "$file"
echo "$file"
