#!/bin/bash
set -euo pipefail

DOMAIN="${MAIL_DOMAIN:-incigroupdesign.az}"
HOST="${MAIL_HOSTNAME:-mail.${DOMAIN}}"
ADMIN_EMAIL="${MAIL_ADMIN_EMAIL:-admin@${DOMAIN}}"
PASS="${MAIL_BOOTSTRAP_PASS:-inci2026}"
USERS="${MAIL_BOOTSTRAP_USERS:-info,destek,office,director,art-director,finance,sales,design,hr}"
API="${MAIL_API_BASE:-http://127.0.0.1/admin}"
LOG=/data/bootstrap.log

log() { echo "[mailbox-bootstrap] $*" | tee -a "$LOG"; }

# Wait for local HTTP
for i in $(seq 1 90); do
  if curl -fsS "$API/install/server" -o /dev/null 2>/dev/null || curl -fsS "http://127.0.0.1/" -o /dev/null 2>/dev/null; then
    break
  fi
  sleep 2
done

# If DB broken (no users table) but server.ini exists → wipe install markers and re-init
NEED_INSTALL=0
if [ ! -f /data/server.ini ]; then
  NEED_INSTALL=1
elif [ -f /data/users.db ]; then
  HAS_USERS=$(sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null || true)
  if [ -z "$HAS_USERS" ]; then
    log "broken DB (no users table) — resetting install markers"
    mkdir -p /data/bootstrap-backup
    ts=$(date +%s)
    mv /data/users.db "/data/bootstrap-backup/users.db.$ts" 2>/dev/null || true
    mv /data/server.ini "/data/bootstrap-backup/server.ini.$ts" 2>/dev/null || true
    NEED_INSTALL=1
  fi
else
  NEED_INSTALL=1
fi

if [ "$NEED_INSTALL" = "1" ]; then
  log "running initial install via /admin/install/server"
  sleep 5
  # CSRF token is required; keep cookies from GET
  curl -sS -c /tmp/poste.ck -b /tmp/poste.ck "$API/install/server" -o /tmp/install.get || true
  TOKEN=$(sed -n 's/.*name="install\[_token\]" value="\([^"]*\)".*/\1/p' /tmp/install.get | head -1)
  log "csrf token len=${#TOKEN}"
  CODE=$(curl -sS -c /tmp/poste.ck -b /tmp/poste.ck -o /tmp/install.out -w "%{http_code}" \
    -X POST "$API/install/server" \
    -H 'Content-Type: application/x-www-form-urlencoded' \
    --data-urlencode "install[hostname]=${HOST}" \
    --data-urlencode "install[superAdmin]=${ADMIN_EMAIL}" \
    --data-urlencode "install[superAdminPassword]=${PASS}" \
    --data-urlencode "install[_token]=${TOKEN}" || echo "000")
  log "install HTTP $CODE"
  log "install body: $(head -c 1200 /tmp/install.out 2>/dev/null | tr '\n' ' ')"

  if ! sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null | grep -q users; then
    log "HTTP install did not create schema — trying doctrine:schema:create"
    (cd /opt/admin && php bin/console doctrine:schema:create --no-interaction --env=prod) >>"$LOG" 2>&1 || true
    (cd /opt/admin && php bin/console list --raw --env=prod) >>"$LOG" 2>&1 || true
  fi
  sleep 3
  if ! sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null | grep -q users; then
    log "ERROR: users table still missing after install — abort mailbox create"
    exit 1
  fi
fi

# Ensure domain
log "ensure domain $DOMAIN"
curl -sS -u "${ADMIN_EMAIL}:${PASS}" -X POST "$API/api/v1/domains" \
  -H 'Content-Type: application/json' \
  -d "{\"name\":\"${DOMAIN}\"}" >>"$LOG" 2>&1 || true

IFS=',' read -r -a ARR <<< "$USERS"
for localpart in "${ARR[@]}"; do
  localpart=$(echo "$localpart" | tr -d '[:space:]')
  [ -z "$localpart" ] && continue
  EMAIL="${localpart}@${DOMAIN}"
  log "upsert mailbox $EMAIL"
  # create
  curl -sS -u "${ADMIN_EMAIL}:${PASS}" -X POST "$API/api/v1/boxes" \
    -H 'Content-Type: application/json' \
    -d "{\"email\":\"${EMAIL}\",\"passwordPlaintext\":\"${PASS}\",\"name\":\"${localpart}\"}" >>"$LOG" 2>&1 || true
  # update password if already existed
  curl -sS -u "${ADMIN_EMAIL}:${PASS}" -X PATCH "$API/api/v1/boxes/${EMAIL}" \
    -H 'Content-Type: application/json' \
    -d "{\"passwordPlaintext\":\"${PASS}\"}" >>"$LOG" 2>&1 || true
done

log "DONE — try Roundcube login with ${PASS}"
