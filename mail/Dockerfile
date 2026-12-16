FROM analogic/poste.io:latest

USER root

COPY scripts/bootstrap-mailboxes.sh /usr/local/bin/bootstrap-mailboxes.sh
COPY scripts/00-inci-fix.sh /etc/cont-init.d/00-inci-fix
COPY scripts/32a-inci-schema.sh /etc/cont-init.d/32a-inci-schema
COPY stubs/ /usr/local/share/inci-stubs/

RUN set -eux; \
  printf '%s\n' '#!/bin/sh' 'exec sleep infinity' > /usr/local/bin/p0f-stub; \
  sed -i 's/\r$//' /usr/local/bin/bootstrap-mailboxes.sh /etc/cont-init.d/00-inci-fix /etc/cont-init.d/32a-inci-schema; \
  chmod 755 /usr/local/bin/p0f-stub \
            /usr/local/bin/bootstrap-mailboxes.sh \
            /etc/cont-init.d/00-inci-fix \
            /etc/cont-init.d/32a-inci-schema; \
  for p in /usr/sbin/p0f /usr/bin/p0f /usr/local/bin/p0f /opt/p0f/p0f; do \
    if [ -e "$p" ] || [ -L "$p" ]; then cp /usr/local/bin/p0f-stub "$p"; fi; \
  done; \
  printf '%s\n' \
    '#!/bin/sh' \
    '( sleep 110; /usr/local/bin/bootstrap-mailboxes.sh ) &' \
    'exit 0' \
    > /etc/cont-init.d/99-bootstrap-mailboxes; \
  chmod 755 /etc/cont-init.d/99-bootstrap-mailboxes; \
  echo "inci-poste-patched $(date -u +%Y%m%d%H%M%S)" > /etc/inci-mail-patch

ENV HTTPS=OFF \
    DISABLE_CLAMAV=TRUE \
    DISABLE_RSPAMD=TRUE \
    MAIL_DOMAIN=incigroupdesign.az \
    MAIL_HOSTNAME=mail.incigroupdesign.az \
    MAIL_ADMIN_EMAIL=admin@incigroupdesign.az \
    MAIL_BOOTSTRAP_PASS=inci2026 \
    MAIL_BOOTSTRAP_USERS=info,destek,office,director,art-director,finance,sales,design,hr
