#!/bin/bash
set -euo pipefail

# --- Disable p0f (Railway blocks pcap; causes /admin 500) ---
for p in /usr/sbin/p0f /usr/bin/p0f /usr/local/bin/p0f /opt/p0f/p0f; do
  if [ -e "$p" ] || [ -L "$p" ]; then
    mv "$p" "${p}.real" 2>/dev/null || true
  fi
done
printf '%s\n' '#!/bin/sh' 'exec sleep infinity' > /usr/sbin/p0f
chmod 755 /usr/sbin/p0f
ln -sf /usr/sbin/p0f /usr/bin/p0f
for d in /etc/service/p0f /etc/services.d/p0f /etc/s6/sv/p0f; do
  rm -rf "$d" 2>/dev/null || true
done

# --- Start mailbox bootstrap in background ---
(
  sleep 45
  /usr/local/bin/bootstrap-mailboxes.sh || true
) &

# --- Hand off to poste.io original entrypoint ---
if [ -x /init ]; then
  exec /init
elif [ -x /usr/local/bin/docker-entrypoint.sh ]; then
  exec /usr/local/bin/docker-entrypoint.sh "$@"
else
  exec "$@"
fi
