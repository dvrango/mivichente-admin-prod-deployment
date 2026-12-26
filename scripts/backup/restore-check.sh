#!/usr/bin/env bash
#
# Checks that a backup can be restored: downloads a dump from R2, loads it into a TEST
# database and counts the businesses. A backup that was never restored is not a backup.
#
#   ./restore-check.sh                      # the most recent backup
#   ./restore-check.sh --fecha 2026-08-27   # a specific one
#   ./restore-check.sh --esperado 587       # fails if the count does not match
#
# SCOPE: it checks that the data is complete and loadable. It does NOT rebuild a working
# Supabase project; that is the real restore, documented in README.md.
#
# The dump holds real customer data (orders, owner contacts), so the test database lives
# only while the check runs: it is dropped on every exit, also when the check fails.
#
set -euo pipefail

# Same as backup-prod.sh: do not depend on the caller's PATH (systemd, non-interactive
# ssh, npm run). psql and rclone live outside the minimal PATH.
export PATH="/home/linuxbrew/.linuxbrew/bin:$PATH:/usr/lib/postgresql/17/bin"

R2_BUCKET="vichente-backups"
ENV_FILE="${VICHENTE_BACKUP_ENV:-$HOME/.config/vichente-backup/env}"

# The Postgres cluster where the test database is created. Defaults to the minipc's.
# The `postgres` database is never touched: that is the local development DB.
PG_HOST="${VICHENTE_PG_HOST:-100.96.221.80}"
PG_PORT="${VICHENTE_PG_PORT:-54322}"
PG_USER="${VICHENTE_PG_USER:-postgres}"
PG_PASS="${VICHENTE_PG_PASS:-postgres}"
TEST_DB="vichente_restore_test"

BACKUP_DATE=""
EXPECTED=""
while [ $# -gt 0 ]; do
  case "$1" in
    --fecha)    BACKUP_DATE="$2"; shift 2 ;;
    --esperado) EXPECTED="$2";    shift 2 ;;
    *) echo "Opción desconocida: $1" >&2; exit 1 ;;
  esac
done

