/* Motifs géométriques d'Azul, calculés (aucune image) :
 *  - « Khatam » : étoiles à 8 branches, pavage octogones + carrés (méthode de Hankin) ;
 *  - « Rosace » : étoiles à 12 branches, pavage dodécagones + triangles (méthode de Hankin) ;
 *  - « Tiznit » : losanges et chevrons des tapis et des bijoux amazighs ;
 *  - « Moucharabieh » : treillis de bois tourné ;
 *  - « Tadelakt » : grain très fin pour les fonds.
 * Chaque motif est une tuile répétable : chaîne SVG utilisable inline ou en data URI (masques CSS). */
(function (global) {
  'use strict';
  const R = Math.PI / 180;
  const f = (n) => +n.toFixed(3);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const unit = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
  const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const regular = (c, n, r, a0) => Array.from({ length: n }, (_, k) => [c[0] + r * Math.cos(a0 + k * 2 * Math.PI / n), c[1] + r * Math.sin(a0 + k * 2 * Math.PI / n)]);

  function inter(p, d, q, e) {
    const den = d[0] * e[1] - d[1] * e[0];
    if (Math.abs(den) < 1e-9) return null;
    const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den;
    return add(p, mul(d, t));
  }

  /* Méthode de Hankin (« polygones en contact ») : du milieu de chaque arête partent deux rayons inclinés
   * de θ ; ils s'arrêtent à leur rencontre. Renvoie les segments et le contour étoilé de chaque polygone. */
  function hankin(poly, theta) {
    const n = poly.length;
    const mid = poly.map((v, i) => mul(add(v, poly[(i + 1) % n]), 0.5));
    const edge = poly.map((v, i) => unit(sub(poly[(i + 1) % n], v)));
    const star = [];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const p = inter(mid[i], rot(edge[i], theta), mid[j], rot(mul(edge[j], -1), -theta)) || mul(add(mid[i], mid[j]), 0.5);
      star.push(mid[i], p);
    }
    return star;
  }

  const ptsPath = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';

  /* Pavage 4.8.8 : octogones et carrés de côté 1, période L = 1 + √2. */
  function khatam(theta = 45) {
    const L = 1 + Math.SQRT2, t = theta * R, ro = 1 / (2 * Math.sin(Math.PI / 8));
    const oct = [], sq = [];
    for (let i = -1; i <= 2; i++) for (let j = -1; j <= 2; j++) {
      oct.push(hankin(regular([i * L, j * L], 8, ro, Math.PI / 8), t));
      sq.push(hankin(regular([(i + 0.5) * L, (j + 0.5) * L], 4, Math.SQRT1_2, 0), t));
    }
    return { w: L, h: L, grandes: oct, petites: sq };
  }

  /* Pavage 3.12.12 : dodécagones et triangles de côté 1, réseau triangulaire. Tuile rectangulaire D × D√3. */
  function rosace(theta = 67.5) {
    const a = 1 / (2 * Math.tan(Math.PI / 12)), rd = 1 / (2 * Math.sin(Math.PI / 12)), D = 2 * a;
    const A1 = [D, 0], A2 = [D / 2, D * Math.sqrt(3) / 2], t = theta * R;
    const at = (i, j) => add(mul(A1, i), mul(A2, j));
    const dod = [], tri = [];
    const triangle = (c1, c2, c3) => {
      const g = mul(add(add(c1, c2), c3), 1 / 3);
      const pts = [[c1, c2], [c2, c3], [c3, c1]].map(([p, q]) => {
        const m = mul(add(p, q), 0.5);
        let n = unit(rot(sub(q, p), Math.PI / 2));
        if ((g[0] - m[0]) * n[0] + (g[1] - m[1]) * n[1] < 0) n = mul(n, -1);
        return add(m, mul(n, 0.5));
      });
      pts.sort((p, q) => Math.atan2(p[1] - g[1], p[0] - g[0]) - Math.atan2(q[1] - g[1], q[0] - g[0]));
      tri.push(hankin(pts, t));
    };
    for (let i = -3; i <= 3; i++) for (let j = -2; j <= 3; j++) {
      const c = at(i, j);
      dod.push(hankin(regular(c, 12, rd, 15 * R), t));
      triangle(c, at(i + 1, j), at(i, j + 1));
      triangle(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    }
    return { w: D, h: D * Math.sqrt(3), grandes: dod, petites: tri };
  }

  /* Tuile SVG d'un motif de Hankin.
   * o.trait : couleur du tracé ; o.epaisseur : en unités du pavage ; o.grandes / o.petites : remplissages des étoiles ;
   * o.fond : couleur de fond ; o.echelle : taille en px d'une unité ; o.classe : classe ajoutée au tracé. */
  function tuile(m, o = {}) {
    const k = o.echelle || 24, W = f(m.w * k), H = f(m.h * k);
    const sc = (stars) => stars.map((s) => ptsPath(s.map((p) => mul(p, k)))).join('');
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
    if (o.fond) svg += `<rect width="${W}" height="${H}" fill="${o.fond}"/>`;
    if (o.grandes) svg += `<path d="${sc(m.grandes)}" fill="${o.grandes}"/>`;
    if (o.petites) svg += `<path d="${sc(m.petites)}" fill="${o.petites}"/>`;
    if (o.trait) svg += `<path d="${sc([...m.grandes, ...m.petites])}" fill="none" stroke="${o.trait}" stroke-width="${f((o.epaisseur || 0.08) * k)}" stroke-linejoin="round"${o.classe ? ` class="${o.classe}"` : ''}/>`;
    return svg + '</svg>';
  }

  /* « Tiznit » : chaîne de losanges, pointillés et chevrons (frise ou fond en quinconce). */
  function tiznit(o = {}) {
    const c = o.trait || '#000', w = 48, h = o.frise ? 24 : 48, e = o.epaisseur || 1.6;
    const losange = (cx, cy, rx, ry) => `M${cx} ${cy - ry}L${cx + rx} ${cy}L${cx} ${cy + ry}L${cx - rx} ${cy}Z`;
    let d = losange(24, 12, 20, 10) + losange(24, 12, 11, 5.5);
    let pleins = losange(24, 12, 3.2, 1.6) + losange(2, 12, 2.2, 1.1) + losange(46, 12, 2.2, 1.1);
    if (!o.frise) {
      d += losange(0, 36, 20, 10) + losange(48, 36, 20, 10) + losange(0, 36, 11, 5.5) + losange(48, 36, 11, 5.5);
      pleins += losange(0, 36, 3.2, 1.6) + losange(48, 36, 3.2, 1.6) + losange(24, 36, 2.2, 1.1);
    } else {
      d += 'M0 1.5L6 4.5L12 1.5L18 4.5L24 1.5L30 4.5L36 1.5L42 4.5L48 1.5M0 22.5L6 19.5L12 22.5L18 19.5L24 22.5L30 19.5L36 22.5L42 19.5L48 22.5';
    }
    const fond = o.fond ? `<rect width="${w}" height="${h}" fill="${o.fond}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${fond}<path d="${d}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linejoin="miter"/><path d="${pleins}" fill="${o.plein || c}"/></svg>`;
  }

  /* Médaillon « Tiznit » : losanges emboîtés, bande en zigzag et chevrons, comme un bijou ou un tapis amazigh.
   * Chaque tracé peut « se dessiner » (pathLength = 1). */
  function medaillonTiznit(o = {}) {
    const S = 400, c = S / 2, e = o.epaisseur || 1.2;
    const los = (r) => `M${c} ${c - r}L${c + r} ${c}L${c} ${c + r}L${c - r} ${c}Z`;
    // bande en zigzag entre deux losanges (rayons r1 > r2), n dents par côté
    const zigzag = (r1, r2, n) => {
      const pts = [];
      const coins = [[c, c - 1], [c + 1, c], [c, c + 1], [c - 1, c]];
      for (let k = 0; k < 4; k++) {
        const [ax, ay] = coins[k], [bx, by] = coins[(k + 1) % 4];
        for (let i = 0; i < n * 2; i++) {
          const t = i / (n * 2), r = i % 2 ? r2 : r1;
          pts.push([c + ((ax - c) + ((bx - c) - (ax - c)) * t) * r, c + ((ay - c) + ((by - c) - (ay - c)) * t) * r]);
        }
      }
      return 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
    };
    const chevrons = [[c, 6, 0, 1], [S - 6, c, -1, 0], [c, S - 6, 0, -1], [6, c, 1, 0]].map(([x, y, dx, dy]) => {
      const p = dx ? [[x, y - 16], [x + dx * 14, y], [x, y + 16]] : [[x - 16, y], [x, y + dy * 14], [x + 16, y]];
      return 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
    }).join('');
    const traces = [los(186), los(170), zigzag(170, 142, 7), los(142), los(108), zigzag(108, 86, 5), los(86), los(52), chevrons];
    const paths = traces.map((d, i) => `<path pathLength="1" class="trace" d="${d}"${i === 7 ? ' fill="currentColor" fill-opacity=".14"' : ''}/>`).join('');
    const point = (x, y, r = 7) => `M${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}L${f(x - r)} ${f(y)}Z`;
    const pleins = [los(18), point(c, c - 125), point(c + 125, c), point(c, c + 125), point(c - 125, c)].join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="${e}" stroke-linejoin="miter">${paths}</g><path d="${pleins}" fill="currentColor"/></svg>`;
  }

  /* « Moucharabieh » : barreaux et perles de bois tourné. */
  function moucharabieh(o = {}) {
    const c = o.trait || '#000', s = o.pas || 18, b = f(s * 0.09), r = f(s * 0.16), r2 = f(s * 0.085);
    const barres = `M${-b / 2} 0h${b}v${s}h${-b}zM${s - b / 2} 0h${b}v${s}h${-b}zM0 ${-b / 2}h${s}v${b}H0zM0 ${s - b / 2}h${s}v${b}H0z`;
    const perles = [[0, 0, r], [s, 0, r], [0, s, r], [s, s, r], [s / 2, 0, r2], [s / 2, s, r2], [0, s / 2, r2], [s, s / 2, r2]]
      .map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><g fill="${c}"><path d="${barres}"/>${perles}</g></svg>`;
  }

  /* « Tadelakt » : grain de chaux, très discret. */
  function tadelakt(clair = false) {
    const v = clair ? 1 : 0;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${v}  0 0 0 0 ${v}  0 0 0 0 ${v}  0 0 0 .6 0"/></filter><rect width="220" height="220" filter="url(#g)"/></svg>`;
  }

  const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  /* Médaillon : le motif autour d'un centre d'étoile, découpé en disque, chaque tracé prêt à « se dessiner ».
   * type : 'rosace' | 'khatam' ; rayon : en unités du pavage ; o.taille : px. */
  function medaillon(type = 'rosace', rayon = 4.2, o = {}) {
    const m = type === 'khatam' ? khatam(o.angle || 45) : rosace(o.angle || 72);
    const taille = o.taille || 400, k = taille / (2 * rayon), c = taille / 2;
    const proches = [...m.grandes, ...m.petites].filter((s) => {
      const g = s.reduce((a, p) => add(a, p), [0, 0]).map((v) => v / s.length);
      return Math.hypot(g[0], g[1]) < rayon + 1.2;
    }).sort((a, b) => {
      const d = (s) => Math.hypot(...s.reduce((x, p) => add(x, p), [0, 0]).map((v) => v / s.length));
      return d(a) - d(b);
    });
    const id = 'md' + Math.random().toString(36).slice(2, 7);
    const paths = proches.map((s, i) => `<path pathLength="1" class="trace"${i === 0 ? ' fill="currentColor" fill-opacity=".16" stroke-width="1.6"' : ''} style="animation-delay:${(i * 0.035).toFixed(3)}s" d="${ptsPath(s.map((p) => [c + p[0] * k, c + p[1] * k]))}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${taille} ${taille}" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="${c}" cy="${c}" r="${c - 1}"/></clipPath></defs><g clip-path="url(#${id})" fill="none" stroke="currentColor" stroke-width="${o.epaisseur || 1.2}" stroke-linejoin="round">${paths}</g><circle cx="${c}" cy="${c}" r="${c - 1}" fill="none" stroke="currentColor" stroke-width="${o.epaisseur || 1.2}" pathLength="1" class="trace"/></svg>`;
  }

  global.Motifs = { hankin, khatam, rosace, tuile, tiznit, moucharabieh, tadelakt, uri, medaillon, medaillonTiznit };
})(window);
