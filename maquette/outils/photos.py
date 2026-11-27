#!/usr/bin/env python3
"""Photos provisoires de la maquette, prises sur Wikimedia Commons (licences libres, usage commercial permis).

Trois commandes, à lancer depuis le dossier maquette/ avec `python3 -I outils/photos.py ...` :

  candidats  --out FICHIER.json          liste les photos des articles Wikipedia consacrés à la région
  vignettes  --in FICHIER.json --dir DOS télécharge des vignettes et fabrique des planches contact numérotées
  importer   --selection outils/photos.json --cache DOS
                                         télécharge les photos retenues, les recadre, les étalonne,
                                         les enregistre en WebP dans assets/img/ et écrit CREDITS.md

Le réseau est sollicité doucement (une requête par seconde environ) avec un identifiant client générique.
"""
import argparse
import html
import io
import json
import pathlib
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.error
import urllib.request

UA = "MaquetteBot/1.0 (generic design-mockup image tool)"
RACINE = pathlib.Path(__file__).resolve().parent.parent  # maquette/

# Articles consacrés à la région (et à sa culture) dont on explore les illustrations.
ARTICLES = [
    ("en", "Taghazout"), ("fr", "Taghazout"), ("en", "Imsouane"), ("fr", "Imsouane"),
    ("en", "Agadir"), ("fr", "Agadir"), ("en", "Agadir_Oufella"), ("fr", "Kasbah_d'Agadir_Oufella"),
    ("fr", "Souk_El_Had_d'Agadir"), ("en", "Tamraght"), ("fr", "Aourir"),
    ("en", "Taroudant"), ("fr", "Taroudant"), ("en", "Tiznit"), ("fr", "Tiznit"),
    ("en", "Tafraout"), ("fr", "Tafraout"), ("en", "Ameln_Valley"), ("fr", "Anti-Atlas"),
    ("en", "Anti-Atlas"), ("en", "Souss-Massa_National_Park"), ("fr", "Parc_national_de_Souss-Massa"),
    ("fr", "Vallée_du_Paradis_(Maroc)"), ("en", "Immouzer_Ida_Outanane"), ("en", "Tata,_Morocco"),
    ("en", "Argania"), ("fr", "Arganier"), ("en", "Argan_oil"), ("fr", "Huile_d'argan"),
    ("en", "Amlou"), ("en", "Ahwash"), ("fr", "Ahwach"), ("en", "Zellij"), ("fr", "Zellige"),
    ("en", "Moroccan_cuisine"), ("en", "Maghrebi_mint_tea"), ("en", "Tajine"),
    ("fr", "Grenier_collectif"), ("en", "Souss-Massa"), ("fr", "Souss-Massa"),
    ("en", "Adrar_Stadium"), ("fr", "Aït_Baha"), ("en", "Berber_jewelry"), ("en", "Moroccan_rugs"),
]

EXCLUS = re.compile(r"(map|carte|karte|locator|location|logo|flag|drapeau|coat_of_arms|blason|armoiries|"
                    r"emblem|diagram|schema|plan_|\.svg|\.png|\.gif|\.tif|icon|chart|graph|seal_of)", re.I)


def get(url: str, binaire: bool = False, essais: int = 3):
    for i in range(essais):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
                return data if binaire else data.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if i == essais - 1 or e.code not in (429, 500, 502, 503, 504):
                raise
            attente = int(e.headers.get("Retry-After", "0") or 0) or 15 * (i + 1)
            print(f"  {e.code} : nouvel essai dans {min(attente, 90)} s", file=sys.stderr)
            time.sleep(min(attente, 90))
        except Exception as e:  # noqa: BLE001
            if i == essais - 1:
                raise
            print(f"  nouvel essai ({e})", file=sys.stderr)
            time.sleep(4 * (i + 1))


