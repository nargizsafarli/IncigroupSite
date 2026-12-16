from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

font_candidates = [
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\calibri.ttf",
]
bold_candidates = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\calibrib.ttf",
]
font_path = next(p for p in font_candidates if os.path.exists(p))
bold_path = next(p for p in bold_candidates if os.path.exists(p))
pdfmetrics.registerFont(TTFont("Body", font_path))
pdfmetrics.registerFont(TTFont("BodyBold", bold_path))

out = r"c:\Users\Asus\Desktop\incigroup\INCI_DOMAIN_TELIMAT.pdf"
noir = HexColor("#0b0a08")
gold = HexColor("#c6a15b")
ivory = HexColor("#efe7da")
muted = HexColor("#6b6560")
line = HexColor("#e5dfd4")
row = HexColor("#f7f3eb")

doc = SimpleDocTemplate(
    out,
    pagesize=A4,
    leftMargin=16 * mm,
    rightMargin=16 * mm,
    topMargin=14 * mm,
    bottomMargin=12 * mm,
)

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Brand", fontName="BodyBold", fontSize=10, textColor=gold, spaceAfter=1.2 * mm))
styles.add(ParagraphStyle(name="H1", fontName="BodyBold", fontSize=17, textColor=noir, leading=20, spaceAfter=2 * mm))
styles.add(ParagraphStyle(name="Sub", fontName="Body", fontSize=9, textColor=muted, leading=12, spaceAfter=3 * mm))
styles.add(ParagraphStyle(name="H2", fontName="BodyBold", fontSize=10.5, textColor=noir, spaceBefore=3 * mm, spaceAfter=1.8 * mm))
styles.add(ParagraphStyle(name="P", fontName="Body", fontSize=8.8, textColor=noir, leading=12, spaceAfter=1.2 * mm))
styles.add(ParagraphStyle(name="Small", fontName="Body", fontSize=8, textColor=muted, leading=10.5, spaceAfter=1 * mm))
styles.add(ParagraphStyle(name="Cell", fontName="Body", fontSize=7.6, textColor=noir, leading=10))
styles.add(ParagraphStyle(name="CellB", fontName="BodyBold", fontSize=7.6, textColor=noir, leading=10))
styles.add(ParagraphStyle(name="Foot", fontName="Body", fontSize=7.5, textColor=muted, alignment=1, spaceBefore=4 * mm))


def kv_table(pairs, c1=40 * mm, c2=134 * mm):
    data = [
        [Paragraph(f"<b>{k}</b>", styles["CellB"]), Paragraph(v, styles["Cell"])]
        for k, v in pairs
    ]
    t = Table(data, colWidths=[c1, c2])
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), row),
                ("BOX", (0, 0), (-1, -1), 0.5, line),
                ("INNERGRID", (0, 0), (-1, -1), 0.35, line),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    return t


