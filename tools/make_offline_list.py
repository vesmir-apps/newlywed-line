#!/usr/bin/env python3
"""
make_offline_list.py — writes offline-files.js, the list of files kept in the phone.

Why: the phone needs to know which files to save and when something changed. The
version is calculated from the contents, so any change gives a new version.

How to use it:  python3 tools/make_offline_list.py            writes the file
                python3 tools/make_offline_list.py --print    only shows it (for the tests)
Needs only Python 3.
"""
import hashlib
import json
import sys
from pathlib import Path

APP_FOLDER = Path(__file__).resolve().parent.parent
NEEDED_FOLDERS = ["css", "fonts", "icons", "js"]
NEEDED_FILES = ["index.html", "icon.svg", "manifest.webmanifest"]
NOT_NEEDED = {".txt"}  # licences of the typefaces


def needed_files():
    """Returns the paths of the files that the app uses, in alphabetical order."""
    found = [APP_FOLDER / name for name in NEEDED_FILES]
    for folder in NEEDED_FOLDERS:
        found += [path for path in (APP_FOLDER / folder).rglob("*") if path.is_file() and path.suffix not in NOT_NEEDED]
    return sorted(path.relative_to(APP_FOLDER).as_posix() for path in found)


def version_of(files):
    """Changing the service worker also makes a new version, so it counts too."""
    digest = hashlib.sha256()
    for name in [*files, "service-worker.js"]:
        digest.update(name.encode())
        digest.update((APP_FOLDER / name).read_bytes())
    return digest.hexdigest()[:12]


def main():
    files = needed_files()
    # "./" is the address without a file name, the one people open.
    content = json.dumps({"version": version_of(files), "files": ["./", *files]}, indent=2)
    text = f"/* Made by tools/make_offline_list.py. Do not change it by hand. */\nself.OFFLINE = {content};\n"
    if "--print" in sys.argv:
        sys.stdout.write(text)
        return
    (APP_FOLDER / "offline-files.js").write_text(text, encoding="utf-8")
    print(f"offline-files.js: {len(files)} files")


if __name__ == "__main__":
    main()
