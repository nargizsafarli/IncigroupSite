# İNCİ BAROCCO — Cloudflare + Email + DMARC (tam təlimat)

Domain: **incigroupdesign.az**  
Sayt (Railway): https://website-production-687b.up.railway.app  
Mail panel (Railway): https://mail-production-768a.up.railway.app  

Proxy izahı:
- 🟠 **Proxied** = narıncı bulud ON (website/webmail HTTP)
- ⚪ **DNS only** = boz bulud (verify / email TXT / MX)

---

## A) Cloudflare-ə gir

1. https://dash.cloudflare.com
2. Domain seç: **incigroupdesign.az**
3. Sol menyu → **DNS** → **Records**
4. Köhnə, konflikt yaradan `A` / `CNAME` (köhnə hosting) varsa sil və ya disable et
5. Aşağıdakı qeydləri **bir-bir** əlavə et

---

## B) Website DNS (mütləq)

| Type | Name | Content | Proxy | TTL |
|------|------|---------|-------|-----|
| CNAME | `@` | `u680f1u2.up.railway.app` | 🟠 Proxied | Auto |
| CNAME | `www` | `ss7j8hvj.up.railway.app` | 🟠 Proxied | Auto |
| TXT | `_railway-verify` | `railway-verify=af83edf980ca1567e02cbbde09ad93bd25581cbb7d8edf53b250abeea96e0654` | ⚪ DNS only | Auto |
| TXT | `_railway-verify.www` | `railway-verify=bea8d98b307118280e5834e627d03ac413a99181e4869c1c038bfe1e740ec201` | ⚪ DNS only | Auto |

Qeyd: Apex (`@`) CNAME Cloudflare-də **CNAME Flattening** ilə işləyir — problem deyil.

### Yoxlama (5–15 dəq sonra)

- https://incigroupdesign.az
- https://www.incigroupdesign.az
- https://www.incigroupdesign.az/instagram.html

---

## C) Mail / Webmail DNS (mütləq)

| Type | Name | Content | Proxy | TTL |
|------|------|---------|-------|-----|
| CNAME | `mail` | `pzb0bdbc.up.railway.app` | 🟠 Proxied | Auto |
| CNAME | `webmail` | `tb4ch4tp.up.railway.app` | 🟠 Proxied | Auto |
| TXT | `_railway-verify.mail` | `railway-verify=a9d56a95e30c36d74d58e1574aa2684032d8a4e5d06d33304064abfd70f93c25` | ⚪ DNS only | Auto |
| TXT | `_railway-verify.webmail` | `railway-verify=76decccd7da6209fdce88c0ce83ade5c93cfd61c7ce57ea47d1340b8b931b5c6` | ⚪ DNS only | Auto |

### URL-lər

| Nə | Link |
|----|------|
| Admin (poste.io) | https://mail.incigroupdesign.az/admin |
| Roundcube webmail | https://webmail.incigroupdesign.az/webmail/ |
| Eyni webmail (alternativ) | https://mail.incigroupdesign.az/webmail/ |

DNS gələnə qədər müvəqqəti:
- Admin: https://mail-production-768a.up.railway.app/admin
- Webmail: https://mail-production-768a.up.railway.app/webmail/

---

## D) Email-ə necə giriş edəcəksən (addım-addım)

### 1) İlk admin quraşdırması

