# İNCİ BAROCCO GROUP

Tam texniki sənəd Azərbaycan dilində: **[oxu.md](./oxu.md)** (eyni məzmun aşağıdadır).

---
# Д°NCД° BAROCCO GROUP вЂ” tam texniki sЙ™nЙ™d

LГјks interyer dizayn vЙ™ tЙ™mir saytД±. Brend: **Д°NCД° BAROCCO GROUP**.  
Domain: **incigroupdesign.az** В· ЕћЙ™hЙ™r: BakД±, AzЙ™rbaycan.

Bu fayl layihЙ™nin harada durduДџunu, nЙ™ ilЙ™ qurulduДџunu, saytД±n vЙ™ poГ§tun necЙ™ iЕџlЙ™diyini dЙ™qiq tЙ™svir edir.

---

## 1. CanlД± Гјnvanlar

| NЙ™ | URL |
|----|-----|
| Sayt | https://www.incigroupdesign.az |
| Sayt (apex) | https://incigroupdesign.az |
| Instagram sЙ™hifЙ™si | https://www.incigroupdesign.az/instagram.html |
| Railway sayt (birbaЕџa) | https://website-production-687b.up.railway.app |
| Webmail (Roundcube) | https://webmail.incigroupdesign.az/webmail/ |
| Mail admin (poste.io) | https://mail.incigroupdesign.az/admin |
| Railway mail (birbaЕџa) | https://mail-production-768a.up.railway.app |
| Instagram | https://www.instagram.com/inci_barocco_design |
| WhatsApp | https://wa.me/994502540781 |

---

## 2. NЙ™ ilЙ™ qurulub (stack)

Bu **statik** saytdД±r. Backend (Node, PHP, baza) yoxdur. SЙ™hifЙ™ brauzerdЙ™ HTML + CSS + JS ilЙ™ aГ§Д±lД±r.

| Qat | Texnologiya | Harada |
|-----|-------------|--------|
| SЙ™hifЙ™ | HTML5 (`index.html`, `instagram.html`) | kГ¶k |
| Stil | CSS (`css/styles.css`, `css/instagram.css`) | kГ¶k |
| Animasiya / scroll | GSAP 3.12.5, ScrollTrigger, Lenis | CDN |
| Ећrift | Google Fonts: Playfair Display, Jost, Great Vibes | CDN |
| Veb-server | **nginx 1.27-alpine** | Docker |
| Konteyner | `Dockerfile` + `nginx.conf` | Railway `website` |
| Hosting | **Railway** (EU West) | layihЙ™ `incibarocco` |
| DNS / CDN / SSL | **Cloudflare** | `incigroupdesign.az` |
| Mail konteyneri | **poste.io** (`analogic/poste.io`) + Roundcube | Railway `mail` |
| Д°nternet poГ§tu (gГ¶ndЙ™r/al) | **Cloudflare Email Routing** в†’ sahibin Gmail-i | Cloudflare |

Sayt kodu: tЙ™k sЙ™hifЙ™li landing (`#haqqimizda`, `#uslublar`, `#xidmetler`, `#layiheler`, `#proses`, `#elaqe`) + ayrД±ca Instagram qalereyasД±.

---

## 3. Server haradadД±r

### 3.1 Hosting вЂ” Railway

