#!/usr/bin/env python3
"""Writes the GitHub release notes for one version.

Usage: release_notes.py <CHANGELOG.md> <version> <fallback.md> <out.md>

The notes come from the game's CHANGELOG.md (the same player notes the game
shows in WHAT'S NEW). If it has no entry for this version, the hand-written
fallback (release-notes.md in this repo) is used as before.
"""
import re
import sys

HOW_TO = """**Which file?**
- **Windows:** `BRS-CARGO-Setup.exe` (easiest). Windows may say "Windows protected your PC" because the game isn't code-signed yet: click **More info**, then **Run anyway**. Or `BRS-CARGO-Windows.zip` to run without installing.
- **Linux:** `BRS-CARGO-Linux.AppImage` (one file: allow it to run as a program, then double-click). Or `BRS-CARGO-Linux.tar.gz` and run `play.sh`.

Already playing? The game updates itself and shows these notes in **What's New** the first time you start the new version.

All patch notes: https://brscargo.net/#patch-notes

Checksums are in `SHA256SUMS.txt`."""


def entry(text, version):
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    want = version.lstrip("vV")
    out, on = [], False
    for line in text.splitlines():
        m = re.match(r"^##\s+v?([0-9][0-9.]*)", line.strip())
        if m:
            on = m.group(1) == want
            continue
        if on:
            out.append(line.rstrip())
    return out


def main():
    changelog, version, fallback, out_path = sys.argv[1:5]
    lines = []
    try:
        with open(changelog, encoding="utf-8") as f:
            lines = entry(f.read(), version)
    except OSError:
        pass
    has_items = any(l.strip().startswith(("- ", "* ")) for l in lines)
    if has_items:
        body = []
        for l in lines:
            m = re.match(r"^###\s+(.+)$", l.strip())
            body.append(f"**{m.group(1).strip()}**" if m else l)
        notes = f"**BRS: CARGO {version}**\n\n" + "\n".join(body).strip() + "\n\n" + HOW_TO + "\n"
        print(f"release notes: from CHANGELOG.md ({version})")
    else:
        try:
            with open(fallback, encoding="utf-8") as f:
                notes = f.read()
            print(f"release notes: CHANGELOG.md has no {version} entry, using {fallback}")
        except OSError:
            notes = f"BRS: CARGO {version}\n"
            print("release notes: none found, using a one-line stub")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(notes)


if __name__ == "__main__":
    main()
