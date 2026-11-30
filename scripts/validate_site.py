#!/usr/bin/env python3
"""Automated portfolio validation: HTML routes, local assets, XML feeds, CSP, and clean copy."""

from __future__ import annotations

from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import sys
import urllib.parse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
HTML_PAGES = ["index.html", "projects.html", "research.html", "blog.html", "about.html", "contact.html"]
EMOJI_RE = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")


class PageAuditor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: list[str] = []
        self.refs: list[tuple[str, str]] = []
        self.nav_hrefs: list[str] = []
        self.inline_scripts = 0
        self.has_title = False
        self.h1_count = 0
        self.in_script = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        el_id = attr_map.get("id")
        if el_id:
            self.ids.append(el_id)
        if tag == "title":
            self.has_title = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "script":
            self.in_script = True
            if not attr_map.get("src") and attr_map.get("type") != "application/ld+json":
                self.inline_scripts += 1
        for key in ("src", "href"):
            val = attr_map.get(key)
            if val:
                self.refs.append((key, val))
                if tag == "a" and "nav-link" in (attr_map.get("class") or ""):
                    self.nav_hrefs.append(val)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script":
            self.in_script = False


def validate_html_pages() -> list[str]:
    errors: list[str] = []
    for page in HTML_PAGES:
        path = ROOT / page
        if not path.exists():
            errors.append(f"Missing required HTML page: {page}")
            continue
        html = path.read_text(encoding="utf-8")
        auditor = PageAuditor()
        auditor.feed(html)

        if not auditor.has_title:
            errors.append(f"{page}: missing <title>")
        if auditor.h1_count != 1:
            errors.append(f"{page}: expected exactly 1 <h1>, found {auditor.h1_count}")
        if auditor.inline_scripts > 0:
            errors.append(f"{page}: found {auditor.inline_scripts} inline <script> blocks violating strict CSP")

        seen: set[str] = set()
        for el_id in auditor.ids:
            if el_id in seen:
                errors.append(f"{page}: duplicate element id '{el_id}'")
            seen.add(el_id)

        for key, raw_ref in auditor.refs:
            if raw_ref.startswith(("http://", "https://", "mailto:", "tel:", "data:", "about:", "#")):
                continue
            clean_path = urllib.parse.unquote(raw_ref.split("#", 1)[0].split("?", 1)[0])
            if not clean_path:
                continue
            target = (ROOT / clean_path).resolve()
            if not target.exists():
                errors.append(f"{page}: broken local {key} -> '{raw_ref}'")
    return errors


def validate_blog_assets_and_feeds() -> list[str]:
    errors: list[str] = []
    posts = json.loads((ROOT / "data" / "blog.json").read_text(encoding="utf-8"))
    for post in posts:
        for key in ("coverImage",):
            img_rel = post.get(key)
            if not img_rel or not (ROOT / img_rel).exists():
                errors.append(f"blog.json ({post.get('slug')}): missing asset '{img_rel}'")
        for sec in post.get("sections", []):
            sec_img = sec.get("image")
            if sec_img and not (ROOT / sec_img).exists():
                errors.append(f"blog.json ({post.get('slug')}): missing inline asset '{sec_img}'")

    rss_tree = ET.parse(ROOT / "rss.xml")
    rss_links = {el.text for el in rss_tree.findall("./channel/item/link") if el.text}
    for post in posts:
        expected = f"https://mhshuvo.me/blog.html#blog/{post['slug']}"
        if expected not in rss_links:
            errors.append(f"rss.xml: missing item link for '{post['slug']}'")

    sitemap_tree = ET.parse(ROOT / "sitemap.xml")
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sitemap_locs = {el.text for el in sitemap_tree.findall("./s:url/s:loc", ns) if el.text}
    for page in HTML_PAGES:
        expected = "https://mhshuvo.me/" if page == "index.html" else f"https://mhshuvo.me/{page}"
        if expected not in sitemap_locs:
            errors.append(f"sitemap.xml: missing page URL '{expected}'")

    snap_path = ROOT / "data" / "github-snapshot.json"
    if not snap_path.exists():
        errors.append("Missing data/github-snapshot.json")
    else:
        snap = json.loads(snap_path.read_text(encoding="utf-8"))
        if not isinstance(snap.get("public_repos"), int):
            errors.append("data/github-snapshot.json: invalid public_repos field")

    return errors


def validate_js_and_clean_copy() -> list[str]:
    errors: list[str] = []
    for js_file in sorted((ROOT / "js").glob("*.js")):
        res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"JS syntax error in {js_file.name}: {res.stderr.strip()}")

    check_files = [
        *[ROOT / p for p in HTML_PAGES],
        *(ROOT / "css").glob("*.css"),
        *(ROOT / "js").glob("*.js"),
        ROOT / "data" / "blog.json",
        ROOT / "rss.xml",
        ROOT / "sitemap.xml",
    ]
    for fpath in check_files:
        if fpath.name == "cursor.js":
            continue
        txt = fpath.read_text(encoding="utf-8")
        for lineno, line in enumerate(txt.splitlines(), 1):
            if "\u2014" in line:
                errors.append(f"{fpath.relative_to(ROOT)}:{lineno}: disallowed em dash found")
            if EMOJI_RE.search(line):
                errors.append(f"{fpath.relative_to(ROOT)}:{lineno}: disallowed emoji found")
    return errors


def main() -> int:
    all_errors = [
        *validate_html_pages(),
        *validate_blog_assets_and_feeds(),
        *validate_js_and_clean_copy(),
    ]
    if all_errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in all_errors:
            print(" -", err, file=sys.stderr)
        return 1
    print(f"VALIDATION PASSED ({len(HTML_PAGES)} pages, feeds, assets, JS, clean copy verified)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
