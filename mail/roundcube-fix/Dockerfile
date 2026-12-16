FROM roundcube/roundcubemail:1.6.9-apache

USER root
RUN set -eux; \
    a2dismod mpm_event || true; \
    a2dismod mpm_worker || true; \
    a2enmod mpm_prefork; \
    apache2ctl -M | head -n 40

COPY custom.css /var/www/html/skins/elastic/custom.css

ENV ROUNDCUBEMAIL_SKIN=elastic \
    ROUNDCUBEMAIL_DB_TYPE=sqlite \
    ROUNDCUBEMAIL_USE_HTTPS=true
