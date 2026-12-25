"""Build the self-contained demo and downloadable UI kit. Uses Python 3 only."""
import base64
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
KIT = ROOT / "ui-kit"
OUT = ROOT / "downloads"
SITE = "https://shadman-a.github.io/relay-ux/"


def read(path):
    return path.read_text(encoding="utf-8")


def inline(path, mime):
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def bundle_kit():
    with ZipFile(OUT / "relay-ui-kit.zip", "w") as archive:
        for path in sorted(KIT.rglob("*")):
            if not path.is_file() or path.name.startswith("."):
                continue
            content = path.read_bytes()
            if path.name == "index.html":
                page = read(path).replace('href="../', f'href="{SITE}')
                page = page.replace('href="./"', 'href="./index.html"')
                content = page.encode("utf-8")
            item = ZipInfo(path.relative_to(ROOT).as_posix(), (2026, 1, 1, 0, 0, 0))
            item.external_attr = 0o100644 << 16
            archive.writestr(item, content, compress_type=ZIP_DEFLATED, compresslevel=9)


def bundle_demo():
    page = read(ROOT / "index.html")
    page = page.replace("./ui-kit/relay.svg", inline(KIT / "relay.svg", "image/svg+xml"))
    page = page.replace('href="./docs/"', f'href="{SITE}docs/"')
    page = page.replace('href="./ui-kit/"', f'href="{SITE}ui-kit/"')
    styles = re.sub(
        r'@import url\("\./tokens\.css(?:\?[^"]*)?"\);',
        lambda _: read(KIT / "tokens.css"),
        read(KIT / "relay.css"),
    )
    for font in (KIT / "fonts").glob("*.woff2"):
        styles = styles.replace("./fonts/" + font.name, inline(font, "font/woff2"))
    styles += "\n" + read(ROOT / "layout.css") + "\n" + read(ROOT / "style.css")
    styles = "/*\n" + read(KIT / "fonts/LICENSE.txt") + "\n*/\n" + styles
    page = re.sub(r'(?m)^[ \t]*<link rel="stylesheet"[^>]+>\n?', "", page)
    page = page.replace("</head>", "<style>" + styles + "</style>\n</head>")
    script = read(ROOT / "main.js").replace('href="./docs/', f'href="{SITE}docs/')
    script = script.replace('href="./ui-kit/', f'href="{SITE}ui-kit/')
    page = re.sub(r'<script src="[^"]*theme\.js[^"]*"></script>',
                  lambda _: "<script>" + read(KIT / "theme.js") + "</script>", page)
    page = re.sub(r'(?m)^[ \t]*<script src="[^"]+"></script>\n?', "", page)
    script = read(KIT / "concourse.js") + "\n" + script
    page = page.replace("</body>", "<script>" + script + "</script>\n</body>")
    assert "./fonts/" not in page and "@import url(" not in page and "<script src=" not in page
    standalone = OUT / "Relay-UX.html"
    standalone.write_bytes(page.encode("utf-8"))
    with ZipFile(OUT / "relay-offline.zip", "w") as archive:
        item = ZipInfo(standalone.name, (2026, 1, 1, 0, 0, 0))
        item.external_attr = 0o100644 << 16
        archive.writestr(item, standalone.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    bundle_kit()
    bundle_demo()
