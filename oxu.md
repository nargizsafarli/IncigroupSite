# İNCİ BAROCCO GROUP — tam texniki sənəd

Lüks interyer dizayn və təmir saytı. Brend: **İNCİ BAROCCO GROUP**.  
Domain: **incigroupdesign.az** · Şəhər: Bakı, Azərbaycan.

Bu fayl layihənin harada durduğunu, nə ilə qurulduğunu, saytın və poçtun necə işlədiyini dəqiq təsvir edir.

---

## 1. Canlı ünvanlar

| Nə | URL |
|----|-----|
| Sayt | https://www.incigroupdesign.az |
| Sayt (apex) | https://incigroupdesign.az |
| Instagram səhifəsi | https://www.incigroupdesign.az/instagram.html |
| Railway sayt (birbaşa) | https://website-production-687b.up.railway.app |
| Webmail (Roundcube) | https://webmail.incigroupdesign.az/webmail/ |
| Mail admin (poste.io) | https://mail.incigroupdesign.az/admin |
| Railway mail (birbaşa) | https://mail-production-768a.up.railway.app |
| Instagram | https://www.instagram.com/inci_barocco_design |
| WhatsApp | https://wa.me/994502540781 |

---

## 2. Nə ilə qurulub (stack)

Bu **statik** saytdır. Backend (Node, PHP, baza) yoxdur. Səhifə brauzerdə HTML + CSS + JS ilə açılır.

| Qat | Texnologiya | Harada |
|-----|-------------|--------|
| Səhifə | HTML5 (`index.html`, `instagram.html`) | kök |
| Stil | CSS (`css/styles.css`, `css/instagram.css`) | kök |
| Animasiya / scroll | GSAP 3.12.5, ScrollTrigger, Lenis | CDN |
| Şrift | Google Fonts: Playfair Display, Jost, Great Vibes | CDN |
| Veb-server | **nginx 1.27-alpine** | Docker |
| Konteyner | `Dockerfile` + `nginx.conf` | Railway `website` |
| Hosting | **Railway** (EU West) | layihə `incibarocco` |
| DNS / CDN / SSL | **Cloudflare** | `incigroupdesign.az` |
| Mail konteyneri | **poste.io** (`analogic/poste.io`) + Roundcube | Railway `mail` |
| İnternet poçtu (göndər/al) | **Cloudflare Email Routing** → sahibin Gmail-i | Cloudflare |

Sayt kodu: tək səhifəli landing (`#haqqimizda`, `#uslublar`, `#xidmetler`, `#layiheler`, `#proses`, `#elaqe`) + ayrıca Instagram qalereyası.

---

## 3. Server haradadır

### 3.1 Hosting — Railway