def candidats(out: pathlib.Path) -> None:
    vus: dict[str, dict] = {}
    for lang, titre in ARTICLES:
        url = f"https://{lang}.wikipedia.org/api/rest_v1/page/media-list/{urllib.parse.quote(titre)}"
        try:
            d = json.loads(get(url))
        except Exception as e:  # noqa: BLE001
            print(f"! {lang}:{titre} : {e}", file=sys.stderr)
            time.sleep(1.2)
            continue
        n = 0
        for it in d.get("items", []):
            fichier = it.get("title", "")
            if it.get("type") != "image" or EXCLUS.search(fichier) or not re.search(r"\.jpe?g$", fichier, re.I):
                continue
            src = (it.get("srcset") or [{}])[0].get("src", "")
            if not src:
                continue
            src = "https:" + src if src.startswith("//") else src
            entree = vus.setdefault(fichier, {"fichier": fichier, "vignette": src.split("?")[0], "articles": []})
            entree["articles"].append(f"{lang}:{titre}")
            n += 1
        print(f"{lang}:{titre} : {n} photo(s)")
        time.sleep(1.2)
    liste = list(vus.values())
    out.write_text(json.dumps(liste, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(liste)} candidates -> {out}")


def vignettes(src: pathlib.Path, dossier: pathlib.Path) -> None:
    dossier.mkdir(parents=True, exist_ok=True)
    liste = json.loads(src.read_text(encoding="utf-8"))
    chemins = []
    for i, c in enumerate(liste, 1):
        dest = dossier / f"{i:03d}.jpg"
        if not dest.exists():
            try:
                dest.write_bytes(get(c["vignette"], binaire=True))
            except Exception as e:  # noqa: BLE001
                print(f"! {i} {c['fichier']} : {e}", file=sys.stderr)
                continue
            time.sleep(0.5)
        chemins.append((i, dest))
    # planches contact de 30 vignettes (6 x 5), numérotées
    for k in range(0, len(chemins), 30):
        lot = chemins[k:k + 30]
        args = []
        for i, p in lot:
            args += ["-label", f"#{i}", str(p)]
        sortie = dossier / f"planche_{k // 30 + 1:02d}.jpg"
        subprocess.run(["montage", *args, "-tile", "6x5", "-geometry", "250x170+4+4", "-pointsize", "16",
                        "-background", "#222", "-fill", "white", str(sortie)], check=True)
        print(sortie)


def canonique(fichier: str) -> str:
    """« Fichier:Nom du fichier.jpg » ou « File:… » -> « File:Nom_du_fichier.jpg »."""
    return "File:" + re.sub(r"^(File|Fichier):", "", fichier).replace(" ", "_")


def licence_et_auteur(fichier: str) -> dict:
    """Lit la page du fichier sur Commons (wikitexte) pour l'auteur et la licence."""
    url = "https://commons.wikimedia.org/w/rest.php/v1/page/" + urllib.parse.quote(canonique(fichier))
    d = json.loads(get(url, essais=5))
    wt = d.get("source", "")
    desc = re.search(r"\|\s*[Dd]escription\s*=\s*(.+)", wt)
    if desc:
        print("   description :", re.sub(r"\{\{|\}\}|\[\[|\]\]", "", desc.group(1))[:160])
    auteur = ""
    m = re.search(r"\|\s*[Aa]uthor\s*=\s*(.+)", wt)
    if m:
        auteur = m.group(1).strip()
        auteur = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]+)\]\]", r"\1", auteur)          # [[User:X|X]] -> X
        auteur = re.sub(r"\[(?:https?://\S+)\s+([^\]]+)\]", r"\1", auteur)          # [url texte] -> texte
        auteur = re.sub(r"\{\{[Uu]ser:([^/}|]+)[^}]*\}\}", r"\1", auteur)
        auteur = re.sub(r"\{\{(?:[Cc]reator|[Uu])\s*\|\s*([^}|]+)[^}]*\}\}", r"\1", auteur)
        auteur = re.sub(r"\{\{[^}]*\}\}|<[^>]+>|'''?|\s+", " ", auteur).strip(" ,.-")
    licences = re.findall(r"\{\{\s*(?:self\|)?((?:[Cc]c-[a-z0-9.-]+(?:\|[a-z0-9.-]+)*)|[Pp][Dd]-[^}|]+|GFDL[^}|]*|[Cc]c-zero)", wt)
    lic = ""
    for l in licences:
        l = l.split("|")[0].lower()
        if l.startswith("cc"):
            lic = l.upper().replace("CC-", "CC ").replace("-", " ").replace("ZERO", "0 (domaine public)")
            break
        lic = l
    return {"auteur": html.unescape(auteur) or "voir la page du fichier", "licence": lic or "voir la page du fichier"}


