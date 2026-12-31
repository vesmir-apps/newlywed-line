#!/usr/bin/env python3
"""
build_single_file.py — joins the whole app into one HTML file.

Why: a single file is easy to send by message or e-mail and opens with a double
click. The normal version (index.html with its folders) is the one to edit; this
one is always created again from it.

How to use it:  python3 tools/build_single_file.py
Result:         ../newlywed-line.html
Needs only Python 3.
"""
import base64
import re
from pathlib import Path

APP_FOLDER = Path(__file__).resolve().parent.parent
RESULT = APP_FOLDER.parent / "newlywed-line.html"


def as_data_uri(path, mime_type):
    """Returns the content of a file written as text, to place it inside the HTML."""
    return f"data:{mime_type};base64,{base64.b64encode(path.read_bytes()).decode()}"


def embed_style(match):
    """Replaces a <link rel="stylesheet"> with its rules, fonts included."""
    css_path = APP_FOLDER / match.group(1)
    css = css_path.read_text(encoding="utf-8")
    css = re.sub(
        r"url\((\.\./fonts/[^)]+)\)",
        lambda font: f"url({as_data_uri(css_path.parent / font.group(1), 'font/woff2')})",
        css,
    )
    return f"<style>\n{css}</style>"


def embed_script(match):
    """Replaces a <script src="..."> with the code of that file."""
    code = (APP_FOLDER / match.group(1)).read_text(encoding="utf-8")
    return f"<script>\n{code}</script>"


def main():
    html = (APP_FOLDER / "index.html").read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', embed_style, html)
    html = re.sub(r'<script src="([^"]+)"></script>', embed_script, html)
    # A single file cannot be installed, so it does not need the manifest or the phone icon.
    html = re.sub(r' *<link rel="(?:manifest|apple-touch-icon)"[^>]*>\n', "", html)
    html = html.replace('href="icon.svg"', f'href="{as_data_uri(APP_FOLDER / "icon.svg", "image/svg+xml")}"')
    RESULT.write_text(html, encoding="utf-8")
    print(f"Created {RESULT} ({RESULT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