| Açar | Dəyər |
|------|--------|
| Platforma | [Railway](https://railway.com) |
| Workspace | Elsen's Projects |
| Layihə adı | `incibarocco` |
| Region | **EU West** |
| Environment | `production` |

**İki ayrı servis** eyni layihədə:

| Servis | Rol | Image / build | Volume |
|--------|-----|----------------|--------|
| **website** | ictimai sayt | bu repo kökündəki `Dockerfile` (nginx) | yox |
| **mail** | poste.io + Roundcube webmail | `mail/Dockerfile` (poste.io üzərində patch) | `/data` → `mail-volume-i0vD` (5 GB) |

Sayt **`$PORT`** (Railway 80) üzərində nginx dinləyir. HTML üçün cache yoxdur (`no-store`); şəkil/video 7 gün cache.

### 3.2 Domain — Cloudflare

Cloudflare nameserver-lər: `martin.ns.cloudflare.com`, `sandy.ns.cloudflare.com`.

Website HTTP **narıncı bulud (Proxied)** — SSL Cloudflare kənarında, origin Railway.

| Type | Name | Content | Proxy |
|------|------|---------|--------|
| CNAME | `@` | `u680f1u2.up.railway.app` | Proxied |
| CNAME | `www` | `ss7j8hvj.up.railway.app` | Proxied |
| CNAME | `mail` | `pzb0bdbc.up.railway.app` | Proxied |
| CNAME | `webmail` | `tb4ch4tp.up.railway.app` | Proxied |

`_railway-verify*` TXT qeydləri DNS only-dir (SSL/domain təsdiqi).

Ətraflı DNS cədvəli: `CLOUDFLARE_DNS.md`.

### 3.3 Bu VPS deyil

Ayrı Hetzner/DigitalOcean server **yoxdur**. Həm sayt, həm Roundcube Railway konteynerlərindədir.

---

## 4. Mail sistemi haradadır (iki qat)

Poçt **iki ayrı mexanizmdir**. Qarışdırmaq olmaz.

### 4.1 Qat A — Railway poste.io (webmail UI)

- Konteyner: Railway servisi **`mail`**
- Proqram: **poste.io** (Haraka SMTP + Dovecot IMAP + Roundcube + admin)
- Patch: Railway-də `p0f` (pcap) qadağandır; image-də p0f stub, Symfony PRO stub, Doctrine schema bootstrap var (`mail/scripts/`, `mail/stubs/`)
- Volume: `/data` (istifadəçi DB `users.db`, məktub qovluqları)
- Admin: https://mail.incigroupdesign.az/admin  
- Roundcube: https://webmail.incigroupdesign.az/webmail/  
- TCP proxy (SMTP konteynerə): `hayabusa.proxy.rlwy.net:43631` → konteyner `:25`

**Qutular (poste.io daxilində yaradılıb):**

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

İlkin parol Railway env `MAIL_BOOTSTRAP_PASS` ilə bootstrap olunub. Dəyişmək: Roundcube Settings və ya admin panel.

**Nə işləyir:** webmail açılır, daxili login olur.  
**Nə işləmir:** internetdən Gmail/Yahoo-ya göndərmə və oradan alma. Səbəb: Railway ictimai **port 25** vermir (yalnız `:43631`). MX həmişə 25 gözləyir. Cloudflare `mail.` CNAME isə HTTP-dir, SMTP deyil.

### 4.2 Qat B — Cloudflare Email Routing (real göndər / al)

Bu, **hazırkı internet poçtudır**. VPS lazım deyil.

1. Cloudflare → Email → Email Routing aktivdir.
2. MX (DNS only):

| Type | Host | Priority | Value |
|------|------|----------|--------|
| MX | `incigroupdesign.az` | 18 | `route3.mx.cloudflare.net` |
| MX | `incigroupdesign.az` | 44 | `route1.mx.cloudflare.net` |
| MX | `incigroupdesign.az` | 78 | `route2.mx.cloudflare.net` |

3. DKIM: `cf2024-1._domainkey.incigroupdesign.az`
4. SPF (canlı):  
   `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`
5. DMARC: `_dmarc` → `v=DMARC1; p=none; ...`
6. Destination: sahibin Gmail ünvanı (Verified).
7. Routing rules: `info@`, `office@` və s. → **Send to an email** (Gmail). **Drop seçilməsin.**

**Almaq:** kimsə `info@incigroupdesign.az`-ə yazır → Cloudflare → Gmail inbox.

**Göndərmək:** Gmail → Settings → Accounts → Send mail as → `info@incigroupdesign.az`  
SMTP (Gmail özü, Cloudflare MX yox):

| Sahə | Dəyər |
|------|--------|
| SMTP server | `smtp.gmail.com` |
| Port | `587` |
| İstifadəçi | tam Gmail ünvanı |
| Şifrə | Google **tətbiq parolu** (2-addımlı doğrulama + [App passwords](https://myaccount.google.com/apppasswords)) |
| TLS | bəli |

`route3.mx.cloudflare.net` SMTP deyil — ora yazmaq xəta verir.  
Telefonda `incigroupdesign.az:110` IMAP/POP **yoxdur**; gələn poçt Gmail hesabındadır.

Roundcube (Qat A) ilə Cloudflare Routing (Qat B) eyni vaxtda **internet MX** ola bilməz. İndi MX Cloudflare-dədir.

---

## 5. Qovluq strukturu

```
incigroup/
├── Dockerfile              # website: nginx
├── nginx.conf              # Railway PORT template
├── railway.toml            # website build/deploy
├── index.html              # ana səhifə
├── instagram.html
├── css/  js/  data/  assets/
├── CLOUDFLARE_DNS.md       # DNS təlimatı
├── oxu.md                  # bu sənəd
├── README.md
└── mail/
    ├── Dockerfile          # poste.io + Railway patch (aktiv)
    ├── railway.toml
    ├── scripts/            # bootstrap, p0f stub, schema
    ├── stubs/              # poste.io FREE / PRO DI stub
    ├── MAIL_SETUP.md
    └── docker-compose.yml  # lokal eksperiment (Railway-də aktiv deyil)
```

`mail/` içində köhnə cəhdlər də var (`Dockerfile.mailserver`, `Dockerfile.roundcube` və s.) — production **`mail/Dockerfile`** (poste.io) + Cloudflare Routing-dir.

---

## 6. Saytı yenidən deploy etmək

Kökdən (website):

```bash
railway up --service website --detach
```

Mail image (yalnız konteyner dəyişəndə):

```bash
railway up ./mail --path-as-root --service mail --detach
```

Mail servisinə website nginx image-i **yükləməyin**.

---

## 7. Lokal işə salmaq (sayt)

Docker Desktop:

```bash
docker build -t inci-site .
docker run --rm -p 8080:80 -e PORT=80 inci-site
```

Brauzer: http://127.0.0.1:8080

---

## 8. Brend / məzmun qısa

- Dil: Azərbaycan dili
- Üslublar: neoklassika, skandinav, klassika, japandi və s. (`assets/img/styles/`)
- Əlaqə: Instagram + üzən WhatsApp (`+994 50 254 07 81`)
- Statistika (saytda): 10 il, 30+ komanda və s.

---

## 9. Vacib məhdudiyyətlər

1. Railway-də **port 25 yoxdur** — öz MX ilə internet poçtu alına/göndərilə bilməz.
2. Real poçt = **Cloudflare Email Routing + Gmail Send mail as**.
3. Roundcube yalnız web UI / daxili test üçündür.
4. Gmail tətbiq parolu üçün 2-addımlı doğrulama mütləqdir.
5. Cloudflare-də **bir SPF** TXT olmalıdır (iki `v=spf1` olmasın).

---

## 10. Əlaqəli sənədlər

- `CLOUDFLARE_DNS.md` — DNS, SPF, DKIM, DMARC, MX
- `mail/MAIL_SETUP.md` — poste.io qısa qeyd
- GitHub: https://github.com/elsen70698-glitch/incigroup
