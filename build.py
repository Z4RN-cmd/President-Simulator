#!/usr/bin/env python3
"""Buat ulang halaman tiap folder. Jalankan: python3 build.py"""
import os
head, body = open(os.path.join(os.path.dirname(__file__) or ".", "assets/head.html")).read().split("\0")
os.chdir(os.path.dirname(os.path.abspath(__file__)))
TITLES = {"": "Simulator Presiden", "normal": "Normal", "riot-control": "Riot Control",
          "time-machine": "Time Machine", "friends": "Teman & Coop", "update-log": "Update log"}
def page(up, extra, title):
    h = head.replace("<title>Simulator Presiden</title>", f"<title>{title}</title>")
    scripts = "".join(f'<script src="{up}{f}"></script>\n' for f in
        ["assets/art.js", "assets/era.js", "assets/fx.js", "assets/extra.js", "assets/riot.js", "config.js", "assets/online.js", "assets/app.js"])
    return f'{h}<link rel="stylesheet" href="{up}assets/style.css">\n{body.strip()}\n{extra}{scripts}'
for route, name in TITLES.items():
    up = "../" if route else ""
    extra = f'<script>window.SITE_PAGE="{route}";window.SITE_ROOT="{up or "./"}";</script>\n'
    if route: os.makedirs(route, exist_ok=True)
    doc = page(up, extra, name if not route else f"{name} · Simulator Presiden")
    open(os.path.join(route, "index.html"), "w").write(
        '<!doctype html>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<style>body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>\n' + doc)
# halaman pratinjau satu file (tanpa alamat per folder)
open("app.html", "w").write(page("", "", "Simulator Presiden"))
