# İNCİ BAROCCO Mail — Railway + Cloudflare (poste.io)

## Canlı URL-lər

| Servis | URL |
|--------|-----|
| Website | https://website-production-687b.up.railway.app |
| Mail + Roundcube (poste.io) | https://mail-production-768a.up.railway.app |
| SMTP TCP proxy | `hayabusa.proxy.rlwy.net:43631` → container :25 |

## poste.io daxilində

- **Admin panel:** `/admin` (ilk açılışda admin şifrəsi yaradın)
- **Roundcube webmail:** `/webmail`
- Mailbox-ları Admin → Virtual Accounts-dan yaradın (`info@YOURDOMAIN` və s.)

## Cloudflare DNS (domain bağlayanda)

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| CNAME | `mail` / `webmail` | `mail-production-768a.up.railway.app` | Proxied OK (HTTP) |
| A/AAAA | `mx` və ya mail host | Railway TCP proxy hostunun IP-si **və ya** real VPS IP | **DNS only** |
| MX | `@` | `mail.YOURDOMAIN` | priority 10 |
| TXT | `@` | `v=spf1 mx a:mail.YOURDOMAIN ~all` | DNS only |
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; rua=mailto:postmaster@YOURDOMAIN` | DNS only |
| TXT | DKIM | poste.io Admin → DNS qeydlərindən kopyalayın | DNS only |

### Vacib: Port 25

Railway TCP proxy **təsadüfi yüksək port** verir (`:43631`). Klassik MX isə həmişə **port 25** gözləyir.

**Production üçün tövsiyə (ən dəqiq yol):**
1. Kiçik bir VPS (Hetzner/DO) — orada eyni `analogic/poste.io` və ya `docker-mailserver` + Roundcube
2. Cloudflare-də MX → VPS IP (DNS only, boz bulud)
3. Railway-də yalnız **website** qalsın; webmail-i VPS-də `webmail.YOURDOMAIN` ilə göstərin

**Müvəqqəti (test):** Roundcube UI Railway-də işləyir; göndərmə/alma üçün VPS və ya Cloudflare Email Routing + xarici SMTP lazımdır.

## Brend

Roundcube Elastic skin üçün qızıl/noir CSS: `mail/roundcube/custom.css`  
poste.io-da custom CSS Admin və ya volume ilə əlavə edilə bilər.

## İlkin hesablar (nümunə)

Admin paneldə yaradın:
- `info@YOURDOMAIN`
- `postmaster@YOURDOMAIN`
- `hello@YOURDOMAIN`
