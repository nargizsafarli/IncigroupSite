#!/bin/bash
# Run before poste upgrades: wipe incomplete install so schema can be created fresh.
set -eu
LOG=/data/bootstrap.log
mkdir -p /data

has_users_table() {
  [ -f /data/users.db ] || return 1
  sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null | grep -q users
}

if [ -f /data/server.ini ] && ! has_users_table; then
  echo "[mailbox-bootstrap] EARLY wipe: server.ini without users table" | tee -a "$LOG"
  mkdir -p /data/bootstrap-backup
  ts=$(date +%s)
  mv /data/server.ini "/data/bootstrap-backup/server.ini.$ts" 2>/dev/null || true
  mv /data/users.db "/data/bootstrap-backup/users.db.$ts" 2>/dev/null || true
  # leftover install debris that can confuse admin
  rm -f /data/.installed /data/installed 2>/dev/null || true
fi

exit 0
