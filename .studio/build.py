"""Builds index.html, en/index.html, 404.html, robots.txt and sitemap.xml from template.html and strings.py.
Run from anywhere: python3 .studio/build.py   (styles and scripts are edited directly in assets/)"""
import html, json, os, time
from strings import AR, EN
SITE = "https://ahmed-aistudio.gitlab.io"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = time.strftime("%Y%m%d%H%M")
def page(S, lang, base, url, home, other):
    t = open(os.path.join(ROOT, ".studio/template.html"), encoding="utf-8").read()
    ld = {"@context": "https://schema.org", "@type": "ProfessionalService", "name": "Ahmed AI Studio", "url": SITE + "/",
          "image": SITE + "/og-light-" + lang + ".jpg", "logo": SITE + "/assets/logo-mark.png", "description": S["metaDesc"],
          "inLanguage": lang, "knowsLanguage": ["ar", "en"],
          "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n}} for n in (S["s1T"], S["s2T"], S["s3T"])]}
    v = {k: html.escape(x, quote=True) for k, x in S.items()}
    v.update(lang=lang, fnt="ar" if lang == "ar" else "la", dir="rtl" if lang == "ar" else "ltr", base=base, url=url, site=SITE,
             home=home, otherHref=other, ver=VER, jsonld=json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c"))
    for k, x in v.items(): t = t.replace("{{" + k + "}}", x)
    assert "{{" not in t, t[t.index("{{"):][:40]
    return t
def w(path, text): open(os.path.join(ROOT, path), "w", encoding="utf-8").write(text)
w("index.html", page(AR, "ar", "", SITE + "/", "./", "en/"))
w("en/index.html", page(EN, "en", "../", SITE + "/en/", "./", "../"))
w("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: {SITE}/sitemap.xml\n")
d = time.strftime("%Y-%m-%d")
alt = f'<xhtml:link rel="alternate" hreflang="ar" href="{SITE}/"/><xhtml:link rel="alternate" hreflang="en" href="{SITE}/en/"/>'
w("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  f'<url><loc>{SITE}/</loc><lastmod>{d}</lastmod>{alt}</url>\n<url><loc>{SITE}/en/</loc><lastmod>{d}</lastmod>{alt}</url>\n</urlset>\n')
print("built", SITE, VER)
