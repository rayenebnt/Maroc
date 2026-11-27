#!/usr/bin/env python3
"""Génère les fichiers uniques de la maquette, à envoyer au client (mail, WeTransfer) :
tout est intégré (styles, scripts, polices, images), le fichier s'ouvre par double-clic et fonctionne hors ligne.

    python3 build.py                 -> toutes les pages connues
    python3 build.py index.html      -> une seule page

Pages : direction-artistique.html -> azul-direction-artistique.html ; index.html -> azul-maquette.html
"""
import base64
import json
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

    # photos appelées par les gabarits : table d'images intégrées, une seule fois chacune
    if "const IMG = (nom) => `assets/img/${nom}.webp`;" in html:
        table = {p.stem: data_uri(p) for p in sorted((RACINE / "assets/img").glob("*.webp"))}
        html = html.replace("const IMG = (nom) => `assets/img/${nom}.webp`;",
                            "const IMG_DATA = " + json.dumps(table) + ";\n  const IMG = (nom) => IMG_DATA[nom];")
    html = re.sub(r'(src|href)="(assets/[^"]+\.(?:webp|jpg|png|svg))"', lambda m: f'{m.group(1)}="{data_uri(RACINE / m.group(2))}"', html)
    html = integrer_urls(html, RACINE)
    html = re.sub(r'href="([A-Z]+\.md)"', lambda m: f'href="{DEPOT}{m.group(1)}"', html)
    restes = re.findall(r'(?:src|href)="assets/[^"]+"', html)
    assert not restes, f"ressources non intégrées : {restes[:3]}"
    out = RACINE / SORTIES.get(page, page.replace(".html", "-unique.html"))
    out.write_text(html, encoding="utf-8")
    print(f"{out.name} : {out.stat().st_size / 1024 / 1024:.2f} Mo")
    return out


def version_artifact(unique: pathlib.Path, dossier: pathlib.Path) -> pathlib.Path:
    """Variante pour une publication en lien privé (Artifact) : la plateforme fournit elle-même
    doctype, <html>, <head> et <body> ; la langue et le sens d'écriture sont posés par un script en tête."""
    html = unique.read_text(encoding="utf-8")
    m = re.search(r'<html lang="([a-z]+)" dir="(ltr|rtl)">', html)
    lang, sens = (m.group(1), m.group(2)) if m else ("fr", "ltr")
    for motif in (r"<!doctype html>\s*", r'<html[^>]*>\s*', r"</html>\s*", r"<head>\s*", r"</head>\s*", r"<body>\s*", r"</body>\s*",
                  r'<meta charset="utf-8">\s*', r'<meta name="viewport"[^>]*>\s*', r'<meta name="theme-color"[^>]*>\s*',
                  r'<meta name="description"[^>]*>\s*', r'<link rel="icon"[^>]*>\s*'):
        html = re.sub(motif, "", html, count=1, flags=re.I)
    titre = re.search(r"<title>.*?</title>", html).group(0)
    # titre de publication : un nom court, sans signature
    nom = {"azul-maquette.html": "Maquette Azul", "azul-direction-artistique.html": "Direction artistique Azul"}.get(unique.name)
    if nom:
        html = html.replace(titre, f"<title>{nom}</title>", 1)
        titre = f"<title>{nom}</title>"
    html = html.replace(titre, titre + f'\n<script>document.documentElement.lang="{lang}";document.documentElement.dir="{sens}";</script>', 1)
    dossier.mkdir(parents=True, exist_ok=True)
    out = dossier / unique.name
    out.write_text(html, encoding="utf-8")
    print(f"{out} : {out.stat().st_size / 1024 / 1024:.2f} Mo (version Artifact)")
    return out


if __name__ == "__main__":
    args = sys.argv[1:]
    dossier_artifact = None
    if "--artifact" in args:
        i = args.index("--artifact")
        dossier_artifact = pathlib.Path(args[i + 1])
        del args[i:i + 2]
    pages = args or [p for p in SORTIES if (RACINE / p).exists()]
    for p in pages:
        sortie = construire(p)
        if dossier_artifact:
            version_artifact(sortie, dossier_artifact)