export PGPASSWORD="$PG_PASS"
export PGSSLMODE=disable
PSQL_BASE=(psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" -v ON_ERROR_STOP=1 -q)

drop_test_db() {
  "${PSQL_BASE[@]}" -d postgres \
    -c "set client_min_messages = warning;" \
    -c "drop database if exists \"$TEST_DB\" with (force);"
}

# --- Cleanup ---------------------------------------------------------------

# The downloaded dump lives here in plain text. The fixed prefix lets the next run remove
# what a hard stop (kill -9, power loss) left behind.
WORK_DIR_PREFIX="${TMPDIR:-/tmp}/vichente-restore-check"
rm -rf "$WORK_DIR_PREFIX".*
WORK_DIR="$(mktemp -d "$WORK_DIR_PREFIX.XXXXXX")"
TEST_DB_CREATED=0

cleanup() {
  local status=$?
  # A second signal, or a closed terminal, must not cut the cleanup short.
  trap '' INT TERM HUP PIPE
  trap - EXIT
  if [ "$TEST_DB_CREATED" = 1 ] && ! drop_test_db; then
    echo "✗ No se pudo borrar $TEST_DB en $PG_HOST:$PG_PORT. Tiene datos reales de clientes: hay que borrarla a mano." >&2
    [ "$status" -ne 0 ] || status=1
  fi
  if ! rm -rf "$WORK_DIR"; then
    echo "✗ No se pudo borrar $WORK_DIR. Tiene el respaldo con datos reales de clientes: hay que borrarlo a mano." >&2
    [ "$status" -ne 0 ] || status=1
  fi
  exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP
# When the ssh connection drops there is no HUP: the next write fails with PIPE.
trap 'exit 141' PIPE

# First thing, before anything else can fail: remove what a hard stop left behind.
drop_test_db

log() { printf '%s  %s\n' "$(date +%H:%M:%S)" "$*"; }

# --- Configuration ---------------------------------------------------------

[ -f "$ENV_FILE" ] || { echo "Error: no existe $ENV_FILE" >&2; exit 1; }
# shellcheck disable=SC1090
set -a; . "$ENV_FILE"; set +a

# Without this, rclone warns on every call that it cannot find rclone.conf. Nothing is
# missing: the remotes are defined through environment variables, to keep secrets off disk.
export RCLONE_CONFIG=/dev/null
export RCLONE_CONFIG_R2_TYPE=s3
# The R2 token is Object Read & Write on a single bucket, on purpose: it cannot create
# buckets. By default rclone checks/creates the destination bucket before writing, and
# that returns 403 AccessDenied on CreateBucket. It only shows up when --backup-dir has
# something to move, that is, the first time something is deleted in prod, which is
# exactly how the 2026-08-28 backup failed.
export RCLONE_CONFIG_R2_NO_CHECK_BUCKET=true
export RCLONE_CONFIG_R2_PROVIDER=Cloudflare
export RCLONE_CONFIG_R2_ENDPOINT="https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com"
export RCLONE_CONFIG_R2_REGION=auto
export RCLONE_CONFIG_R2_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID"
export RCLONE_CONFIG_R2_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY"

# --- Pick and download the backup ------------------------------------------

if [ -z "$BACKUP_DATE" ]; then
  BACKUP_DATE="$(rclone lsf "r2:${R2_BUCKET}/db/" --dirs-only | sed 's#/$##' | sort | tail -1)"
  [ -n "$BACKUP_DATE" ] || { echo "Error: no hay backups en r2:${R2_BUCKET}/db/" >&2; exit 1; }
fi
log "Verificando el backup del $BACKUP_DATE"

rclone copy "r2:${R2_BUCKET}/db/${BACKUP_DATE}/" "$WORK_DIR" --stats-one-line
for f in roles.sql.gz schema.sql.gz data.sql.gz; do
  [ -f "$WORK_DIR/$f" ] || { echo "Error: al backup del $BACKUP_DATE le falta $f" >&2; exit 1; }
done
gzip -d "$WORK_DIR"/*.sql.gz

# --- Clean test database ---------------------------------------------------

log "Creando la base de prueba $TEST_DB …"
# Set before creating it: a signal between the two statements must still drop it.
TEST_DB_CREATED=1
"${PSQL_BASE[@]}" -d postgres -c "create database \"$TEST_DB\";"

PSQL_TEST=("${PSQL_BASE[@]}" -d "$TEST_DB")

# The `public` dump references schemas that Supabase manages on its own (auth, storage)
# and that a new database does not have. They are created as stubs so the foreign keys
# resolve; `auth` is not really restored, that data registers itself again.
#
# The extensions are mandatory, not a detail: the dump does NOT include `unaccent`, and
# `businesses` uses it in a generated column. Without it the CREATE TABLE fails and
# everything that depends on that table falls with it.
"${PSQL_TEST[@]}" <<'SQL'
create schema if not exists auth;
create schema if not exists storage;
create schema if not exists extensions;
create extension if not exists "unaccent"  with schema "public";
create extension if not exists "pg_trgm"   with schema "public";
create extension if not exists "pgcrypto"  with schema "extensions";
create extension if not exists "uuid-ossp" with schema "extensions";
create table if not exists auth.users (id uuid primary key);
-- The RLS policies in the dump call these functions. Without them the policies are not
-- created; it does not affect the data count, but it keeps the schema closer to prod's.
create or replace function auth.uid()  returns uuid language sql stable as $$ select null::uuid $$;
create or replace function auth.role() returns text language sql stable as $$ select null::text $$;
create or replace function auth.jwt()  returns jsonb language sql stable as $$ select null::jsonb $$;
SQL

# --- Load ------------------------------------------------------------------

# The dump sets an empty `search_path` so everything is qualified. But `businesses` has a
# generated column that calls `immutable_unaccent`, and that function is defined without
# qualifying the schema (`SELECT unaccent('unaccent', $1)`). In prod it resolves because
# the session does have `public` in the path; with an empty path it does not, and the
# CREATE TABLE fails along with everything that depends on it. This restores a usable path.
sed "s/^SELECT pg_catalog.set_config('search_path', '', false);/SELECT pg_catalog.set_config('search_path', 'public, extensions', false);/" \
  "$WORK_DIR/schema.sql" > "$WORK_DIR/schema-local.sql"

# ON_ERROR_STOP=0 on purpose: the schema has GRANTs, publications and extensions that only
# exist on the Supabase platform and fail here without invalidating the data.
log "Cargando roles y schema (se esperan errores de plataforma) …"
psql -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" -d "$TEST_DB" -q -v ON_ERROR_STOP=0 \
  -f "$WORK_DIR/roles.sql" -f "$WORK_DIR/schema-local.sql" >/dev/null 2>"$WORK_DIR/schema.err" || true

# If the table is not there, loading data makes no sense: show the real error and stop.
# The query is captured separately to tell "the table does not exist" from "psql failed":
# placed directly in the `if`, a dead psql returns an empty string and the script would
# carry on as if everything had gone well.
if ! table_missing="$("${PSQL_TEST[@]}" -tAc "select to_regclass('public.businesses') is null;")"; then
  echo "✗ FALLÓ: no se pudo consultar $TEST_DB en $PG_HOST:$PG_PORT." >&2
  exit 1
fi

if [ "$table_missing" = "t" ]; then
  echo "✗ FALLÓ: el schema no creó public.businesses. Primeros errores:" >&2
  grep -E '^psql:.*ERROR' "$WORK_DIR/schema.err" | head -10 >&2 || true
  cp "$WORK_DIR/schema.err" ./restore-check-schema.err 2>/dev/null || true
  exit 1
fi

log "Cargando data …"
# Same search_path patch as in the schema: the generated column `name_normalized` is
# evaluated row by row during the COPY, so without a usable path the whole `businesses`
# COPY fails and the table ends up empty.
sed "s/^SELECT pg_catalog.set_config('search_path', '', false);/SELECT pg_catalog.set_config('search_path', 'public, extensions', false);/" \
  "$WORK_DIR/data.sql" > "$WORK_DIR/data-local.sql"

# session_replication_role=replica turns off triggers and FKs during the load, so the
# table order does not matter and the references to auth.users do not break it.
# The COPYs of `auth.*` and `storage.*` fail here on purpose: those tables belong to the
# platform and are not recreated in the test database.
#
# Server logging is off for this session: on a failed COPY, Postgres writes part of the row
# to its log, and the local stack keeps that log after the database is gone.
{
  echo "set log_min_messages = panic;"
  echo "set log_min_error_statement = panic;"
  echo "set session_replication_role = replica;"
  cat "$WORK_DIR/data-local.sql"
} \
  | "${PSQL_TEST[@]}" -v ON_ERROR_STOP=0 >/dev/null 2>"$WORK_DIR/data.err" || true

# --- Verify ----------------------------------------------------------------

businesses="$("${PSQL_TEST[@]}" -tAc 'select count(*) from public.businesses;')"
categories="$("${PSQL_TEST[@]}" -tAc 'select count(*) from public.categories;' 2>/dev/null || echo '?')"

echo
echo "  Backup:     $BACKUP_DATE"
echo "  Negocios:   $businesses"
echo "  Categorías: $categories"
echo "  Base:       $TEST_DB en $PG_HOST:$PG_PORT (se borra al terminar)"
echo

if [ "$businesses" -lt 1 ]; then
  echo "✗ FALLÓ: la tabla businesses quedó vacía. Errores de esa tabla:" >&2
  # data.err is not kept: a failed COPY quotes the whole row, with customer data. Postgres
  # names the table in the CONTEXT that follows the error, so the error is printed only when
  # that context is about `businesses`, and the context itself never is.
  awk '/ERROR:/ { error = $0 }
       (/ERROR:.*businesses/ || /COPY businesses, line/) && error { print error; error = "" }' \
    "$WORK_DIR/data.err" | head -10 >&2 || true
  exit 1
fi

if [ -n "$EXPECTED" ] && [ "$businesses" -ne "$EXPECTED" ]; then
  echo "✗ FALLÓ: se esperaban $EXPECTED negocios y se restauraron $businesses." >&2
  exit 1
fi

echo "✓ El backup del $BACKUP_DATE es restaurable: $businesses negocios cargados."
