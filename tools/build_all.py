#!/usr/bin/env python3
"""
build_all.py — run this after any change: it makes again everything that is generated.

The order matters: the offline list is calculated from the pages.
How to use it:  python3 tools/build_all.py
"""
import subprocess
import sys
from pathlib import Path

TOOLS_FOLDER = Path(__file__).resolve().parent

for script in ["build_pages.py", "make_offline_list.py", "build_single_file.py"]:
    subprocess.run([sys.executable, TOOLS_FOLDER / script], check=True)
