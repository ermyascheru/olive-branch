#!/usr/bin/env bash
set -euo pipefail
[[ "${PGDATABASE:-}" == olive_restore_* ]] || { echo "Use an empty olive_restore_ database"; exit 1; }
pg_restore --single-transaction --no-owner --no-acl --exit-on-error -d "$PGDATABASE" "$1"
psql -X -v ON_ERROR_STOP=1 -c 'SELECT count(*) AS restored FROM inquiries;'
