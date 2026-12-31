#!/usr/bin/env python3
"""
build_single_file.py — joins each app into one HTML file.

Why: a single file is easy to send by message or e-mail and opens with a double
click. The normal version (with its folders) is the one to edit; these are always
created again from it.

How to use it:  python3 tools/build_single_file.py
Result:         ../newlywed-line-ahmed.html and ../newlywed-line-fatma.html
Needs only Python 3, and the pages made by build_pages.py.
"""
import base64
import re
from pathlib import Path

APP_FOLDER = Path(__file__).resolve().parent.parent


def as_data_uri(path, mime_type):
    """Returns the content of a file written as text, to place it inside the HTML."""
    return f"data:{mime_type};base64,{base64.b64encode(path.read_bytes()).decode()}"


def embed_style(css_path):
    """Returns the rules of a CSS file, fonts included, inside a <style>."""
    css = re.sub(
        r"url\((\.\./fonts/[^)]+)\)",
        lambda font: f"url({as_data_uri(css_path.parent / font.group(1), 'font/woff2')})",
        css_path.read_text(encoding="utf-8"),
    )
    return f"<style>\n{css}</style>"


def embed_script(js_path):
    return f"<script>\n{js_path.read_text(encoding='utf-8')}</script>"


def single_file(page_path):
    """Returns the page with its styles, scripts and icon inside."""
    folder = page_path.parent
    html = page_path.read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda match: embed_style(folder / match.group(1)), html)
    html = re.sub(r'<script src="([^"]+)"></script>', lambda match: embed_script(folder / match.group(1)), html)
    # A single file cannot be installed, so it does not need the manifest or the phone icon.
    html = re.sub(r' *<link rel="(?:manifest|apple-touch-icon)"[^>]*>\n', "", html)
    return re.sub(r'href="([^"]+\.svg)"', lambda match: f'href="{as_data_uri(folder / match.group(1), "image/svg+xml")}"', html)


def main():
    for owner in ["ahmed", "fatma"]:
        result = APP_FOLDER.parent / f"newlywed-line-{owner}.html"
        result.write_text(single_file(APP_FOLDER / owner / "index.html"), encoding="utf-8")
        print(f"Created {result} ({result.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
