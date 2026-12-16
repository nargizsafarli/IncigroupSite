#!/bin/sh
echo "[inci-mail] patch=$(cat /etc/inci-mail-patch 2>/dev/null || echo missing)"

cp /usr/local/bin/p0f-stub /usr/sbin/p0f 2>/dev/null || true
cp /usr/local/bin/p0f-stub /usr/bin/p0f 2>/dev/null || true
rm -rf /etc/s6-overlay/s6-rc.d/p0f /etc/service/p0f /etc/services.d/p0f 2>/dev/null || true

mkdir -p /opt/admin/src/Pro/Logs/File \
         /opt/admin/src/Pro/Logs/ElasticSearch \
         /opt/admin/src/API/Controller \
         /opt/admin/config/packages

cp /usr/local/share/inci-stubs/TransactionLogs.php /opt/admin/src/Pro/Logs/File/TransactionLogs.php
cp /usr/local/share/inci-stubs/DeliveryLogs.php /opt/admin/src/Pro/Logs/File/DeliveryLogs.php
cp /usr/local/share/inci-stubs/ConnectionLogs.php /opt/admin/src/Pro/Logs/File/ConnectionLogs.php
cp /usr/local/share/inci-stubs/Settings.php /opt/admin/src/Pro/Logs/ElasticSearch/Settings.php
cp /usr/local/share/inci-stubs/LogController.php /opt/admin/src/API/Controller/LogController.php
cp /usr/local/share/inci-stubs/inci.yaml /opt/admin/config/packages/inci.yaml
echo "[inci-mail] stubbed PRO logs + LogController"

if [ -d /opt/admin/upgrades ]; then
  for f in /opt/admin/upgrades/*.php; do
    [ -f "$f" ] || continue
    printf '%s\n' '<?php' '// neutralized railway' > "$f"
  done
  echo "[inci-mail] neutralized admin upgrades"
fi

rm -rf /opt/admin/var/cache 2>/dev/null || true
mkdir -p /opt/admin/var/cache
echo "[inci-mail] cleared Symfony cache"

has_users() {
  [ -f /data/users.db ] || return 1
  sqlite3 /data/users.db "SELECT name FROM sqlite_master WHERE type='table' AND name='users';" 2>/dev/null | grep -q users
}
if [ -f /data/server.ini ] && ! has_users; then
  echo "[inci-mail] EARLY wipe incomplete install"
  mkdir -p /data/bootstrap-backup
  ts=$(date +%s)
  mv /data/server.ini "/data/bootstrap-backup/server.ini.$ts" 2>/dev/null || true
  mv /data/users.db "/data/bootstrap-backup/users.db.$ts" 2>/dev/null || true
fi

exit 0
