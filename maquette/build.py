#!/usr/bin/env python3
"""Génère les fichiers uniques de la maquette, à envoyer au client (mail, WeTransfer) :
tout est intégré (styles, scripts, polices, images), le fichier s'ouvre par double-clic et fonctionne hors ligne.

    python3 build.py                 -> toutes les pages connues
    python3 build.py index.html      -> une seule page

Pages : direction-artistique.html -> azul-direction-artistique.html ; index.html -> azul-maquette.html
"""
import base64
import pathlib
import re
import sys

RACINE = pathlib.Path(__file__).resolve().parent
SORTIES = {"direction-artistique.html": "azul-direction-artistique.html", "index.html": "azul-maquette.html"}
MIME = {".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2"}
# liens relatifs qui ne survivent pas à l'intégration : renvoyés vers le dépôt
DEPOT = "https://github.com/rayenebnt/Maroc/blob/claude/friendly-cerf-odpcns/maquette/"
_cache: dict[pathlib.Path, str] = {}


def data_uri(chemin: pathlib.Path) -> str:
    chemin = chemin.resolve()
    if chemin not in _cache:
        _cache[chemin] = f"data:{MIME[chemin.suffix]};base64,{base64.b64encode(chemin.read_bytes()).decode()}"
    return _cache[chemin]


def integrer_urls(texte: str, base: pathlib.Path) -> str:
    """url(...) des feuilles de style et src/href d'images -> data URI (chemins relatifs à `base`)."""
    def css(m: re.Match) -> str:
        cible = (base / m.group(2)).resolve()
        return f'url("{data_uri(cible)}")' if cible.suffix in MIME and cible.exists() else m.group(0)
    return re.sub(r"""url\((['"]?)([^'")]+?\.(?:woff2|webp|jpg|png|svg))\1\)""", css, texte)


def construire(page: str) -> pathlib.Path:
    src = RACINE / page
    html = src.read_text(encoding="utf-8")
    # le préchargement n'a plus de sens quand l'image est intégrée
    html = re.sub(r'<link rel="preload" as="image"[^>]*>\n?', "", html)

    def feuille(m: re.Match) -> str:
        f = RACINE / m.group(1)
        return "<style>\n" + integrer_urls(f.read_text(encoding="utf-8"), f.parent) + "\n</style>"
    html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)">', feuille, html)

    def script(m: re.Match) -> str:
        code = (RACINE / m.group(1)).read_text(encoding="utf-8")
        assert "</script" not in code.lower(), m.group(1)
        return "<script>\n" + code + "\n</script>"
    html = re.sub(r'<script src="([^"]+\.js)"></script>', script, html)

    html = re.sub(r'(src|href)="(assets/[^"]+\.(?:webp|jpg|png|svg))"', lambda m: f'{m.group(1)}="{data_uri(RACINE / m.group(2))}"', html)
    html = integrer_urls(html, RACINE)
    html = re.sub(r'href="([A-Z]+\.md)"', lambda m: f'href="{DEPOT}{m.group(1)}"', html)
    restes = re.findall(r'(?:src|href)="assets/[^"]+"', html)
    assert not restes, f"ressources non intégrées : {restes[:3]}"
    out = RACINE / SORTIES.get(page, page.replace(".html", "-unique.html"))
    out.write_text(html, encoding="utf-8")
    print(f"{out.name} : {out.stat().st_size / 1024 / 1024:.2f} Mo")
    return out


if __name__ == "__main__":
    pages = sys.argv[1:] or [p for p in SORTIES if (RACINE / p).exists()]
    for p in pages:
        construire(p)