1. Aç: https://mail-production-768a.up.railway.app/admin  
   (DNS bağlanandan sonra: https://mail.incigroupdesign.az/admin)
2. İlk açılışda **server hostname** soruşsa yaz: `mail.incigroupdesign.az`
3. **Admin şifrəsi** yarat (güclü saxla)
4. Daxil ol

### 2) Domain əlavə et

Admin panelində:
1. **Virtual domains** (və ya Domains)
2. Add domain: `incigroupdesign.az`
3. Save

### 3) Mailbox yarat

**Virtual accounts** / Users:

| Email | Nümunə şifrə (özün dəyiş) | İstifadə |
|-------|---------------------------|----------|
| `info@incigroupdesign.az` | `InciInfo2026!Xx` | əsas |
| `postmaster@incigroupdesign.az` | `InciPost2026!Xx` | texniki / DMARC |
| `hello@incigroupdesign.az` | `InciHello2026!Xx` | ümumi |

Alias (istəyə görə):
- `admin@incigroupdesign.az` → `info@incigroupdesign.az`

### 4) Roundcube ilə giriş

1. Aç: https://webmail.incigroupdesign.az/webmail/
2. **Email:** `info@incigroupdesign.az`
3. **Password:** yuxarıda yaratdığın şifrə
4. Login

Hazır — məktub yaz/oxu Roundcube-də.

---

## E) SPF + DKIM + DMARC (Cloudflare TXT)

Bunlar **email reputasiyası** üçündür. Website CNAME-lərdən ayrıdır.

### E1) SPF (göndərənləri məhdudlaşdırır)

Cloudflare → DNS → Add record:

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| TXT | `@` | `v=spf1 mx a:mail.incigroupdesign.az include:spf.poste.io ~all` | ⚪ DNS only |

> Əgər `@` üçün artıq TXT varsa, eyni SPF-i birləşdirmə — ayrı SPF TXT saxla (bir neçə TXT `@` ola bilər, amma **iki ayrı SPF sətiri** olmamalıdır). Bir SPF-də birləşdir.

Sadələşdirilmiş variant (poste.io əsasdırsa):

```
v=spf1 mx a:mail.incigroupdesign.az ~all
```

### E2) DKIM (poste.io-dan kopyala)

1. Admin → Domain `incigroupdesign.az` → **DNS / DKIM** bölməsi
2. Orada `TXT` göstəriləcək (adətən `dkim._domainkey` və ya oxşar)
3. Cloudflare-ə **eyni Name + Content** yapışdır
4. Proxy: ⚪ DNS only

Nümunə format (dəqiq dəyər Admin-dən gəlir):

| Type | Name | Content |
|------|------|---------|
| TXT | `dkim._domainkey` | `"v=DKIM1; k=rsa; p=MIIBIjANBg..."` |

### E3) DMARC (mütləq)

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; rua=mailto:postmaster@incigroupdesign.az; ruf=mailto:postmaster@incigroupdesign.az; fo=1; adkim=s; aspf=s; pct=100` | ⚪ DNS only |

İzah:
- `p=quarantine` — şübhəli məktublar spam/quarantine
- `rua=` — aggregate hesabat `postmaster@...`-ə
- `adkim=s` / `aspf=s` — strict alignment
- İlk 1–2 həftə sakit istəsən: `p=none` ilə başla, sonra `quarantine`, sonra `reject`

Yumşaq start (tövsiyə — ilk həftə):

```
v=DMARC1; p=none; rua=mailto:postmaster@incigroupdesign.az; fo=1; adkim=r; aspf=r; pct=100
```

Sonra sərt:

```
v=DMARC1; p=quarantine; rua=mailto:postmaster@incigroupdesign.az; ruf=mailto:postmaster@incigroupdesign.az; fo=1; adkim=s; aspf=s; pct=100
```

---

## F) MX qeydi (məktub almaq üçün)

### Vacib həqiqət (Railway)

Railway TCP proxy SMTP-ni belə verir: `hayabusa.proxy.rlwy.net:43631`  
Amma internetdə **MX həmişə port 25** gözləyir. Ona görə Railway üzərindən **stabil inbound MX** çox vaxt işləmir.

### İndi edə biləcəyin 2 yol

#### Yol 1 — Webmail + göndərmə testi (indi)

- Roundcube açılır, mailbox yaradırsan
- Daxili test / panel işləyir
- Xaricdən (Gmail → sənə) almaq üçün Yol 2 lazımdır

#### Yol 2 — Production (tövsiyə)

Kiçik VPS (Hetzner/DO) + eyni poste.io:
1. VPS IP al (məs: `203.0.113.10`)
2. Cloudflare:

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| A | `mx` | `203.0.113.10` | ⚪ DNS only |
| MX | `@` | `mx.incigroupdesign.az` | Priority **10** |
| TXT | `@` | `v=spf1 mx a:mx.incigroupdesign.az ~all` | ⚪ DNS only |

3. DKIM/DMARC eyni qalır (DKIM-i yeni serverdən yenilə)

---

## G) Cloudflare-də tam siyahı (copy checklist)

Website:
- [ ] CNAME `@` → `u680f1u2.up.railway.app` 🟠
- [ ] CNAME `www` → `ss7j8hvj.up.railway.app` 🟠
- [ ] TXT `_railway-verify` → `railway-verify=af83edf980ca1567e02cbbde09ad93bd25581cbb7d8edf53b250abeea96e0654` ⚪
- [ ] TXT `_railway-verify.www` → `railway-verify=bea8d98b307118280e5834e627d03ac413a99181e4869c1c038bfe1e740ec201` ⚪

Mail web UI:
- [ ] CNAME `mail` → `pzb0bdbc.up.railway.app` 🟠
- [ ] CNAME `webmail` → `tb4ch4tp.up.railway.app` 🟠
- [ ] TXT `_railway-verify.mail` → `railway-verify=a9d56a95e30c36d74d58e1574aa2684032d8a4e5d06d33304064abfd70f93c25` ⚪
- [ ] TXT `_railway-verify.webmail` → `railway-verify=76decccd7da6209fdce88c0ce83ade5c93cfd61c7ce57ea47d1340b8b931b5c6` ⚪

Email auth:
- [ ] TXT `@` → SPF
- [ ] TXT `dkim._domainkey` → poste.io DKIM
- [ ] TXT `_dmarc` → DMARC
- [ ] MX `@` → (VPS olduqda) `mx.incigroupdesign.az` priority 10

---

## H) Test planı

1. https://www.incigroupdesign.az açılır?
2. https://mail.incigroupdesign.az/admin açılır, domain + mailbox yaradıldı?
3. https://webmail.incigroupdesign.az/webmail/ — `info@...` login?
4. Roundcube-dən özünə test məktubu
5. https://mxtoolbox.com/SuperTool.aspx → domain yaz → SPF / DKIM / DMARC yoxla
6. https://www.mail-tester.com — 8/10+ hədəf (VPS MX sonrası)

---

## I) Tez linklər

| Servis | URL |
|--------|-----|
| Sayt | https://www.incigroupdesign.az |
| Instagram səhifəsi | https://www.incigroupdesign.az/instagram.html |
| Mail admin | https://mail.incigroupdesign.az/admin |
| Roundcube | https://webmail.incigroupdesign.az/webmail/ |
| Railway sayt (backup) | https://website-production-687b.up.railway.app |
| Railway mail (backup) | https://mail-production-768a.up.railway.app |

---

## J) Ən qısa “indi nə edim?”

1. Cloudflare-ə **B + C** qeydlərini yapışdır  
2. 10 dəq gözlə  
3. `mail.incigroupdesign.az/admin` → domain + 3 mailbox  
4. Admin-dən **DKIM** kopyala → Cloudflare TXT  
5. Cloudflare-ə **SPF + DMARC** əlavə et  
6. `webmail.incigroupdesign.az/webmail/` → `info@incigroupdesign.az` ilə gir  
7. Xaricdən məktub almaq lazımdırsa → VPS + MX (bölmə F)
