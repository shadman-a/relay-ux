"""Build the self-contained demo and downloadable UI kit. Uses Python 3 only."""
import base64
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
KIT = ROOT / "ui-kit"
OUT = ROOT / "downloads"
REPO = "https://github.com/shadman-a/relay-ux/"
RAW = REPO + "raw/refs/heads/future/"


def read(path):
    return path.read_text(encoding="utf-8")


def inline(path, mime):
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def add_file(archive, name, content):
    item = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
    item.external_attr = 0o100644 << 16
    archive.writestr(item, content, compress_type=ZIP_DEFLATED, compresslevel=9)


def local_page(path, kit_only):
    html = read(path)
    if kit_only:
        html = html.replace('href="../docs/"', f'href="{REPO}blob/future/docs/Relay-UX.pdf"')
        html = re.sub(r'href="\.\./(?:#[a-z]+)?"', f'href="{RAW}downloads/relay-offline.zip"', html)
        html = html.replace('>Examples</a>', '>Get examples (ZIP)</a>')
        html = html.replace('>Try all 60 sites</a>', '>Get all 60 sites (ZIP)</a>')
        html = html.replace('>Open Focus</a>', '>Get Focus (ZIP)</a>')
    html = html.replace('href="../"', 'href="../Relay-UX.html"')
    html = html.replace('href="../#', 'href="../Relay-UX.html#')
    for folder in ("./", "../docs/", "../ui-kit/"):
        for end in ('"', '#'):
            html = html.replace(f'href="{folder}{end}', f'href="{folder}index.html{end}')
    html = html.replace('href="../downloads/', f'href="{RAW}downloads/')
    for url in ("./Relay-UX.pdf", "../docs/Relay-UX.pdf"):
        html = html.replace(f'href="{url}"', f'href="{REPO}blob/future/docs/Relay-UX.pdf"')
    return html.encode("utf-8")


def bundle_zip(name, demo=None):
    with ZipFile(OUT / name, "w") as archive:
        if demo:
            add_file(archive, "Relay-UX.html", demo.encode("utf-8"))
            add_file(archive, "docs/index.html", local_page(ROOT / "docs/index.html", False))
        for path in sorted(KIT.rglob("*")):
            if path.is_file() and not path.name.startswith("."):
                content = local_page(path, demo is None) if path.name == "index.html" else path.read_bytes()
                add_file(archive, path.relative_to(ROOT).as_posix(), content)


def bundle_demo():
    page = read(ROOT / "index.html")
    page = page.replace("./ui-kit/relay.svg", inline(KIT / "relay.svg", "image/svg+xml"))
    styles = read(KIT / "relay.css").replace(
        '@import url("./tokens.css");', read(KIT / "tokens.css")
    )
    for font in (KIT / "fonts").glob("*.woff2"):
        styles = styles.replace("./fonts/" + font.name, inline(font, "font/woff2"))
    for path in ("layout.css", "style.css", "ui-kit/globe.css", "scenes.css", "vision.css"):
        styles += "\n" + read(ROOT / path)
    styles = "/*\n" + read(KIT / "fonts/Inter-LICENSE.txt") + "\n" + read(KIT / "fonts/LICENSE.txt") + "\n*/\n" + styles
    page = re.sub(r'    <link rel="stylesheet"[^>]+>\n', "", page)
    page = page.replace("</head>", "<style>" + styles + "</style>\n</head>")
    sources = re.findall(r'<script src="\./([^"?]+)(?:\?[^"]+)?"></script>', page)
    script = "\n".join(read(ROOT / name) for name in sources)
    page = re.sub(r'    <script src="[^"]+"></script>\n', "", page)
    page = page.replace("</body>", "<script>" + script + "</script>\n</body>")
    assert "./fonts/" not in page and "@import url(" not in page and "<script src=" not in page
    standalone = OUT / "Relay-UX.html"
    local = page.replace('href="./docs/"', 'href="./docs/index.html"')
    local = local.replace('href="./ui-kit/"', 'href="./ui-kit/index.html"')
    local = local.replace('href="./docs/Relay-UX.pdf"', f'href="{REPO}blob/future/docs/Relay-UX.pdf"')
    # The separately distributed HTML file has no sibling folders.
    page = page.replace('href="./docs/"', f'href="{REPO}blob/future/docs/Relay-UX.pdf"')
    page = page.replace('href="./docs/Relay-UX.pdf"', f'href="{REPO}blob/future/docs/Relay-UX.pdf"')
    page = page.replace('href="./ui-kit/"', f'href="{REPO}tree/future/ui-kit"')
    standalone.write_bytes(page.encode("utf-8"))
    return local


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    demo = bundle_demo()
    bundle_zip("relay-ui-kit.zip")
    bundle_zip("relay-offline.zip", demo)
