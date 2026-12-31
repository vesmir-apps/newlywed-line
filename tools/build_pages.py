#!/usr/bin/env python3
"""
build_pages.py — writes the page and the installation data of each of the two apps.

Why: the apps of Ahmed and Fatma differ only in the owner, the icon and the name
under the icon. Writing them from one template keeps them equal in all the rest.

How to use it:  python3 tools/build_pages.py   (or tools/build_all.py, which runs everything)
Result:         ahmed/ and fatma/, each with index.html and manifest.webmanifest
Needs only Python 3.
"""
import json
from pathlib import Path

APP_FOLDER = Path(__file__).resolve().parent.parent
# Name under the icon of the phone: "Ahmed's line" and "Fatma's line".
SHORT_NAMES = {"ahmed": "خط أحمد", "fatma": "خط فاطمة"}


def page(owner):
    """Returns the HTML page of one person."""
    template = (APP_FOLDER / "tools/page.template.html").read_text(encoding="utf-8")
    return template.replace("{{owner}}", owner).replace("{{shortName}}", SHORT_NAMES[owner])


def manifest(owner):
    """Returns what the phone needs to install the app: name, colours and icons."""
    def icon(size, purpose):
        name = f"{owner}-maskable-{size}" if purpose == "maskable" else f"{owner}-{size}"
        return {"src": f"../shared/icons/{name}.png", "sizes": f"{size}x{size}", "type": "image/png", "purpose": purpose}

    data = {
        "name": f"خط العرسان: {SHORT_NAMES[owner]}",
        "short_name": SHORT_NAMES[owner],
        "description": "دليل فكاهي للعرسان، يعمل بلا إنترنت.",
        "lang": "ar",
        "dir": "rtl",
        "start_url": "./",
        "scope": "./",
        "display": "standalone",
        "background_color": "#1c4f9f",
        "theme_color": "#1c4f9f",
        "icons": [icon(192, "any"), icon(512, "any"), icon(512, "maskable")],
    }
    return json.dumps(data, indent=2, ensure_ascii=False) + "\n"


def main():
    for owner in SHORT_NAMES:
        folder = APP_FOLDER / owner
        folder.mkdir(exist_ok=True)
        (folder / "index.html").write_text(page(owner), encoding="utf-8")
        (folder / "manifest.webmanifest").write_text(manifest(owner), encoding="utf-8")
        print(f"{owner}/: page and manifest")


if __name__ == "__main__":
    main()