| AГ§ar | DЙ™yЙ™r |
|------|--------|
| Platforma | [Railway](https://railway.com) |
| Workspace | Elsen's Projects |
| LayihЙ™ adД± | `incibarocco` |
| Region | **EU West** |
| Environment | `production` |

**Д°ki ayrД± servis** eyni layihЙ™dЙ™:

| Servis | Rol | Image / build | Volume |
|--------|-----|----------------|--------|
| **website** | ictimai sayt | bu repo kГ¶kГјndЙ™ki `Dockerfile` (nginx) | yox |
| **mail** | poste.io + Roundcube webmail | `mail/Dockerfile` (poste.io ГјzЙ™rindЙ™ patch) | `/data` в†’ `mail-volume-i0vD` (5 GB) |

Sayt **`$PORT`** (Railway 80) ГјzЙ™rindЙ™ nginx dinlЙ™yir. HTML ГјГ§Гјn cache yoxdur (`no-store`); ЕџЙ™kil/video 7 gГјn cache.

### 3.2 Domain вЂ” Cloudflare

Cloudflare nameserver-lЙ™r: `martin.ns.cloudflare.com`, `sandy.ns.cloudflare.com`.

Website HTTP **narД±ncД± bulud (Proxied)** вЂ” SSL Cloudflare kЙ™narД±nda, origin Railway.

| Type | Name | Content | Proxy |
|------|------|---------|--------|
| CNAME | `@` | `u680f1u2.up.railway.app` | Proxied |
| CNAME | `www` | `ss7j8hvj.up.railway.app` | Proxied |
| CNAME | `mail` | `pzb0bdbc.up.railway.app` | Proxied |
| CNAME | `webmail` | `tb4ch4tp.up.railway.app` | Proxied |

`_railway-verify*` TXT qeydlЙ™ri DNS only-dir (SSL/domain tЙ™sdiqi).

ЖЏtraflД± DNS cЙ™dvЙ™li: `CLOUDFLARE_DNS.md`.

### 3.3 Bu VPS deyil

AyrД± Hetzner/DigitalOcean server **yoxdur**. HЙ™m sayt, hЙ™m Roundcube Railway konteynerlЙ™rindЙ™dir.

---

## 4. Mail sistemi haradadД±r (iki qat)

PoГ§t **iki ayrД± mexanizmdir**. QarД±ЕџdД±rmaq olmaz.

### 4.1 Qat A вЂ” Railway poste.io (webmail UI)

- Konteyner: Railway servisi **`mail`**
- Proqram: **poste.io** (Haraka SMTP + Dovecot IMAP + Roundcube + admin)
- Patch: Railway-dЙ™ `p0f` (pcap) qadaДџandД±r; image-dЙ™ p0f stub, Symfony PRO stub, Doctrine schema bootstrap var (`mail/scripts/`, `mail/stubs/`)
- Volume: `/data` (istifadЙ™Г§i DB `users.db`, mЙ™ktub qovluqlarД±)
- Admin: https://mail.incigroupdesign.az/admin  
- Roundcube: https://webmail.incigroupdesign.az/webmail/  
- TCP proxy (SMTP konteynerЙ™): `hayabusa.proxy.rlwy.net:43631` в†’ konteyner `:25`

**Qutular (poste.io daxilindЙ™ yaradД±lД±b):**

- `info@incigroupdesign.az`
- `destek@incigroupdesign.az`
- `office@incigroupdesign.az`
- `director@incigroupdesign.az`
- `art-director@incigroupdesign.az`
- `finance@incigroupdesign.az`
- `sales@incigroupdesign.az`
- `design@incigroupdesign.az`
- `hr@incigroupdesign.az`
- `admin@incigroupdesign.az` (super-admin)

Д°lkin parol Railway env `MAIL_BOOTSTRAP_PASS` ilЙ™ bootstrap olunub. DЙ™yiЕџmЙ™k: Roundcube Settings vЙ™ ya admin panel.

**NЙ™ iЕџlЙ™yir:** webmail aГ§Д±lД±r, daxili login olur.  
**NЙ™ iЕџlЙ™mir:** internetdЙ™n Gmail/Yahoo-ya gГ¶ndЙ™rmЙ™ vЙ™ oradan alma. SЙ™bЙ™b: Railway ictimai **port 25** vermir (yalnД±z `:43631`). MX hЙ™miЕџЙ™ 25 gГ¶zlЙ™yir. Cloudflare `mail.` CNAME isЙ™ HTTP-dir, SMTP deyil.

### 4.2 Qat B вЂ” Cloudflare Email Routing (real gГ¶ndЙ™r / al)

Bu, **hazД±rkД± internet poГ§tudД±r**. VPS lazД±m deyil.

1. Cloudflare в†’ Email в†’ Email Routing aktivdir.
2. MX (DNS only):

| Type | Host | Priority | Value |
|------|------|----------|--------|
| MX | `incigroupdesign.az` | 18 | `route3.mx.cloudflare.net` |
| MX | `incigroupdesign.az` | 44 | `route1.mx.cloudflare.net` |
| MX | `incigroupdesign.az` | 78 | `route2.mx.cloudflare.net` |

3. DKIM: `cf2024-1._domainkey.incigroupdesign.az`
4. SPF (canlД±):  
   `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`
5. DMARC: `_dmarc` в†’ `v=DMARC1; p=none; ...`
6. Destination: sahibin Gmail ГјnvanД± (Verified).
7. Routing rules: `info@`, `office@` vЙ™ s. в†’ **Send to an email** (Gmail). **Drop seГ§ilmЙ™sin.**

**Almaq:** kimsЙ™ `info@incigroupdesign.az`-Й™ yazД±r в†’ Cloudflare в†’ Gmail inbox.

**GГ¶ndЙ™rmЙ™k:** Gmail в†’ Settings в†’ Accounts в†’ Send mail as в†’ `info@incigroupdesign.az`  
SMTP (Gmail Г¶zГј, Cloudflare MX yox):

| SahЙ™ | DЙ™yЙ™r |
|------|--------|
| SMTP server | `smtp.gmail.com` |
| Port | `587` |
| Д°stifadЙ™Г§i | tam Gmail ГјnvanД± |
| ЕћifrЙ™ | Google **tЙ™tbiq parolu** (2-addД±mlД± doДџrulama + [App passwords](https://myaccount.google.com/apppasswords)) |
| TLS | bЙ™li |

`route3.mx.cloudflare.net` SMTP deyil вЂ” ora yazmaq xЙ™ta verir.  
Telefonda `incigroupdesign.az:110` IMAP/POP **yoxdur**; gЙ™lЙ™n poГ§t Gmail hesabД±ndadД±r.

Roundcube (Qat A) ilЙ™ Cloudflare Routing (Qat B) eyni vaxtda **internet MX** ola bilmЙ™z. Д°ndi MX Cloudflare-dЙ™dir.

---

## 5. Qovluq strukturu

```
incigroup/
в”њв”Ђв”Ђ Dockerfile              # website: nginx
в”њв”Ђв”Ђ nginx.conf              # Railway PORT template
в”њв”Ђв”Ђ railway.toml            # website build/deploy
в”њв”Ђв”Ђ index.html              # ana sЙ™hifЙ™
в”њв”Ђв”Ђ instagram.html
в”њв”Ђв”Ђ css/  js/  data/  assets/
в”њв”Ђв”Ђ CLOUDFLARE_DNS.md       # DNS tЙ™limatД±
в”њв”Ђв”Ђ oxu.md                  # bu sЙ™nЙ™d
в”њв”Ђв”Ђ README.md
в””в”Ђв”Ђ mail/
    в”њв”Ђв”Ђ Dockerfile          # poste.io + Railway patch (aktiv)
    в”њв”Ђв”Ђ railway.toml
    в”њв”Ђв”Ђ scripts/            # bootstrap, p0f stub, schema
    в”њв”Ђв”Ђ stubs/              # poste.io FREE / PRO DI stub
    в”њв”Ђв”Ђ MAIL_SETUP.md
    в””в”Ђв”Ђ docker-compose.yml  # lokal eksperiment (Railway-dЙ™ aktiv deyil)
```

`mail/` iГ§indЙ™ kГ¶hnЙ™ cЙ™hdlЙ™r dЙ™ var (`Dockerfile.mailserver`, `Dockerfile.roundcube` vЙ™ s.) вЂ” production **`mail/Dockerfile`** (poste.io) + Cloudflare Routing-dir.

---

## 6. SaytД± yenidЙ™n deploy etmЙ™k

KГ¶kdЙ™n (website):

```bash
railway up --service website --detach
```

Mail image (yalnД±z konteyner dЙ™yiЕџЙ™ndЙ™):

```bash
railway up ./mail --path-as-root --service mail --detach
```

Mail servisinЙ™ website nginx image-i **yГјklЙ™mЙ™yin**.

---

## 7. Lokal iЕџЙ™ salmaq (sayt)

Docker Desktop:

```bash
docker build -t inci-site .
docker run --rm -p 8080:80 -e PORT=80 inci-site
```

Brauzer: http://127.0.0.1:8080

---

## 8. Brend / mЙ™zmun qД±sa

- Dil: AzЙ™rbaycan dili
- Гњslublar: neoklassika, skandinav, klassika, japandi vЙ™ s. (`assets/img/styles/`)
- ЖЏlaqЙ™: Instagram + ГјzЙ™n WhatsApp (`+994 50 254 07 81`)
- Statistika (saytda): 10 il, 30+ komanda vЙ™ s.

---

## 9. Vacib mЙ™hdudiyyЙ™tlЙ™r

1. Railway-dЙ™ **port 25 yoxdur** вЂ” Г¶z MX ilЙ™ internet poГ§tu alД±na/gГ¶ndЙ™rilЙ™ bilmЙ™z.
2. Real poГ§t = **Cloudflare Email Routing + Gmail Send mail as**.
3. Roundcube yalnД±z web UI / daxili test ГјГ§ГјndГјr.
4. Gmail tЙ™tbiq parolu ГјГ§Гјn 2-addД±mlД± doДџrulama mГјtlЙ™qdir.
5. Cloudflare-dЙ™ **bir SPF** TXT olmalД±dД±r (iki `v=spf1` olmasД±n).

---

## 10. ЖЏlaqЙ™li sЙ™nЙ™dlЙ™r

- `CLOUDFLARE_DNS.md` вЂ” DNS, SPF, DKIM, DMARC, MX
- `mail/MAIL_SETUP.md` вЂ” poste.io qД±sa qeyd
- GitHub: https://github.com/elsen70698-glitch/incigroup

