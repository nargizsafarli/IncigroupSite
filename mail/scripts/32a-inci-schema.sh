#!/bin/sh
# Runs after 32-database.sh (s6 sorts 32a after 32-) so empty SQLite exists.
echo "[inci-mail] ensure doctrine schema"

has_users() {
  [ -f /data/users.db ] || return 1
  sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null | grep -q users
}

if [ ! -f /data/users.db ]; then
  sqlite3 /data/users.db "VACUUM;"
fi

if ! has_users; then
  echo "[inci-mail] doctrine:schema:create"
  cd /opt/admin
  php bin/console doctrine:schema:create --no-interaction --env=prod || true
  php bin/console doctrine:schema:update --force --no-interaction --env=prod || true
fi

sqlite3 /data/users.db ".tables" 2>/dev/null | head -5
echo "[inci-mail] schema step done"
exit 0
