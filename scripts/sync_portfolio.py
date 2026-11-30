#!/usr/bin/env python3
"""Sync MH Shuvo portfolio data, RSS feed, sitemap, and GitHub stats snapshot."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
from email.utils import format_datetime
import json
import os
from pathlib import Path
import urllib.error
import urllib.request
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
SITE_ORIGIN = "https://mhshuvo.me"
GITHUB_USER = "MH-SHUVO20"

PAGES = [
    ("index.html", "monthly", "1.0"),
    ("projects.html", "weekly", "0.9"),
    ("research.html", "monthly", "0.9"),
    ("blog.html", "weekly", "0.9"),
    ("about.html", "monthly", "0.8"),
    ("contact.html", "yearly", "0.8"),
]


def load_blog_posts() -> list[dict]:
    blog_path = ROOT / "data" / "blog.json"
    posts = json.loads(blog_path.read_text(encoding="utf-8"))
    if not isinstance(posts, list):
        raise ValueError("data/blog.json must contain a JSON array")
    return sorted(posts, key=lambda p: p.get("isoDate", ""), reverse=True)


def write_blog_js(posts: list[dict]) -> None:
    target = ROOT / "js" / "blog-data.js"
    banner = "/* Auto-generated from data/blog.json by scripts/sync_portfolio.py */\n"
    payload = f"window.PORTFOLIO_BLOG = {json.dumps(posts, indent=2, ensure_ascii=False)};\n"
    target.write_text(banner + payload, encoding="utf-8")


def iso_to_rfc2822(iso_date: str) -> str:
    dt = datetime.strptime(iso_date, "%Y-%m-%d").replace(hour=10, tzinfo=timezone.utc)
    return format_datetime(dt, usegmt=False)


def write_rss(posts: list[dict]) -> None:
    now_rfc = format_datetime(datetime.now(timezone.utc), usegmt=False)
    items = []
    for post in posts:
        slug = post["slug"]
        url = f"{SITE_ORIGIN}/blog.html#blog/{slug}"
        pub_date = iso_to_rfc2822(post["isoDate"])
        items.append(
            "    <item>\n"
            f"      <title>{escape(post['title'])}</title>\n"
            f"      <link>{escape(url)}</link>\n"
            f"      <guid isPermaLink=\"true\">{escape(url)}</guid>\n"
            f"      <pubDate>{escape(pub_date)}</pubDate>\n"
            f"      <category>{escape(post['catLabel'])}</category>\n"
            f"      <description>{escape(post['summary'])}</description>\n"
            "    </item>"
        )

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n'
        "  <channel>\n"
        "    <title>Md. Mehedi Hasan Shuvo | Engineering Blog</title>\n"
        f"    <link>{SITE_ORIGIN}/blog.html</link>\n"
        "    <description>Technical writing on LLM systems, grounded RAG pipelines, Computer Vision, and applied deep learning research.</description>\n"
        "    <language>en-us</language>\n"
        f"    <lastBuildDate>{escape(now_rfc)}</lastBuildDate>\n"
        f'    <atom:link href="{SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml"/>\n'
        + "\n".join(items)
        + "\n  </channel>\n</rss>\n"
    )
    (ROOT / "rss.xml").write_text(xml, encoding="utf-8")


def write_sitemap(posts: list[dict]) -> None:
    latest_post_date = max((p.get("isoDate", "2026-11-30") for p in posts), default="2026-11-30")
    today_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    entries = []

    for filename, changefreq, priority in PAGES:
        loc = f"{SITE_ORIGIN}/" if filename == "index.html" else f"{SITE_ORIGIN}/{filename}"
        lastmod = max(latest_post_date, today_iso) if filename in ("index.html", "blog.html") else today_iso
        entries.append(
            "  <url>\n"
            f"    <loc>{escape(loc)}</loc>\n"
            f"    <lastmod>{escape(lastmod)}</lastmod>\n"
            f"    <changefreq>{changefreq}</changefreq>\n"
            f"    <priority>{priority}</priority>\n"
            "  </url>"
        )

    entries.append(
        "  <url>\n"
        f"    <loc>{SITE_ORIGIN}/rss.xml</loc>\n"
        f"    <lastmod>{escape(latest_post_date)}</lastmod>\n"
        "    <changefreq>weekly</changefreq>\n"
        "    <priority>0.7</priority>\n"
        "  </url>"
    )

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(entries)
        + "\n</urlset>\n"
    )
    (ROOT / "sitemap.xml").write_text(xml, encoding="utf-8")


def github_get_json(url: str) -> dict | list:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "mh-shuvo-portfolio-sync/1.0",
    }
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=12) as resp:
        return json.loads(resp.read().decode("utf-8"))


def sync_github_snapshot(offline: bool) -> dict | None:
    snap_path = ROOT / "data" / "github-snapshot.json"
    if offline:
        return json.loads(snap_path.read_text(encoding="utf-8")) if snap_path.exists() else None

    try:
        user = github_get_json(f"https://api.github.com/users/{GITHUB_USER}")
        repos = github_get_json(f"https://api.github.com/users/{GITHUB_USER}/repos?per_page=100&sort=updated")
        if not isinstance(user, dict) or not isinstance(repos, list):
            raise ValueError("Unexpected GitHub API payload")

        total_stars = sum(int(r.get("stargazers_count", 0) or 0) for r in repos)
        top_recent = [
            {
                "name": r.get("name", ""),
                "url": r.get("html_url", ""),
                "stars": int(r.get("stargazers_count", 0) or 0),
                "language": r.get("language"),
                "updated_at": r.get("updated_at", ""),
            }
            for r in repos[:6]
        ]
        snapshot = {
            "login": user.get("login", GITHUB_USER),
            "public_repos": int(user.get("public_repos", 0) or 0),
            "followers": int(user.get("followers", 0) or 0),
            "total_stars": total_stars,
            "synced_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "recent_repos": top_recent,
        }
        snap_path.write_text(json.dumps(snapshot, indent=2) + "\n", encoding="utf-8")
        return snapshot
    except (urllib.error.URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
        print(f"GitHub API sync skipped cleanly ({exc}); keeping cached snapshot if present.")
        return json.loads(snap_path.read_text(encoding="utf-8")) if snap_path.exists() else None


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync blog artifacts, RSS, sitemap, and GitHub stats.")
    parser.add_argument("--offline", action="store_true", help="Skip live GitHub API call")
    args = parser.parse_args()

    posts = load_blog_posts()
    write_blog_js(posts)
    write_rss(posts)
    write_sitemap(posts)
    snapshot = sync_github_snapshot(offline=args.offline)

    print(
        json.dumps(
            {
                "blog_posts": len(posts),
                "github_snapshot": bool(snapshot),
                "public_repos": snapshot.get("public_repos") if snapshot else None,
                "total_stars": snapshot.get("total_stars") if snapshot else None,
            }
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
