#!/usr/bin/env bash
# İlk mailbox-ları yaratmaq (mailserver container içində)
# İstifadə: DOMAIN=incibarocco.az PASS='StrongPass!' ./create-mailboxes.sh

set -euo pipefail
DOMAIN="${DOMAIN:-incibarocco.az}"
PASS="${PASS:-ChangeMeNow!2026}"

setup email add "info@${DOMAIN}" "${PASS}"
setup email add "postmaster@${DOMAIN}" "${PASS}"
setup email add "hello@${DOMAIN}" "${PASS}"
setup alias add "admin@${DOMAIN}" "info@${DOMAIN}"
setup config dkim

echo "DKIM public key:"
find /tmp/docker-mailserver/opendkim/keys -name "*.txt" -exec cat {} \;
echo
echo "Mailbox-lar hazırdır. Roundcube: info@${DOMAIN}"
