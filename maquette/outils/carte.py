#!/usr/bin/env python3
"""Carte schématique du Souss-Massa (6 préfectures et provinces) en SVG.

    python3 -I outils/carte.py      -> écrit assets/js/carte-souss.js

Les contours sont des polygones simplifiés, placés d'après la géographie réelle (côte atlantique, Anti-Atlas,
frontière sud-est) : une carte stylisée, volontairement anguleuse, pour la maquette. En production, la remplacer par
les contours officiels (par exemple OpenStreetMap, © contributeurs, ODbL) : les services en ligne n'étaient pas
joignables depuis l'environnement de la maquette.
"""
import json
import math
import pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent

# (longitude, latitude), sens horaire ; les frontières communes reprennent les mêmes sommets.
PROVINCES = {
    "agadir": [(-9.80, 30.95), (-9.30, 30.97), (-9.25, 30.70), (-9.40, 30.48), (-9.52, 30.40), (-9.61, 30.40),
               (-9.61, 30.42), (-9.65, 30.48), (-9.71, 30.55), (-9.80, 30.65), (-9.84, 30.73), (-9.82, 30.84)],
    "inezgane": [(-9.61, 30.40), (-9.52, 30.40), (-9.40, 30.38), (-9.38, 30.30), (-9.50, 30.27), (-9.63, 30.30), (-9.62, 30.36)],
    "chtouka": [(-9.63, 30.30), (-9.50, 30.27), (-9.38, 30.30), (-9.10, 30.28), (-8.85, 30.15), (-8.80, 29.95), (-9.05, 29.85),
                (-9.40, 29.88), (-9.70, 29.95), (-9.66, 30.06), (-9.63, 30.22)],
    "taroudant": [(-9.30, 30.97), (-9.00, 31.05), (-8.60, 30.98), (-8.20, 31.02), (-7.80, 30.95), (-7.45, 30.90), (-7.40, 30.55),
                  (-7.60, 30.20), (-8.00, 30.05), (-8.40, 29.95), (-8.80, 29.95), (-8.85, 30.15), (-9.10, 30.28), (-9.38, 30.30),
                  (-9.40, 30.38), (-9.52, 30.40), (-9.40, 30.48), (-9.25, 30.70)],
    "tiznit": [(-9.70, 29.95), (-9.40, 29.88), (-9.05, 29.85), (-8.80, 29.95), (-8.40, 29.95), (-8.55, 29.70), (-8.75, 29.35),
               (-9.00, 29.25), (-9.40, 29.35), (-9.80, 29.45), (-10.05, 29.55), (-9.95, 29.68), (-9.84, 29.80), (-9.72, 29.92)],
    "tata": [(-7.40, 30.55), (-7.00, 30.55), (-6.60, 30.30), (-6.45, 30.00), (-6.50, 29.60), (-7.00, 29.20), (-7.60, 28.95),
             (-8.30, 28.75), (-8.70, 28.95), (-8.75, 29.35), (-8.55, 29.70), (-8.40, 29.95), (-8.00, 30.05), (-7.60, 30.20)],
}
# Villes repères (coordonnées approximatives) ; rang 1 = chef-lieu affiché en grand
VILLES = [
    ("agadir", ("Agadir", "أكادير"), 30.4278, -9.5981, 1), ("inezgane", ("Inezgane", "إنزكان"), 30.3558, -9.5464, 2),
    ("biougra", ("Biougra", "بيوكرى"), 30.2144, -9.3708, 1), ("taroudant", ("Taroudant", "تارودانت"), 30.4703, -8.8770, 1),
    ("tiznit", ("Tiznit", "تيزنيت"), 29.6974, -9.7316, 1), ("tafraout", ("Tafraout", "تافراوت"), 29.7197, -8.9725, 2),
    ("tata", ("Tata", "طاطا"), 29.7428, -7.9725, 1), ("imsouane", ("Imsouane", "إمسوان"), 30.8397, -9.8214, 2),
    ("taghazout", ("Taghazout", "تغازوت"), 30.5446, -9.7086, 2), ("taliouine", ("Taliouine", "تالوين"), 30.5317, -7.9239, 2),
    ("aitbaha", ("Aït Baha", "آيت باها"), 30.0700, -9.1530, 2), ("akka", ("Akka", "أقا"), 29.3900, -8.2560, 2),
]


def main() -> None:
    tous = [p for poly in PROVINCES.values() for p in poly]
    lon0, lon1 = min(p[0] for p in tous), max(p[0] for p in tous)
    lat0, lat1 = min(p[1] for p in tous), max(p[1] for p in tous)
    k = math.cos(math.radians((lat0 + lat1) / 2))
    marge = 16
    echelle = (1000 - 2 * marge) / ((lon1 - lon0) * k)
    proj = lambda lon, lat: ((lon - lon0) * k * echelle + marge, (lat1 - lat) * echelle + marge)
    hauteur = round((lat1 - lat0) * echelle + 2 * marge)
    sortie = {"viewBox": f"0 0 1000 {hauteur}", "provinces": [], "villes": [], "schematique": True}
    for pid, poly in PROVINCES.items():
        pts = [proj(lon, lat) for lon, lat in poly]
        a = cx = cy = 0.0
        for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]):
            c = x1 * y2 - x2 * y1
            a += c; cx += (x1 + x2) * c; cy += (y1 + y2) * c
        a /= 2
        d = "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + "Z"
        sortie["provinces"].append({"id": pid, "d": d, "x": round(cx / (6 * a)), "y": round(cy / (6 * a))})
    for vid, nom, lat, lon, rang in VILLES:
        x, y = proj(lon, lat)
        sortie["villes"].append({"id": vid, "nom": {"fr": nom[0], "ar": nom[1], "en": nom[0]}, "x": round(x), "y": round(y), "rang": rang})
    js = ("/* Carte schématique du Souss-Massa : 6 préfectures et provinces (outils/carte.py).\n"
          "   Polygones simplifiés d'après la géographie réelle, à remplacer par les contours officiels en production. */\n"
          f"window.CARTE_SOUSS = {json.dumps(sortie, ensure_ascii=False)};\n")
    out = RACINE / "assets" / "js" / "carte-souss.js"
    out.write_text(js, encoding="utf-8")
    print(f"{out.name} : {out.stat().st_size / 1024:.1f} Ko, viewBox {sortie['viewBox']}")


if __name__ == "__main__":
    main()
