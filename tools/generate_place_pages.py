#!/usr/bin/env python3
"""Generate static SEO place pages + sitemap from PLACES in index.html."""
import html, json, re, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://atlas-gps.pages.dev"
src = (ROOT / "index.html").read_text(encoding="utf-8")
block = re.search(r"const PLACES=\[(.*?)\];", src, re.S).group(1)
places = []
for line in block.splitlines():
    m = re.search(r'ar:"([^"]+)",fr:"([^"]+)",en:"([^"]+)",lat:([\d.-]+),lon:([\d.-]+)', line)
    if not m:
        continue
    img = re.search(r'img:"([^"]+)"', line)
    places.append(dict(ar=m.group(1), fr=m.group(2), en=m.group(3),
                       lat=float(m.group(4)), lon=float(m.group(5)),
                       img=img.group(1) if img else ""))
assert len(places) == 20, len(places)

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

for p in places:
    p["slug"] = slug(p["en"].split("(")[0])
assert len({p["slug"] for p in places}) == 20

CSS = "body{font-family:system-ui,sans-serif;margin:0;background:#0b1f16;color:#f2f7f3}main{max-width:820px;margin:auto;padding:20px;line-height:1.8}a{color:#2ee06f}.hero{width:100%;border-radius:16px}img{max-width:100%}"
GA = '<script async src="https://www.googletagmanager.com/gtag/js?id=G-X8DTF679B5"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-X8DTF679B5")</script>'

out = ROOT / "place"; out.mkdir(exist_ok=True)
for p in places:
    url = f"{BASE}/place/{p['slug']}.html"
    title = f"{p['en']} offline map & GPS — {p['fr']} hors ligne | Atlas GPS Maroc"
    desc = (f"{p['en']} ({p['ar']}): free offline GPS map of {p['en']}, Morocco — "
            f"distance, direction and voice guidance without internet with Atlas GPS. "
            f"Carte GPS hors ligne de {p['fr']} au Maroc, gratuite et sans internet. "
            f"خريطة GPS بلا إنترنت لـ{p['ar']} في المغرب مع المسافة والاتجاه.")
    schema = {"@context": "https://schema.org", "@type": "TouristAttraction",
              "name": p["en"], "alternateName": [p["ar"], p["fr"]], "url": url,
              "description": desc,
              "geo": {"@type": "GeoCoordinates", "latitude": p["lat"], "longitude": p["lon"]},
              "address": {"@type": "PostalAddress", "addressCountry": "MA"},
              "isPartOf": {"@type": "WebSite", "name": "Atlas GPS", "url": BASE + "/"}}
    if p["img"]:
        schema["image"] = p["img"]
    others = "".join(f'<li><a href="{q["slug"]}.html">{html.escape(q["en"])}</a> — {html.escape(q["ar"])}</li>'
                     for q in places if q is not p)
    hero = (f'<img class="hero" src="{html.escape(p["img"], quote=True)}" '
            f'alt="{html.escape(p["en"])} Morocco — {html.escape(p["ar"])} المغرب" width="960" height="600" loading="lazy">') if p["img"] else ""
    page = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{GA}
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc, quote=True)}">
<meta name="keywords" content="{html.escape(p['en'])} offline map, {html.escape(p['en'])} GPS, carte hors ligne {html.escape(p['fr'])}, خريطة {html.escape(p['ar'])} بلا إنترنت, Atlas GPS, Maroc, Morocco">
<link rel="canonical" href="{url}"><meta property="og:type" content="website">
<meta property="og:title" content="{html.escape(title, quote=True)}"><meta property="og:description" content="{html.escape(desc, quote=True)}">
<meta property="og:url" content="{url}">{f'<meta property="og:image" content="{html.escape(p["img"], quote=True)}">' if p["img"] else ""}
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
<style>{CSS}</style></head><body><main>
<p><a href="../">← GPS الأطلس / Atlas GPS</a> · <a href="index.html">كل الأماكن / All places</a></p>
<h1>{html.escape(p['ar'])} — {html.escape(p['en'])} offline GPS</h1>
{hero}
<p>خريطة {html.escape(p['ar'])} بلا إنترنت: موقعك والمسافة والاتجاه والتوجيه الصوتي بالعربية والفرنسية والإنجليزية، مجانا مع تطبيق GPS الأطلس. صور الخريطة تتخزن بعد مشاهدتها وانت متصل.</p>
<p lang="en"><b>{html.escape(p['en'])}, Morocco — offline map:</b> free GPS with distance, direction and voice guidance in Arabic, French and English, no internet needed. Map tiles are cached after you view them online.</p>
<p lang="fr"><b>{html.escape(p['fr'])}, Maroc — carte hors ligne :</b> GPS gratuit avec distance, direction et guidage vocal en arabe, français et anglais, sans internet.</p>
<p>📍 {p['lat']}, {p['lon']} · <a href="https://www.google.com/maps?q={p['lat']},{p['lon']}" target="_blank" rel="noopener">Google Maps</a></p>
<p><a href="../">افتح GPS الأطلس / Open Atlas GPS — offline</a> · <a href="../landing.html">حمّل التطبيق / Download the app</a></p>
<h2>أماكن أخرى / Other places</h2><ul>{others}</ul>
<small>Atlas GPS — Youssef Oumalk · خريطة الأطلس المغربي بلا إنترنت / Offline map of the Moroccan Atlas</small>
</main></body></html>"""
    (out / f"{p['slug']}.html").write_text(page, encoding="utf-8")

links = "".join(f'<li><a href="{p["slug"]}.html">{html.escape(p["en"])} offline map</a> — {html.escape(p["ar"])} · {html.escape(p["fr"])}</li>' for p in places)
index = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{GA}
<title>أماكن الأطلس بلا إنترنت — Offline places in the Moroccan Atlas | Atlas GPS</title>
<meta name="description" content="20 مكانا في مراكش والأطلس الكبير بخريطة GPS بلا إنترنت: إمليل، توبقال، أوريكا، آيت بن حدو وغيرها. 20 offline GPS places in Marrakech and the High Atlas, Morocco.">
<link rel="canonical" href="{BASE}/place/"><meta property="og:type" content="website">
<meta property="og:title" content="Offline places — Atlas GPS Maroc"><meta property="og:url" content="{BASE}/place/">
<style>{CSS}</style></head><body><main>
<p><a href="../">← GPS الأطلس / Atlas GPS</a></p>
<h1>أماكن بلا إنترنت — Offline places in the Moroccan Atlas</h1>
<ul>{links}</ul>
<small>Atlas GPS — Youssef Oumalk</small>
</main></body></html>"""
(out / "index.html").write_text(index, encoding="utf-8")

urls = [BASE + "/", BASE + "/landing.html", BASE + "/place/"] + [f"{BASE}/place/{p['slug']}.html" for p in places]
sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + \
    "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n"
(ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8")
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n", encoding="utf-8")
print(f"{len(places)} place pages + index, sitemap {len(urls)} urls")