def grid_table(headers, rows_data, widths):
    header = [Paragraph(f"<b>{h}</b>", styles["CellB"]) for h in headers]
    body = [
        [Paragraph(str(c), styles["Cell"]) for c in row]
        for row in rows_data
    ]
    t = Table([header] + body, colWidths=widths)
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), noir),
                ("TEXTCOLOR", (0, 0), (-1, 0), ivory),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, row]),
                ("BOX", (0, 0), (-1, -1), 0.55, noir),
                ("INNERGRID", (0, 0), (-1, -1), 0.3, line),
                ("LEFTPADDING", (0, 0), (-1, -1), 3.5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 3.5),
                ("TOPPADDING", (0, 0), (-1, -1), 3.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    return t


story = []
story.append(Paragraph("İNCİ BAROCCO GROUP", styles["Brand"]))
story.append(Paragraph("Domen &amp; Email təlimatı", styles["H1"]))
story.append(
    Paragraph(
        "incigroupdesign.az — Cloudflare DNS, sayt və Roundcube webmail (qısa)",
        styles["Sub"],
    )
)
story.append(HRFlowable(width="100%", thickness=1, color=gold, spaceAfter=3 * mm))

# 1 links
story.append(Paragraph("1) Canlı linklər", styles["H2"]))
story.append(
    kv_table(
        [
            ("Sayt", "https://www.incigroupdesign.az"),
            ("Sayt (kök)", "https://incigroupdesign.az"),
            ("Instagram səhifəsi", "https://www.incigroupdesign.az/instagram.html"),
            ("Mail Admin", "https://mail.incigroupdesign.az/admin"),
            ("Webmail (Roundcube)", "https://webmail.incigroupdesign.az/webmail/"),
            ("Ehtiyat sayt", "https://website-production-687b.up.railway.app"),
            ("Ehtiyat mail", "https://mail-production-768a.up.railway.app/webmail/"),
        ]
    )
)

# 2 DNS
story.append(Paragraph("2) Cloudflare → DNS → Records", styles["H2"]))
story.append(
    Paragraph(
        "Proxied = narıncı bulud (ON) &nbsp;&nbsp;|&nbsp;&nbsp; DNS only = boz bulud (OFF)",
        styles["Small"],
    )
)
story.append(
    grid_table(
        ["Type", "Name", "Content", "Proxy"],
        [
            ["CNAME", "@", "u680f1u2.up.railway.app", "Proxied"],
            ["CNAME", "www", "ss7j8hvj.up.railway.app", "Proxied"],
            [
                "TXT",
                "_railway-verify",
                "railway-verify=af83edf980ca1567e02cbbde09ad93bd25581cbb7d8edf53b250abeea96e0654",
                "DNS only",
            ],
            [
                "TXT",
                "_railway-verify.www",
                "railway-verify=bea8d98b307118280e5834e627d03ac413a99181e4869c1c038bfe1e740ec201",
                "DNS only",
            ],
            ["CNAME", "mail", "pzb0bdbc.up.railway.app", "Proxied"],
            ["CNAME", "webmail", "tb4ch4tp.up.railway.app", "Proxied"],
            [
                "TXT",
                "_railway-verify.mail",
                "railway-verify=a9d56a95e30c36d74d58e1574aa2684032d8a4e5d06d33304064abfd70f93c25",
                "DNS only",
            ],
            [
                "TXT",
                "_railway-verify.webmail",
                "railway-verify=76decccd7da6209fdce88c0ce83ade5c93cfd61c7ce57ea47d1340b8b931b5c6",
                "DNS only",
            ],
        ],
        [16 * mm, 36 * mm, 100 * mm, 22 * mm],
    )
)

# 3 SSL
story.append(Paragraph("3) SSL (Cloudflare)", styles["H2"]))
story.append(
    Paragraph(
        "SSL/TLS → Overview → encryption mode: <b>Full</b> (və ya Full strict).",
        styles["P"],
    )
)

# 4 Email
story.append(Paragraph("4) Email — giriş və quraşdırma", styles["H2"]))
story.append(Paragraph("<b>A) Admin panel</b>", styles["P"]))
story.append(
    Paragraph(
        "1. Açın: https://mail.incigroupdesign.az/admin<br/>"
        "2. İlk dəfə admin şifrəsi yaradın<br/>"
        "3. Domain əlavə edin: <b>incigroupdesign.az</b><br/>"
        "4. Virtual accounts / Users bölməsindən mailbox yaradın",
        styles["P"],
    )
)

story.append(Paragraph("<b>B) Tövsiyə olunan mailbox-lar</b>", styles["P"]))
story.append(
    grid_table(
        ["Email", "Məqsəd"],
        [
            ["info@incigroupdesign.az", "Əsas iş emailı"],
            ["postmaster@incigroupdesign.az", "Texniki / DMARC hesabat"],
            ["hello@incigroupdesign.az", "Ümumi müraciətlər"],
        ],
        [70 * mm, 104 * mm],
    )
)
story.append(Spacer(1, 1.5 * mm))

story.append(Paragraph("<b>C) Roundcube (webmail) giriş</b>", styles["P"]))
story.append(
    kv_table(
        [
            ("URL", "https://webmail.incigroupdesign.az/webmail/"),
            ("Email", "info@incigroupdesign.az"),
            ("Şifrə", "Admin paneldə yaratdığınız şifrə"),
        ],
        c1=28 * mm,
        c2=146 * mm,
    )
)

# 5 SPF DKIM DMARC
story.append(Paragraph("5) Email DNS — SPF / DKIM / DMARC", styles["H2"]))
story.append(
    grid_table(
        ["Type", "Name", "Content", "Proxy"],
        [
            [
                "TXT",
                "@",
                "v=spf1 mx a:mail.incigroupdesign.az ~all",
                "DNS only",
            ],
            [
                "TXT",
                "dkim._domainkey",
                "Admin paneldən DKIM dəyərini kopyalayın",
                "DNS only",
            ],
            [
                "TXT",
                "_dmarc",
                "v=DMARC1; p=none; rua=mailto:postmaster@incigroupdesign.az; pct=100",
                "DNS only",
            ],
        ],
        [16 * mm, 34 * mm, 102 * mm, 22 * mm],
    )
)
story.append(Spacer(1, 1.2 * mm))
story.append(
    Paragraph(
        "DMARC izahı (qısa): <b>p=none</b> əvvəl yalnız izləyir. "
        "1–2 həftə sonra <b>p=quarantine</b> edin. "
        "DKIM dəqiq mətni Mail Admin → Domain → DNS/DKIM bölməsindən götürün.",
        styles["Small"],
    )
)

# 6 troubleshooting
story.append(Paragraph("6) Əgər açılmırsa", styles["H2"]))
story.append(
    Paragraph(
        "1. DNS: <b>1.1.1.1</b> və <b>8.8.8.8</b> &nbsp; 2. <b>ipconfig /flushdns</b> &nbsp; "
        "3. Brauzeri yenidən açın<br/>"
        "Sayt ehtiyat: https://website-production-687b.up.railway.app &nbsp;|&nbsp; "
        "Mail ehtiyat: https://mail-production-768a.up.railway.app/webmail/",
        styles["P"],
    )
)

story.append(
    Paragraph(
        "© 2026 İNCİ BAROCCO GROUP  ·  Bakı, Azərbaycan  ·  incigroupdesign.az",
        styles["Foot"],
    )
)


def header_footer(canvas, doc_):
    canvas.saveState()
    canvas.setFillColor(noir)
    canvas.rect(0, A4[1] - 7 * mm, A4[0], 7 * mm, fill=1, stroke=0)
    canvas.setFillColor(gold)
    canvas.rect(0, A4[1] - 7.8 * mm, A4[0], 1.1, fill=1, stroke=0)
    canvas.setFillColor(gold)
    canvas.rect(0, 0, A4[0], 5.5 * mm, fill=1, stroke=0)
    canvas.setFillColor(noir)
    canvas.setFont("Body", 7)
    canvas.drawCentredString(
        A4[0] / 2,
        1.8 * mm,
        "incigroupdesign.az  ·  domen + email təlimatı",
    )
    canvas.restoreState()


doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
print(out)
print("bytes", os.path.getsize(out))
