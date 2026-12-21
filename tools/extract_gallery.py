#!/usr/bin/env python3
"""Extract note-preview images from course pages into js/notes-gallery.js data."""
import json, re, html
from bs4 import BeautifulSoup

PAGES = [
    ("mechanic.html",  "Mechanics"),
    ("heat.html",      "Heat &amp; Gas"),
    ("wave.html",      "Waves"),
    ("em.html",        "Electricity &amp; Magnetism"),
    ("nuclear.html",   "Radioactivity"),
    ("astronomy.html", "E1 &middot; Astronomy"),
    ("atomic.html",    "E2 &middot; Atomic"),
    ("energy.html",    "E3 &middot; Energy"),
    ("medical.html",   "E4 &middot; Medical Physics"),
]

def clean(s):
    return re.sub(r"\s+", " ", s).strip() if s else ""

items = []
for path, subject in PAGES:
    with open(path, encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "lxml")
    for fig in soup.select(".note-preview figure"):
        img = fig.find("img")
        if not img:
            continue
        cap_el = fig.find("figcaption")
        section = fig.find_parent("article", class_="course-section")
        ch = ""
        meta = ""
        if section:
            h2 = section.select_one(".cs-head h2")
            ch = clean(h2.get_text()) if h2 else ""
            m = section.find("p", class_="cs-meta")
            meta = clean(m.get_text()) if m else ""
        items.append({
            "src": img["src"],
            "sub": html.unescape(subject),
            "ch": ch,
            "meta": meta,
            "cap": clean(cap_el.get_text()) if cap_el else "",
            "alt": img.get("alt", ""),
        })

with open("js/notes-gallery.js", "w", encoding="utf-8") as f:
    f.write("// DSE Ben Sir — notes gallery data for the homepage lightbox.\n")
    f.write("// Generated from the sample note pages on the course pages; keep in sync.\n")
    f.write("window.NOTES_GALLERY = [\n")
    for it in items:
        f.write(json.dumps(it, ensure_ascii=False) + ",\n")
    f.write("];\n")

print(f"{len(items)} images extracted")
from collections import Counter
c = Counter(i["sub"] for i in items)
for k, v in c.items():
    print(f"  {k}: {v}")
# sanity: all srcs exist
import os
missing = [i["src"] for i in items if not os.path.exists(i["src"])]
print("missing files:", missing or "none")
# sanity: images in folders not referenced
import glob
referenced = {i["src"] for i in items}
for p in sorted(glob.glob("img/notes-*/**.png", recursive=True)):
    rel = "img/" + "/".join(p.split("/")[1:])
    if rel not in referenced:
        print("  unused:", rel)