def importer(selection: pathlib.Path, cache: pathlib.Path) -> None:
    from PIL import Image, ImageEnhance, ImageOps  # import tardif : seule cette commande en a besoin

    cache.mkdir(parents=True, exist_ok=True)
    sel = json.loads(selection.read_text(encoding="utf-8"))
    credits = []
    for p in sel:
        fichier = p["fichier"]
        nom = p["nom"]
        brut = cache / f"{nom}.jpg"
        if not brut.exists():
            base = canonique(fichier).removeprefix("File:")
            import hashlib
            h = hashlib.md5(base.encode("utf-8")).hexdigest()
            enc = urllib.parse.quote(base)
            for largeur in (2560, 1920, 1280, 960):
                url = f"https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{enc}/{largeur}px-{enc}"
                try:
                    brut.write_bytes(get(url, binaire=True, essais=1))
                    break
                except Exception:  # noqa: BLE001
                    time.sleep(1)
            else:
                url = f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{enc}"
                brut.write_bytes(get(url, binaire=True, essais=5))
            time.sleep(1.5)
        meta_f = cache / "meta.json"
        meta = json.loads(meta_f.read_text(encoding="utf-8")) if meta_f.exists() else {}
        info = p.get("credit") or meta.get(fichier)
        if not info:
            try:
                info = licence_et_auteur(fichier)
                meta[fichier] = info
                meta_f.write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
            except Exception as e:  # noqa: BLE001
                print(f"! crédits indisponibles pour {fichier} : {e}", file=sys.stderr)
                info = {"auteur": "à compléter (voir la page du fichier)", "licence": "à compléter"}
            time.sleep(6)
        img = Image.open(io.BytesIO(brut.read_bytes()))
        img = ImageOps.exif_transpose(img).convert("RGB")
        # recadrage au format demandé autour du point d'intérêt (fx, fy en proportions)
        for sortie in p["formats"]:
            w, h = sortie["l"], sortie["h"]
            fx, fy = p.get("focus", [0.5, 0.5])
            ratio = w / h
            iw, ih = img.size
            if iw / ih > ratio:
                cw, ch = int(ih * ratio), ih
            else:
                cw, ch = iw, int(iw / ratio)
            x = min(max(int(fx * iw - cw / 2), 0), iw - cw)
            y = min(max(int(fy * ih - ch / 2), 0), ih - ch)
            im = img.crop((x, y, x + cw, y + ch)).resize((w, h), Image.LANCZOS)
            # étalonnage commun : un peu de chaleur et de densité, sans excès
            r, g, b = im.split()
            r = r.point(lambda v: min(255, int(v * 1.04 + 3)))
            b = b.point(lambda v: int(v * 0.95))
            im = Image.merge("RGB", (r, g, b))
            im = ImageEnhance.Contrast(im).enhance(p.get("contraste", 1.06))
            im = ImageEnhance.Color(im).enhance(p.get("saturation", 1.05))
            dest = RACINE / "assets" / "img" / f"{nom}{sortie.get('suffixe', '')}.webp"
            qualite = sortie.get("q", 72)
            im.save(dest, "WEBP", quality=qualite, method=6)
            while dest.stat().st_size > sortie.get("max_ko", 200) * 1024 and qualite > 40:
                qualite -= 6
                im.save(dest, "WEBP", quality=qualite, method=6)
            print(f"{dest.name} : {w}x{h}, {dest.stat().st_size // 1024} Ko (q{qualite})")
        page = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(canonique(fichier))
        credits.append(f"| `{nom}` | {p.get('legende', '')} | {info['auteur']} | {info['licence']} | [{canonique(fichier)}]({page}) |")
    (RACINE / "CREDITS.md").write_text(
        "# Crédits des photos provisoires\n\n"
        "Photos de **Wikimedia Commons**, sous licences libres qui autorisent l'usage commercial "
        "à condition de citer l'auteur (et, pour les licences « SA », de partager les adaptations sous la même licence). "
        "Elles sont recadrées et légèrement étalonnées pour la maquette. "
        "**À remplacer** par les photos et vidéos du client (ou par des photos achetées) avant la mise en ligne.\n\n"
        "| Fichier | Sujet | Auteur | Licence | Source |\n|---|---|---|---|---|\n" + "\n".join(credits) + "\n",
        encoding="utf-8")
    print(f"CREDITS.md : {len(credits)} photo(s)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("candidats"); a.add_argument("--out", type=pathlib.Path, required=True)
    b = sub.add_parser("vignettes"); b.add_argument("--in", dest="src", type=pathlib.Path, required=True)
    b.add_argument("--dir", type=pathlib.Path, required=True)
    c = sub.add_parser("importer"); c.add_argument("--selection", type=pathlib.Path, required=True)
    c.add_argument("--cache", type=pathlib.Path, required=True)
    args = ap.parse_args()
    if args.cmd == "candidats":
        candidats(args.out)
    elif args.cmd == "vignettes":
        vignettes(args.src, args.dir)
    else:
        importer(args.selection, args.cache)
