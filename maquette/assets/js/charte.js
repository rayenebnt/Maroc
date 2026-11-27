/* Azul — comportements communs de la maquette (aucune dépendance).
 * Thème, langues (FR / AR / EN, RTL), motifs, arcs, apparitions, carrousels, prières, lecteur audio simulé.
 * Les animations se mettent en pause hors écran et quand l'onglet est caché ; mouvement réduit respecté. */
(function () {
  'use strict';
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const memo = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } },
  };
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
  const FUSEAU = 'Africa/Casablanca';
  const LOCALES = { fr: 'fr-MA', ar: 'ar-MA', en: 'en-GB' };

  /* ---------- Thème ---------- */
  function themeCourant() {
    const t = doc.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function initTheme() {
    const choix = memo.get('azul-theme');
    if (choix === 'dark' || choix === 'light') doc.setAttribute('data-theme', choix);
    const maj = () => $$('[data-theme-toggle]').forEach((b) => b.setAttribute('aria-pressed', String(themeCourant() === 'dark')));
    $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
      const t = themeCourant() === 'dark' ? 'light' : 'dark';
      doc.setAttribute('data-theme', t);
      memo.set('azul-theme', t);
      maj();
    }));
    maj();
  }

  /* ---------- Motifs : variables CSS (masques) ---------- */
  // Motif principal du site, choisi par le client : <html data-motif="tiznit|khatam|rosace"> (Tiznit par défaut).
  function motifPrincipal() {
    const m = doc.dataset.motif;
    return ['tiznit', 'khatam', 'rosace'].includes(m) ? m : 'tiznit';
  }
  function initMotifs() {
    if (!window.Motifs) return;
    const M = window.Motifs, s = doc.style;
    s.setProperty('--m-khatam', M.uri(M.tuile(M.khatam(45), { trait: '#000', epaisseur: 0.065, echelle: 40 })));
    s.setProperty('--m-rosace', M.uri(M.tuile(M.rosace(72), { trait: '#000', epaisseur: 0.055, echelle: 22 })));
    s.setProperty('--m-tiznit', M.uri(M.tiznit({ trait: '#000' })));
    s.setProperty('--m-frise', M.uri(M.tiznit({ trait: '#000', frise: true })));
    s.setProperty('--m-moucharabieh', M.uri(M.moucharabieh({ trait: '#000', pas: 20 })));
    s.setProperty('--m-tadelakt', M.uri(M.tadelakt(false)));
    s.setProperty('--m-tadelakt-clair', M.uri(M.tadelakt(true)));
    const principal = motifPrincipal();
    s.setProperty('--m-principal', `var(--m-${principal})`);
    s.setProperty('--m-principal-taille', { tiznit: '48px', khatam: '92px', rosace: '150px' }[principal]);
    // médaillons qui se dessinent : <div data-medaillon="principal|tiznit|rosace|khatam" data-rayon="4.2">
    $$('[data-medaillon]').forEach((el) => {
      let type = el.dataset.medaillon;
      if (type === 'principal') type = principal;
      el.innerHTML = type === 'tiznit'
        ? M.medaillonTiznit({ epaisseur: +(el.dataset.epaisseur || 1.1) })
        : M.medaillon(type, +(el.dataset.rayon || 4.2), { taille: 400, epaisseur: +(el.dataset.epaisseur || 1.1) });
      el.setAttribute('data-trace', '');
    });
    // panneaux colorés inline : <div data-panneau="khatam|rosace" data-couleurs="fond,grandes,petites,trait">
    $$('[data-panneau]').forEach((el) => {
      const [fond, grandes, petites, trait] = (el.dataset.couleurs || '').split(',');
      const type = el.dataset.panneau === 'principal' ? principal : el.dataset.panneau;
      if (type === 'tiznit') {
        el.style.backgroundImage = M.uri(M.tiznit({ fond, trait: grandes, plein: petites, epaisseur: 1.7 }));
        el.style.backgroundSize = `${+(el.dataset.echelle || 48)}px`;
        return;
      }
      const geo = type === 'rosace' ? M.rosace(+(el.dataset.angle || 72)) : M.khatam(+(el.dataset.angle || 45));
      const svg = M.tuile(geo, { fond, grandes, petites, trait, epaisseur: +(el.dataset.epaisseur || 0.09), echelle: +(el.dataset.echelle || 30) });
      el.style.backgroundImage = M.uri(svg);
    });
  }

  /* ---------- Arcs ---------- */
  // Chemin d'un arc dans une boîte w × h (px) : plein cintre, outrepassé (fer à cheval), brisé outrepassé (mérinide).
  function arcPath(w, h, type) {
    const r = w / 2, n = (v) => +v.toFixed(2);
    if (type === 'outrepasse') {
      const k = 0.07 * w, yj = r + Math.sqrt(r * r - (r - k) * (r - k));
      return `M${n(k)} ${n(h)}V${n(yj)}A${n(r)} ${n(r)} 0 1 1 ${n(w - k)} ${n(yj)}V${n(h)}Z`;
    }
    if (type === 'brise') {
      const k = 0.06 * w, rho = 0.62 * w, yc = Math.sqrt(rho * rho - (rho - r) * (rho - r));
      const yj = yc + Math.sqrt(rho * rho - (rho - k) * (rho - k));
      return `M${n(k)} ${n(h)}V${n(yj)}A${n(rho)} ${n(rho)} 0 0 1 ${n(r)} 0A${n(rho)} ${n(rho)} 0 0 1 ${n(w - k)} ${n(yj)}V${n(h)}Z`;
    }
    return `M0 ${n(h)}V${n(r)}A${n(r)} ${n(r)} 0 0 1 ${n(w)} ${n(r)}V${n(h)}Z`;
  }
  function appliquerArc(el) {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    el.style.clipPath = `path('${arcPath(w, h, el.dataset.arc)}')`;
    el.classList.add('arc--js');
  }
  function appliquerCadre(el) {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    let svg = el.querySelector(':scope > .arc-cadre');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'arc-cadre');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = '<path vector-effect="non-scaling-stroke"/>';
      el.appendChild(svg);
    }
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.firstChild.setAttribute('d', arcPath(w, h, el.dataset.arcCadre || 'brise'));
  }
  const ro = 'ResizeObserver' in window ? new ResizeObserver((es) => es.forEach((e) => {
    if (e.target.hasAttribute('data-arc')) appliquerArc(e.target);
    if (e.target.hasAttribute('data-arc-cadre')) appliquerCadre(e.target);
  })) : null;
  function initArcs(racine = document) {
    $$('[data-arc],[data-arc-cadre]', racine).forEach((el) => {
      if (el.hasAttribute('data-arc')) appliquerArc(el);
      if (el.hasAttribute('data-arc-cadre')) appliquerCadre(el);
      if (ro) ro.observe(el);
    });
  }

  /* ---------- Apparitions et pauses ---------- */
  // Les apparitions sont en CSS (liées au défilement) ; ici, seulement la pause des animations hors écran.
  function initVisibilite() {
    document.addEventListener('visibilitychange', () => doc.classList.toggle('onglet-cache', document.hidden));
    if (!('IntersectionObserver' in window)) return;
    const io2 = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('hors-ecran', !e.isIntersecting)), { rootMargin: '80px' });
    $$('[data-anime]').forEach((e) => io2.observe(e));
  }

  /* ---------- Typographie française : insécables (fine devant ; ! ? », normale devant :) ---------- */
  function typoFr(racine) {
    if (!racine) return;
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || p.closest('script,style,code,kbd,textarea')) return NodeFilter.FILTER_REJECT;
        const z = p.closest('[lang]');
        return z && z.getAttribute('lang').startsWith('fr') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const a = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) a.push(n);
    a.forEach((n) => {
      const t = n.nodeValue.replace(/ :/g, ' :').replace(/ ([;!?»])/g, ' $1').replace(/« /g, '« ');
      if (t !== n.nodeValue) n.nodeValue = t;
    });
  }

  /* ---------- Textes et langues ---------- */
  const T = () => window.TEXTES || {};
  function zoneLangue(el) { const z = el.closest('[lang]'); return (z && z.getAttribute('lang').slice(0, 2)) || 'fr'; }
  function texte(cle, lang) { const t = T()[lang] || {}; return cle in t ? t[cle] : ((T().fr || {})[cle] ?? ''); }

  function appliquerLangue(lang) {
    const zones = $$('[data-lz]');
    const cibles = zones.length ? zones : [doc];
    cibles.forEach((z) => {
      z.setAttribute('lang', lang);
      z.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      $$('[data-t]', z).forEach((el) => {
        const cle = el.dataset.t, repli = !(cle in (T()[lang] || {})) && lang !== 'fr';
        const v = texte(cle, lang);
        if (/<[a-z]/i.test(v)) el.innerHTML = v; else el.textContent = v;
        if (repli) { el.setAttribute('lang', 'fr'); el.setAttribute('dir', 'ltr'); el.dataset.repli = '1'; }
        else if (el.dataset.repli) { el.removeAttribute('lang'); el.removeAttribute('dir'); delete el.dataset.repli; }
      });
      $$('[data-t-attr]', z).forEach((el) => el.dataset.tAttr.split(';').forEach((paire) => {
        const [attr, cle] = paire.split(':');
        if (attr && cle) el.setAttribute(attr.trim(), texte(cle.trim(), lang));
      }));
    });
    if (lang === 'fr') cibles.forEach(typoFr);
    $$('[data-langue]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.langue === lang)));
    memo.set('azul-langue', lang);
    majDates();
    $$('[data-prieres]').forEach(majPrieres);
    $$('[data-lecteur]').forEach((l) => l._maj && l._maj());
    document.dispatchEvent(new CustomEvent('azul:langue', { detail: { lang } }));
  }
  function initLangues() {
    $$('[data-langue]').forEach((b) => b.addEventListener('click', () => appliquerLangue(b.dataset.langue)));
    const depart = (location.hash.match(/^#(fr|ar|en)\b/) || [])[1] || memo.get('azul-langue') || 'fr';
    appliquerLangue(['fr', 'ar', 'en'].includes(depart) ? depart : 'fr');
  }

  /* ---------- Dates (grégorienne et hégirienne, heure du Maroc) ---------- */
  function majDates() {
    const maintenant = new Date();
    $$('[data-date]').forEach((el) => {
      const lang = zoneLangue(el), loc = LOCALES[lang] || 'fr-MA';
      try {
        if (el.dataset.date === 'hegire') {
          const decalage = +(el.dataset.decalage || 0);
          const d = new Date(maintenant.getTime() + decalage * 864e5);
          el.textContent = new Intl.DateTimeFormat(`${loc}-u-ca-islamic-umalqura`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: FUSEAU }).format(d);
        } else {
          const t = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: FUSEAU }).format(maintenant);
          el.textContent = lang === 'fr' ? t.charAt(0).toUpperCase() + t.slice(1) : t;
        }
      } catch (e) { /* calendrier non pris en charge : on garde le texte d'origine */ }
    });
  }

  /* ---------- Horaires de prière (exemple) ---------- */
  function heureMaroc() {
    const p = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: FUSEAU }).formatToParts(new Date());
    const g = (t) => +p.find((x) => x.type === t).value;
    return g('hour') * 3600 + g('minute') * 60 + g('second');
  }
  function majPrieres(w) {
    const lignes = $$('.prieres__ligne', w);
    if (!lignes.length) return;
    const now = heureMaroc();
    const secs = lignes.map((l) => { const [h, m] = l.dataset.heure.split(':').map(Number); return h * 3600 + m * 60; });
    let i = secs.findIndex((s) => s > now);
    const demain = i === -1;
    if (demain) i = 0;
    lignes.forEach((l, k) => l.classList.toggle('is-prochaine', k === i));
    const reste = (secs[i] - now + (demain ? 86400 : 0));
    const h = Math.floor(reste / 3600), m = Math.floor((reste % 3600) / 60);
    const lang = zoneLangue(w);
    const nom = texte(lignes[i].dataset.nom, lang);
    const duree = h ? `${h} ${texte('u_h', lang)} ${String(m).padStart(2, '0')}` : `${m} ${texte('u_min', lang)}`;
    const cible = $('.prieres__compte', w);
    if (cible) cible.innerHTML = `${texte('priere_prochaine', lang)}${lang === 'fr' ? '\u00A0:' : ':'} <strong>${nom}</strong> ${texte('dans', lang)} <b><bdi>${duree}</bdi></b>`;
  }
  function initPrieres() {
    const ws = $$('[data-prieres]');
    if (!ws.length) return;
    ws.forEach(majPrieres);
    setInterval(() => { if (!document.hidden) ws.forEach(majPrieres); }, 20000);
  }

  /* ---------- Carrousels (hero) : la barre de progression CSS fait office de minuterie ---------- */
  function initCarrousels() {
    $$('[data-carrousel]').forEach((c) => {
      // éléments d'une même « une » (texte, image…) partagent la même valeur data-slide="0|1|2"
      const elems = $$('[data-slide]', c), ctrls = $$('[data-aller]', c);
      const n = new Set(elems.map((e) => e.dataset.slide)).size;
      if (n < 2) return;
      let i = 0;
      if (reduit.matches) c.classList.add('sans-auto');
      const aller = (k) => {
        i = (k + n) % n;
        elems.forEach((s) => { const on = +s.dataset.slide === i; s.classList.toggle('is-actif', on); if (s.hasAttribute('data-slide-texte')) s.setAttribute('aria-hidden', String(!on)); s.inert = !on && s.hasAttribute('data-slide-texte'); });
        ctrls.forEach((b, j) => { b.classList.toggle('is-actif', j === i); b.setAttribute('aria-current', String(j === i)); });
      };
      ctrls.forEach((b, j) => {
        b.addEventListener('click', () => aller(j));
        const barre = $('.progres i', b);
        if (barre) barre.addEventListener('animationend', () => { if (b.classList.contains('is-actif')) aller(i + 1); });
      });
      c.addEventListener('keydown', (e) => {
        if (!e.target.closest('[data-aller]')) return;
        const rtl = getComputedStyle(c).direction === 'rtl';
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const sens = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
          aller(i + sens);
          ctrls[i].focus();
        }
      });
      aller(i);
    });
  }

  /* ---------- Bandeau « En continu » : piste doublée pour une boucle sans couture ---------- */
  function initTickers() {
    $$('.ticker__piste').forEach((p) => {
      if (p.dataset.double) return;
      p.dataset.double = '1';
      $$(':scope > a', p).forEach((a) => { const c = a.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; p.appendChild(c); });
    });
  }

  /* ---------- Lecteur audio simulé (pas de son dans la maquette) ---------- */
  function fmt(s) { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  function initLecteurs() {
    $$('[data-lecteur]').forEach((l) => {
      let duree = +(l.dataset.duree || 1800);
      let t = +(l.dataset.position || 0), vitesse = 1, minuterie = null;
      const onde = $('.lecteur__onde', l), barres = [];
      if (onde && !onde.children.length) {
        let x = 7;
        for (let k = 0; k < 48; k++) {
          x = (x * 9301 + 49297) % 233280;
          const h = 22 + Math.round((x / 233280) * 70 * (0.55 + 0.45 * Math.sin(k / 5)));
          const b = document.createElement('i'); b.style.setProperty('--h', `${Math.min(100, Math.max(16, h))}%`);
          onde.appendChild(b);
        }
      }
      if (onde) barres.push(...onde.children);
      const maj = () => {
        const p = t / duree;
        barres.forEach((b, k) => b.classList.toggle('is-lu', k / barres.length < p));
        const a = $('[data-ecoule]', l), r = $('[data-restant]', l);
        if (a) a.textContent = fmt(t);
        if (r) r.textContent = '−' + fmt(duree - t);
        const v = $('[data-vitesse]', l);
        if (v) v.textContent = `${String(vitesse).replace('.', zoneLangue(l) === 'en' ? '.' : ',')}×`;
        const play = $('.lecteur__play', l);
        if (play) play.setAttribute('aria-label', texte(l.classList.contains('is-lecture') ? 'pause' : 'lecture', zoneLangue(l)));
      };
      l._maj = maj;
      const stop = () => { clearInterval(minuterie); minuterie = null; l.classList.remove('is-lecture'); maj(); };
      const jouer = () => {
        if (minuterie) return;
        l.classList.add('is-lecture');
        minuterie = setInterval(() => { if (document.hidden) return; t = Math.min(duree, t + 0.25 * vitesse); if (t >= duree) stop(); maj(); }, 250);
        maj();
      };
      l._jouer = jouer;
      l._stop = stop;
      l._charger = (d, pos = 0) => { stop(); duree = d; t = pos; maj(); };
      $('.lecteur__play', l)?.addEventListener('click', () => (minuterie ? stop() : jouer()));
      $('[data-recul]', l)?.addEventListener('click', () => { t = Math.max(0, t - 15); maj(); });
      $('[data-avance]', l)?.addEventListener('click', () => { t = Math.min(duree, t + 15); maj(); });
      $('[data-vitesse]', l)?.addEventListener('click', () => { vitesse = { 1: 1.25, 1.25: 1.5, 1.5: 2, 2: 1 }[vitesse]; maj(); });
      onde?.addEventListener('click', (e) => {
        const r = onde.getBoundingClientRect();
        const rtl = getComputedStyle(onde).direction === 'rtl';
        const p = (rtl ? r.right - e.clientX : e.clientX - r.left) / r.width;
        t = Math.max(0, Math.min(1, p)) * duree; maj();
      });
      maj();
    });
  }

  /* ---------- Contrastes WCAG (planche de la charte) ---------- */
  function lum(hex) {
    const c = hex.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contraste(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
  function initContrastes() {
    $$('[data-contraste]').forEach((el) => {
      const [fg, bg, usage] = el.dataset.contraste.split('|');
      const r = contraste(fg, bg);
      const seuil = usage === 'grand' ? 3 : 4.5;
      el.textContent = `${r.toFixed(1).replace('.', ',')}:1 · ${r >= 7 ? 'AAA' : r >= seuil ? 'AA' : 'insuffisant'}${usage === 'grand' ? ' (grand texte)' : ''}`;
      el.classList.toggle('is-ko', r < seuil);
    });
  }

  function init() {
    initTheme();
    initMotifs();
    initTickers();
    initLangues();
    initArcs();
    initVisibilite();
    initCarrousels();
    initPrieres();
    initLecteurs();
    initContrastes();
    typoFr(document.body);
    doc.classList.add('js-pret');
  }
  window.Azul = { arcPath, initArcs, appliquerLangue, contraste, texte, typoFr, memo, zoneLangue, motifPrincipal,
    langue: () => (doc.getAttribute('lang') || 'fr').slice(0, 2) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
