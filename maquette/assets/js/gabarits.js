/* Azul — gabarits du site (HTML généré à partir de DONNEES, dans la langue courante).
 * Chaque texte porte data-t="clé" : le changement de langue remplace les textes sans reconstruire la page.
 * Utilisation dans la page : un conteneur vide, suivi d'un script qui appelle Gabarits.monter('nom')
 * (le conteneur est rempli pendant la lecture de la page : le premier affichage est déjà complet). */
(function () {
  'use strict';
  const D = window.DONNEES, UI = window.TEXTES_UI;
  const LANGS = ['fr', 'ar', 'en'];
  const TX = (window.TEXTES = window.TEXTES || { fr: {}, ar: {}, en: {} });
  const reg = (cle, v) => { if (v == null) return; if (typeof v === 'string') { TX.fr[cle] = v; return; } LANGS.forEach((l) => { if (v[l] != null) TX[l][cle] = v[l]; }); };
  Object.entries(UI).forEach(([k, v]) => reg(k, v));

  /* ---------- Enregistrement des contenus (clés de traduction) ---------- */
  const A = {};
  D.articles.forEach((a) => {
    A[a.id] = a;
    ['titre', 'chapo', 'alt', 'genre', 'duree', 'quand'].forEach((c) => reg(`${a.id}_${c}`, a[c]));
    a.langues = LANGS.filter((l) => l === 'fr' || (a.titre[l] != null));
  });
  (window.CARTE_SOUSS?.villes || []).forEach((v) => reg('ville_' + v.id, v.nom));
  D.provinces.forEach((p) => { reg('prov_' + p.id, p.nom); reg('provtype_' + p.id, p.type); reg('provchef_' + p.id, p.chef); p.voir.forEach((v, i) => reg(`provvoir_${p.id}_${i}`, v)); });
  reg('prov_region', { fr: 'Toute la région', ar: 'كل الجهة', en: 'Across the region' });
  D.rubriques.forEach((r) => r.sous.forEach((s, i) => reg(`rubsous_${r.id}_${i}`, s)));
  D.ticker.forEach((t, i) => reg('tk_' + i, LANGS.reduce((o, l) => (o[l] = `<b>${t.h}</b> ${t.t[l]}`, o), {})));
  D.chiffres.forEach((c, i) => reg('ch_' + i, c.t));
  const V = D.videos;
  [V.semaine, ...V.rail, ...V.shorts].forEach((v) => { reg(v.id + '_titre', v.titre); reg(v.id + '_serie', v.serie); reg(v.id + '_chapo', v.chapo); });
  reg('direct_quand', V.direct.quand); reg('direct_titre', V.direct.titre);
  D.emissions.forEach((e) => { reg(e.id + '_nom', e.nom); reg(e.id + '_genre', e.genre); reg(e.id + '_langue', e.langue); });
  reg('ep_titre', D.episode.titre); reg('ep_resume', D.episode.resume);
  D.destinations.forEach((d) => { reg(d.id + '_nom', d.nom); reg(d.id + '_titre', d.titre); });
  Object.entries(D.mois).forEach(([k, v]) => reg('mois_' + k, v));
  D.agenda.forEach((e) => ['titre', 'lieu', 'jour', 'fin', 'hegire'].forEach((c) => reg(`${e.id}_${c}`, e[c])));
  D.typesAgenda.forEach((t) => reg('ta_' + t.id, t.nom));
  ['titre', 'chapo', 'citation', 'alt', 'duree'].forEach((c) => reg('pt_' + c, D.portrait[c]));
  const S = D.sport;
  ['comp', 'dom', 'ext', 'quand', 'lieu'].forEach((c) => reg('spm_' + c, S.match[c]));
  S.resultats.forEach((r, i) => ['comp', 'a', 'b'].forEach((c) => reg(`spr_${i}_${c}`, r[c])));
  ['nom', 'niveau', 'vent'].forEach((c) => reg('sps_' + c, S.spot[c]));
  reg('im_jour', D.images.jour.titre); D.images.galerie.forEach((g, i) => reg('im_' + i, g.t));
  D.meteo.jours.forEach((j) => { reg(j.id + '_nom', j.nom); reg(j.id + '_court', j.court); reg(j.id + '_etat', j.etat); });
  D.meteo.villes.forEach((v, i) => reg('mv_' + i, v.nom));

  /* ---------- Outils ---------- */
  const lang = () => (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2);
  // Chemin d'une photo (assets/img/<nom>.webp). build.py remplace cette ligne par une table d'images intégrées.
  const IMG = (nom) => `assets/img/${nom}.webp`;
  // Photos déclinées en variantes (-l paysage, -p portrait, -v vignette) : choisir la bonne selon l'usage
  const VARIANTES = new Set(['imsouane-surf', 'argan-plantation', 'tafraout-granit', 'agadir-couchant']);
  const variante = (nom, usage) => (VARIANTES.has(nom) ? `${nom}-${usage === 'grand' ? 'l' : 'v'}` : nom);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const val = (cle) => { const l = lang(); return TX[l][cle] ?? TX.fr[cle] ?? ''; };
  const repli = (cle) => (lang() !== 'fr' && !(cle in TX[lang()]) && cle in TX.fr ? ' lang="fr" dir="ltr" data-repli="1"' : '');
  // texte traduisible
  const t = (cle, tag = 'span', attrs = '') => { const x = val(cle); return `<${tag} data-t="${cle}"${repli(cle)}${attrs ? ' ' + attrs : ''}>${/<[a-z]/i.test(x) ? x : esc(x)}</${tag}>`; };
  // attribut traduisible : renvoie `attr="…"` et la déclaration data-t-attr associée
  const ta = (paires) => {
    const decl = paires.map(([a, c]) => `${a}:${c}`).join(';');
    return paires.map(([a, c]) => `${a}="${esc(val(c))}"`).join(' ') + ` data-t-attr="${decl}"`;
  };
  const ico = (id, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const img = (nom, w = 960, h = 720, alt = '', extra = '') => `<img src="${IMG(nom)}" width="${w}" height="${h}" alt="${alt}" ${extra || 'loading="lazy" decoding="async"'}>`;
  const dims = (nom) => (/-l$/.test(nom) ? [1600, 900] : /-p$/.test(nom) ? [880, 1100] : /-v$/.test(nom) ? [132, 162] : [960, 720]);
  const imgA = (a, extra, usage) => { const nom = a.img && variante(a.img, usage); const [w, h] = dims(nom || ''); return a.img ? `<img src="${IMG(nom)}" width="${w}" height="${h}" ${a.alt ? ta([['alt', a.id + '_alt']]) : 'alt=""'} ${extra || 'loading="lazy" decoding="async"'}>` : ''; };
  const chip = (rub, extra = '') => `<span class="chip chip--${rub}${extra}" data-t="nav_${rub}">${esc(val('nav_' + rub))}</span>`;
  const absences = (a) => LANGS.filter((l) => !a.langues.includes(l)).map((l) => ' sans-' + l).join('');
  const badgeRepli = `<span class="badge badge--repli" data-t="en_francais">${esc(val('en_francais'))}</span>`;
  const meta = (a, avecAuteur) => `<span class="meta">${avecAuteur ? t('redaction') : ''}${t(a.id + '_quand')}${a.duree ? t(a.id + '_duree') : ''}${badgeRepli}</span>`;
  const lienArticle = (a) => `#article-${a.id}`;
  // Dates du jour (heure du Maroc), calculées au rendu ; charte.js les remet à jour au changement de langue
  const LOC = { fr: 'fr-MA', ar: 'ar-MA', en: 'en-GB' };
  const dateLongue = () => { try { const s = new Intl.DateTimeFormat(LOC[lang()], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Casablanca' }).format(new Date()); return lang() === 'fr' ? s.charAt(0).toUpperCase() + s.slice(1) : s; } catch (e) { return ''; } };
  const dateHegire = () => { try { return new Intl.DateTimeFormat(`${LOC[lang()]}-u-ca-islamic-umalqura`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Casablanca' }).format(new Date()); } catch (e) { return ''; } };

  /* ---------- Cartes d'article ---------- */
  const carte = {
    grande: (a) => `<a class="carte carte--grande${absences(a)}" href="${lienArticle(a)}"><div class="carte__media">${imgA(a, '', 'grand')}</div>${chip(a.rub)}${t(a.id + '_titre', 'span', 'class="carte__titre"')}${a.chapo ? t(a.id + '_chapo', 'span', 'class="carte__chapo"') : ''}${meta(a)}</a>`,
    compacte: (a) => `<a class="carte carte--compacte${absences(a)}" href="${lienArticle(a)}"><div class="carte__media">${imgA(a)}</div><div class="carte__corps">${chip(a.rub)}${t(a.id + '_titre', 'span', 'class="carte__titre"')}${meta(a)}</div></a>`,
    ligne: (a) => `<a class="carte carte--ligne${absences(a)}" href="${lienArticle(a)}">${chip(a.rub)}${t(a.id + '_titre', 'span', 'class="carte__titre"')}${meta(a)}</a>`,
    arc: (a, type = 'outrepasse') => `<a class="carte carte--une${absences(a)}" href="${lienArticle(a)}"><div class="carte__media arc" data-arc="${type}">${imgA(a)}</div>${chip(a.rub)}${t(a.id + '_titre', 'span', 'class="carte__titre"')}${a.chapo ? t(a.id + '_chapo', 'span', 'class="carte__chapo"') : ''}${meta(a)}</a>`,
  };

  const teteSection = (kicker, titre, sous, lien, attrs = '') => `<div class="tete-section"${attrs}><div>${kicker ? `<span class="kicker">${kicker}</span>` : ''}<h2 class="h2">${titre}</h2>${sous ? `<p class="tete-section__sous">${sous}</p>` : ''}</div>${lien ? `<a class="lien" href="${lien[0]}">${t(lien[1])}${ico('fleche', 'ico--sens')}</a>` : ''}</div>`;

  /* ---------- Icônes ---------- */
  const ICONES = {
    fleche: '<path d="M5 12h14M13 6l6 6-6 6"/>', chevron: '<path d="m9 6 6 6-6 6"/>',
    play: '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="5" width="4.2" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    recherche: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lune: '<path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7z"/>', menu: '<path d="M4 7h16M4 12h16M4 17h10"/>', fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
    casque: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
    croissant: '<path d="M15.5 4.2A8 8 0 1 0 19.8 16a6.5 6.5 0 0 1-4.3-11.8z"/>', vague: '<path d="M2 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    vent: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>', goutte: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>', horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    whatsapp: '<path d="M4 20l1.2-4A8 8 0 1 1 8.3 19z"/><path d="M9 8.5c0 3 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2.4-1.8-2.8-2.8l.8-1-1-2z"/>',
    facebook: '<path d="M15 3.5h-2.2A3.8 3.8 0 0 0 9 7.3V10H6.5v3.6H9V21h3.7v-7.4h2.6l.6-3.6h-3.2V7.8c0-.7.5-1.1 1.1-1.1H15z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8v.1"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46M14 3c.4 2.6 2.2 4.3 5 4.6"/>', x: '<path d="M4.5 4h4l11 16h-4zM19.5 4l-6.2 7.1M4.5 20l6.4-7.3"/>',
    lien: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    calendrier: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', maison: '<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/>',
    journal: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h5"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3"/>',
    micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>', meteo: '<circle cx="9" cy="9" r="3.5"/><path d="M9 2.5v1.2M3.7 4.3l.9.9M2.5 9h1.2M17 19H8.5a4 4 0 1 1 1-7.9A5.5 5.5 0 0 1 20 13.5 3 3 0 0 1 17 19z"/>',
    envoyer: '<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5"/>', photo: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.6"/><path d="M8.5 6l1.5-2.5h4L15.5 6"/>',
    coche: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', cloche: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  };
  const icones = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONES).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}<symbol id="em-khatam" viewBox="-50 -50 100 100"><rect x="-34" y="-34" width="68" height="68" fill="var(--em1,#B4532F)"/><rect x="-34" y="-34" width="68" height="68" fill="var(--em1,#B4532F)" transform="rotate(45)"/><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="var(--em3,var(--bg))" stroke-width="2.2" opacity=".55"/><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="var(--em3,var(--bg))" stroke-width="2.2" opacity=".55" transform="rotate(45)"/><circle r="15.5" fill="var(--em3,var(--bg))"/><rect x="-7.6" y="-7.6" width="15.2" height="15.2" fill="var(--em2,#E2A13B)"/><rect x="-7.6" y="-7.6" width="15.2" height="15.2" fill="var(--em2,#E2A13B)" transform="rotate(45)"/></symbol></defs></svg>`;

  // Icônes météo en couleur
  const meteoIco = (type, cls = '') => {
    const soleil = '<g class="soleil-tourne" data-anime-boucle><circle cx="32" cy="32" r="11" fill="#E2A13B"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4.2 4.2M44.8 44.8 49 49M15 49l4.2-4.2M44.8 19.2 49 15" stroke="#E2A13B" stroke-width="3" stroke-linecap="round"/></g>';
    if (type === 'soleil') return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${soleil}</svg>`;
    if (type === 'eclaircies') return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="25" cy="25" r="10" fill="#E2A13B"/><path class="nuage-glisse" d="M21 48h25a9 9 0 0 0 0-18 12 12 0 0 0-23 3 7.5 7.5 0 0 0-2 15z" fill="#C9D2E3"/></svg>`;
    return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><path class="nuage-glisse" d="M17 46h28a10 10 0 0 0 0-20 13 13 0 0 0-25 3 8.5 8.5 0 0 0-3 17z" fill="#AEB5C4"/></svg>`;
  };

  const logo = () => `<a class="logo" href="#haut" aria-label="Azul"><svg class="logo__embleme" aria-hidden="true"><use href="#em-khatam"/></svg><span class="logo__noms"><span class="logo__latin">Azul</span><span class="logo__autres"><span lang="ar">أزول</span><i></i><span lang="zgh-Tfng">ⴰⵣⵓⵍ</span></span></span></a>`;
  const reseaux = (cls = '') => `<div class="reseaux ${cls}">${[['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok'], ['whatsapp', 'WhatsApp']].map(([i, n]) => `<a href="#" aria-label="${n}">${ico(i)}</a>`).join('')}</div>`;
  const langues = (cls = '') => `<div class="langues ${cls}" role="group" ${ta([['aria-label', 'langue']])}>${[['fr', 'FR'], ['ar', 'ع'], ['en', 'EN']].map(([l, n]) => `<button type="button" data-langue="${l}" lang="${l}" aria-pressed="${lang() === l}">${n}</button>`).join('')}</div>`;
  const boutonTheme = () => `<button type="button" class="btn-icone theme-btn" data-theme-toggle aria-pressed="false" ${ta([['aria-label', 'theme_sombre']])}>${ico('soleil', 'ico-soleil')}${ico('lune', 'ico-lune')}</button>`;

  /* ======================= Sections ======================= */
  const G = {};

  G.icones = icones;

  G.entete = () => `
  <a class="sr-only sr-only--focus" href="#contenu" data-t="aller_contenu">${esc(val('aller_contenu'))}</a>
  <div class="utile">
    <div class="container">
      <span class="utile__date"><b data-date="long">${esc(dateLongue())}</b> · <span data-date="hegire">${esc(dateHegire())}</span></span>
      <div class="utile__droite">
        <a href="#meteo" class="utile__item utile__meteo">${ico('soleil')}${t('meteo_ville')} <b>24°</b></a>
        <a href="#meteo" class="utile__item utile__priere" data-prochaine-priere>${ico('croissant')}<span data-pp-nom>${esc(val('p_asr'))}</span> <b data-pp-heure>16:18</b></a>
        <a href="#agenda" class="utile__item utile__liens">${t('agenda')}</a>
        <a href="#meteo" class="utile__item utile__liens">${t('pratique')}</a>
        ${reseaux('utile__reseaux')}
      </div>
    </div>
  </div>
  <div class="barre">
    <div class="container">
      ${logo()}
      <nav class="nav" ${ta([['aria-label', 'rubriques']])}>
        ${D.rubriques.map((r, i) => `<a href="#${r.id === 'actu' ? 'fil' : r.id}" data-mega="${r.id}" aria-haspopup="true" aria-expanded="false"${i === 0 ? ' aria-current="page"' : ''} data-t="nav_${r.id}">${esc(val('nav_' + r.id))}</a>`).join('')}
      </nav>
      <div class="barre__actions">
        <button type="button" class="recherche-btn" data-ouvrir-recherche ${ta([['aria-label', 'rechercher']])}>${ico('recherche')}${t('rechercher')}<kbd aria-hidden="true">/</kbd></button>
        ${langues('barre__langues')}
        ${boutonTheme()}
        <a href="#lettre" class="btn btn--plein btn--petit barre__lettre">${t('newsletter')}</a>
        <button type="button" class="btn-icone burger" data-ouvrir-menu aria-expanded="false" ${ta([['aria-label', 'menu']])}>${ico('menu')}</button>
      </div>
    </div>
    <div class="mega" data-mega-panneau hidden></div>
  </div>
  <div class="frise frise--entete"></div>`;

  G.ticker = () => `<div class="ticker" data-anime ${ta([['aria-label', 'en_continu']])}>
    <span class="ticker__label" data-t="en_continu">${esc(val('en_continu'))}</span>
    <div class="ticker__fil"><div class="ticker__piste" data-anime-boucle>${D.ticker.map((_, i) => `<a href="#fil" data-t="tk_${i}">${val('tk_' + i)}</a>`).join('')}</div></div>
  </div>`;

  G.hero = () => {
    const unes = D.unes.map((id) => A[id]);
    const action = (a) => a.video
      ? `<a href="${lienArticle(a)}" class="btn btn--plein">${ico('play', 'ico--plein')}${t('regarder')}</a><a href="${lienArticle(a)}" class="btn btn--contour">${t('lire')}${ico('fleche', 'ico--sens')}</a>`
      : `<a href="${lienArticle(a)}" class="btn btn--plein">${t('lire')}${ico('fleche', 'ico--sens')}</a><button type="button" class="btn btn--contour" data-ecouter-article="${a.id}">${ico('casque')}${t('ecouter')}</button>`;
    return `<section class="hero-a" data-carrousel data-anime aria-roledescription="carrousel" ${ta([['aria-label', 'a_la_une']])}>
    <div class="container hero-a__grille">
      <div class="hero-a__textes">
        ${unes.map((a, i) => `<article class="hero-a__slide${i === 0 ? ' is-actif' : ''}${absences(a)}" data-slide="${i}" data-slide-texte${i ? ' aria-hidden="true" inert' : ''}>
          <div class="hero-a__haut">${chip(a.rub)}<span class="kicker" style="--kc:var(--ink-3)" data-t="a_la_une">${esc(val('a_la_une'))}</span></div>
          ${t(a.id + '_titre', i === 0 ? 'h1' : 'h2', 'class="display"')}
          ${t(a.id + '_chapo', 'p', 'class="chapo"')}
          <div class="meta">${t('redaction')}<span>${a.genre ? `<span data-t="${a.id}_genre">${esc(val(a.id + '_genre'))}</span> · ` : ''}<span data-t="${a.id}_duree">${esc(val(a.id + '_duree'))}</span></span>${badgeRepli}<span class="rangee" style="gap:4px">${LANGS.map((l) => `<span class="badge badge--langue${a.langues.includes(l) ? '' : ' is-absente'}" lang="${l}">${{ fr: 'FR', ar: 'ع', en: 'EN' }[l]}</span>`).join('')}</span></div>
          <div class="hero-a__actions">${action(a)}</div>
        </article>`).join('')}
      </div>
      <div class="hero-a__visuel" data-arc-cadre="brise">
        <div class="hero-a__orne" data-medaillon="principal" data-rayon="5" data-epaisseur="1"></div>
        <div class="arc hero-a__arc" data-arc="brise">
          ${unes.map((a, i) => `<img class="hero-a__img${i === 0 ? ' is-actif' : ''}" data-slide="${i}" src="${IMG(a.img + '-p')}" width="880" height="1100" ${ta([['alt', a.id + '_alt']])} ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`).join('')}
        </div>
      </div>
    </div>
    <div class="container">
      <div class="hero-a__controles" role="group" ${ta([['aria-label', 'choisir_une']])}>
        ${unes.map((a, i) => `<button type="button" class="ctrl${i === 0 ? ' is-actif' : ''}" data-aller="${i}"><span class="arc ctrl__vignette" data-arc="plein"><img src="${IMG(a.img + '-v')}" alt="" width="132" height="162"></span><span class="ctrl__textes"><span class="ctrl__rub" data-t="nav_${a.rub}">${esc(val('nav_' + a.rub))}</span>${t(a.id + '_titre', 'span', 'class="ctrl__titre"')}</span><span class="progres"><i></i></span></button>`).join('')}
      </div>
    </div>
  </section>`;
  };

  G.aNePasManquer = () => `<section class="section section--serree" aria-labelledby="anpm-titre">
    <div class="container">
      <div class="anpm">
        <h2 class="anpm__titre kicker" id="anpm-titre" data-t="a_ne_pas_manquer">${esc(val('a_ne_pas_manquer'))}</h2>
        <div class="anpm__liste">${D.aNePasManquer.map((id) => carte.compacte(A[id])).join('')}</div>
      </div>
    </div>
  </section>`;

  G.filMeteo = () => {
    const M = D.meteo, j0 = M.jours[0];
    const courbe = (j) => {
      const w = 320, h = 96, pad = 14, xs = j.heures.map((_, i) => pad + i * ((w - 2 * pad) / (j.heures.length - 1)));
      const min = Math.min(...j.heures) - 2, max = Math.max(...j.heures) + 2;
      const ys = j.heures.map((v) => h - 18 - ((v - min) / (max - min)) * (h - 40));
      const d = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join('');
      return `<svg class="courbe" viewBox="0 0 ${w} ${h}" role="img" ${ta([['aria-label', 'courbe']])}><path class="courbe__aire" d="${d}L${xs[xs.length - 1]} ${h - 14}L${xs[0]} ${h - 14}Z"/><path class="courbe__ligne" d="${d}"/>${xs.map((x, i) => `<circle cx="${x.toFixed(1)}" cy="${ys[i].toFixed(1)}" r="2.6"/><text x="${x.toFixed(1)}" y="${(ys[i] - 8).toFixed(1)}">${j.heures[i]}°</text><text class="courbe__h" x="${x.toFixed(1)}" y="${h - 2}">${M.heures[i]}</text>`).join('')}</svg>`;
    };
    return `<section class="section" id="fil" aria-labelledby="fil-titre">
    <div class="container fil-meteo">
      <div class="fil">
        ${teteSection(`<span data-t="en_continu">${esc(val('en_continu'))}</span>`, `<span id="fil-titre" data-t="fil_titre">${esc(val('fil_titre'))}</span>`, t('fil_sous'), null)}
        <div class="filtres" role="group" data-filtres="fil" ${ta([['aria-label', 'toute_region']])}>
          <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${t('toute_region')}</button>
          ${D.provinces.map((p) => `<button type="button" class="filtre" data-filtre="${p.id}" aria-pressed="false">${t('prov_' + p.id)}</button>`).join('')}
        </div>
        <ol class="fil__liste" data-liste="fil">
          ${D.fil.map((f) => { const a = A[f.a]; return `<li class="fil__item${absences(a)}" data-prov="${a.prov}"><span class="fil__heure"><b>${f.h}</b>${f.hier ? t('hier', 'small') : ''}</span><a class="fil__lien" href="${lienArticle(a)}"><span class="fil__haut">${chip(a.rub)}<span class="fil__prov" data-t="prov_${a.prov}">${esc(val('prov_' + a.prov))}</span></span>${t(a.id + '_titre', 'span', 'class="fil__titre"')}${badgeRepli}</a></li>`; }).join('')}
        </ol>
        <p class="fil__vide" data-vide="fil" hidden>${t('fil_vide')}</p>
        <a class="lien" href="#fil">${t('fil_plus')}${ico('fleche', 'ico--sens')}</a>
      </div>
      <aside class="colonne">
        <div class="widget meteo" id="meteo" data-meteo data-anime>
          <div class="widget__tete"><h2 class="widget__titre" data-t="meteo_titre">${esc(val('meteo_titre'))}</h2>${t('meteo_ville', 'span', 'class="note"')}</div>
          <div class="segments meteo__onglets" role="tablist" ${ta([['aria-label', 'meteo_titre']])}>
            ${M.jours.map((j, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-jour="${i}">${t(j.id + '_court')}</button>`).join('')}
          </div>
          ${M.jours.map((j, i) => `<div class="meteo__jourpanneau" role="tabpanel" data-panneau-jour="${i}"${i ? ' hidden' : ''}>
            <div class="meteo__actuel">${meteoIco(j.ic, 'meteo__icone')}<div><div class="meteo__temp chiffres">${i === 0 ? 24 : j.max}°</div><div class="note">${t(j.id + '_etat')} · <bdi>${j.min}° / ${j.max}°</bdi></div></div></div>
            ${courbe(j)}
          </div>`).join('')}
          <div class="meteo__villes"><span class="bloc__titre" data-t="dans_region">${esc(val('dans_region'))}</span><ul>${M.villes.map((v, i) => `<li>${meteoIco(v.ic)}${t('mv_' + i)}<b class="chiffres">${v.t}°</b></li>`).join('')}</ul></div>
          <div class="meteo__mer"><span class="bloc__titre" data-t="mer_surf">${esc(val('mer_surf'))}</span>
            <div class="meteo__mer-grille">
              <div>${ico('vague')}${t('houle')}<b><bdi>${M.mer.houle}</bdi></b></div><div>${ico('horloge')}${t('periode')}<b><bdi>${M.mer.periode}</bdi></b></div>
              <div>${ico('vent')}${t('vent')}<b><bdi>${M.mer.vent}</bdi></b></div><div>${ico('goutte')}${t('eau')}<b><bdi>${M.mer.eau}</bdi></b></div>
            </div>
            <p class="note">${t('maree_haute')} <bdi>${M.mer.pm}</bdi> · ${t('maree_basse')} <bdi>${M.mer.bm}</bdi> · ${t('lever')} <bdi>${M.soleil.lever}</bdi> · ${t('coucher')} <bdi>${M.soleil.coucher}</bdi></p>
          </div>
          <a class="lien" href="#meteo">${t('meteo_complete')}${ico('fleche', 'ico--sens')}</a>
        </div>
        <div class="widget prieres" data-prieres>
          <div class="widget__tete"><h2 class="widget__titre" data-t="prieres_titre">${esc(val('prieres_titre'))}</h2>${t('meteo_ville', 'span', 'class="note"')}</div>
          <div class="prieres__liste">${D.prieres.map(([n, h]) => `<div class="prieres__ligne" data-heure="${h}" data-nom="${n}">${t(n)}<b>${h}</b></div>`).join('')}</div>
          <p class="prieres__compte"></p>
          <p class="note">${t('exemple_horaires')}</p>
        </div>
        ${G.pubPave()}
      </aside>
    </div>
  </section>`;
  };

  G.pubPave = () => `<div class="pub pub--pave" aria-hidden="true"><span class="pub__label" data-t="pub">${esc(val('pub'))}</span><div class="pub__zone motif motif--principal"><span data-t="pub_ici">${esc(val('pub_ici'))}</span><small>300 × 250</small></div></div>`;
  G.pubBanniere = () => `<div class="container"><div class="pub pub--banniere" aria-hidden="true"><span class="pub__label" data-t="pub">${esc(val('pub'))}</span><div class="pub__zone motif motif--principal"><span data-t="pub_ici">${esc(val('pub_ici'))}</span><span class="btn btn--contour btn--petit" data-t="pub_cta">${esc(val('pub_cta'))}</span><small class="pub__format"></small></div></div></div>`;

  G.rubriques = () => {
    const B = D.blocs;
    const chiffres = D.chiffres.map((c, i) => `<div class="chiffre"><b class="chiffre__v chiffres"><bdi dir="ltr" data-compte="${c.v}" data-decimales="${c.decimales || 0}" data-suffixe="${esc(c.suffixe)}">${new Intl.NumberFormat({ fr: 'fr-MA', ar: 'ar-MA', en: 'en-GB' }[lang()], { minimumFractionDigits: c.decimales || 0, maximumFractionDigits: c.decimales || 0 }).format(c.v)}${esc(c.suffixe)}</bdi></b>${t('ch_' + i)}</div>`).join('');
    return `<section class="section rubrique" id="societe" aria-labelledby="societe-titre">
      <div class="container">
        ${teteSection(t('societe_sous'), `<span id="societe-titre" data-t="nav_societe">${esc(val('nav_societe'))}</span>`, null, ['#societe', 'tout_voir'])}
        <div class="rubrique__grille rubrique__grille--societe">
          ${carte.grande(A[B.societe.grand])}
          <div class="rubrique__liste">${B.societe.liste.map((id) => carte.ligne(A[id])).join('')}</div>
        </div>
      </div>
    </section>
    <section class="section rubrique rubrique--economie" id="economie" aria-labelledby="economie-titre">
      <div class="container">
        ${teteSection(t('economie_sous'), `<span id="economie-titre" data-t="nav_economie">${esc(val('nav_economie'))}</span>`, null, ['#economie', 'tout_voir'])}
        <div class="chiffres-cles" data-anime><div class="chiffres-cles__tete"><span class="bloc__titre" data-t="chiffres_titre">${esc(val('chiffres_titre'))}</span>${t('chiffres_note', 'span', 'class="note"')}</div><div class="chiffres-cles__grille">${chiffres}</div></div>
        <div class="rubrique__grille">
          ${carte.grande(A[B.economie.grand])}
          <div class="rubrique__liste">${B.economie.liste.map((id) => carte.ligne(A[id])).join('')}</div>
        </div>
      </div>
    </section>
    <section class="section rubrique" id="culture" aria-labelledby="culture-titre">
      <div class="container">
        ${teteSection(t('culture_sous'), `<span id="culture-titre" data-t="nav_culture">${esc(val('nav_culture'))}</span>`, null, ['#culture', 'tout_voir'])}
        <div class="culture">
          <div class="culture__arc">${carte.arc(A[B.culture.arc])}</div>
          <div class="culture__autres">${B.culture.autres.map((id) => carte.grande(A[id])).join('')}
            <a class="carte carte--texte motif motif--principal${absences(A[B.culture.texte])}" href="${lienArticle(A[B.culture.texte])}">${chip('culture')}${t(B.culture.texte + '_titre', 'span', 'class="carte__titre"')}${t(B.culture.texte + '_chapo', 'span', 'class="carte__chapo"')}${meta(A[B.culture.texte])}</a>
          </div>
        </div>
      </div>
    </section>`;
  };

  G.videos = () => {
    const vs = V.semaine;
    const vignette = (v) => `<a class="video" href="#video-${v.id}"><div class="video__media">${img(v.img, ...dims(v.img), '', 'loading="lazy" decoding="async"')}<span class="video__play">${ico('play', 'ico--plein')}</span><span class="badge badge--sombre video__duree">${v.duree}</span></div>${t(v.id + '_serie', 'span', 'class="video__serie"')}${t(v.id + '_titre', 'span', 'class="video__titre"')}</a>`;
    const short = (v) => `<a class="short" href="#video-${v.id}"><div class="short__media">${img(v.img, ...dims(v.img), '', 'loading="lazy" decoding="async"')}<span class="badge badge--sombre short__duree">${v.duree}</span></div>${t(v.id + '_titre', 'span', 'class="short__titre"')}</a>`;
    return `<section class="section videos theme-sombre motif motif--principal fond-page" id="videos" aria-labelledby="videos-titre">
    <div class="container">
      ${teteSection(t('videos_sous'), `<span id="videos-titre" data-t="nav_videos">${esc(val('nav_videos'))}</span>`, null, ['#videos', 'tout_voir'])}
      <div class="videos__une">
        <a class="videos__lecteur" href="#video-${vs.id}"><div class="videos__media">${img(vs.img, 960, 720, '', 'loading="lazy" decoding="async"')}<span class="videos__play">${ico('play', 'ico--plein')}</span><span class="badge badge--sombre videos__duree">${vs.duree}</span></div></a>
        <div class="videos__texte">
          <span class="kicker" style="--kc:var(--safran)" data-t="reportage_semaine">${esc(val('reportage_semaine'))}</span>
          ${t(vs.id + '_serie', 'span', 'class="video__serie"')}
          ${t(vs.id + '_titre', 'h3', 'class="h2"')}
          ${t(vs.id + '_chapo', 'p', 'class="chapo"')}
          <a href="#video-${vs.id}" class="btn btn--plein">${ico('play', 'ico--plein')}${t('regarder')}</a>
          <div class="direct"><span class="badge badge--live" data-t="prochain_direct">${esc(val('prochain_direct'))}</span><div>${t('direct_titre', 'b')}${t('direct_quand', 'span', 'class="note"')}</div><button type="button" class="btn btn--verre btn--petit">${ico('cloche')}${t('rappel')}</button></div>
        </div>
      </div>
      <div class="rail" data-rail>
        <div class="rail__tete"><span class="bloc__titre" data-t="nav_videos">${esc(val('nav_videos'))}</span><div class="rail__fleches"><button type="button" class="btn-icone" data-rail-prec ${ta([['aria-label', 'precedent']])}>${ico('chevron', 'ico--sens ico--retourne')}</button><button type="button" class="btn-icone" data-rail-suiv ${ta([['aria-label', 'suivant']])}>${ico('chevron', 'ico--sens')}</button></div></div>
        <div class="rail__piste">${V.rail.map(vignette).join('')}</div>
      </div>
      <div class="rail rail--shorts" data-rail>
        <div class="rail__tete"><span class="bloc__titre" data-t="formats_courts">${esc(val('formats_courts'))}</span><div class="rail__fleches"><button type="button" class="btn-icone" data-rail-prec ${ta([['aria-label', 'precedent']])}>${ico('chevron', 'ico--sens ico--retourne')}</button><button type="button" class="btn-icone" data-rail-suiv ${ta([['aria-label', 'suivant']])}>${ico('chevron', 'ico--sens')}</button></div></div>
        <div class="rail__piste">${V.shorts.map(short).join('')}</div>
      </div>
    </div>
  </section>`;
  };

  G.podcasts = () => {
    const ep = D.episode, em = D.emissions.find((e) => e.id === ep.emission);
    const pochette = (e, cls = '') => `<div class="pochette ${cls}" data-panneau="principal" data-couleurs="${e.couleurs}" data-echelle="40"><span class="pochette__nom" data-t="${e.id}_nom">${esc(val(e.id + '_nom'))}</span></div>`;
    return `<section class="section podcasts" id="podcasts" aria-labelledby="podcasts-titre">
    <div class="container">
      ${teteSection(t('podcasts_sous'), `<span id="podcasts-titre" data-t="nav_podcasts">${esc(val('nav_podcasts'))}</span>`, null, ['#podcasts', 'toutes_emissions'])}
      <div class="podcasts__grille">
        <article class="episode">
          <div class="episode__pochette arc" data-arc="plein">${pochette(em, 'pochette--grande')}</div>
          <div class="episode__texte">
            <span class="kicker" data-t="dernier_episode">${esc(val('dernier_episode'))}</span>
            <span class="episode__emission">${t(em.id + '_nom')} · ${t('ep')} ${ep.numero}</span>
            ${t('ep_titre', 'h3', 'class="h3 episode__titre"')}
            ${t('ep_resume', 'p', 'class="texte"')}
            <div class="rangee"><button type="button" class="btn btn--plein" data-jouer-episode>${ico('play', 'ico--plein')}${t('ecouter_episode')}</button><span class="meta"><span><bdi>36 min</bdi></span>${t(em.id + '_langue')}</span></div>
          </div>
        </article>
        <div class="emissions">${D.emissions.map((e) => `<a class="emission" href="#podcast-${e.id}">${pochette(e)}<span class="emission__nom" data-t="${e.id}_nom">${esc(val(e.id + '_nom'))}</span>${t(e.id + '_genre', 'span', 'class="note"')}<span class="emission__n"><bdi>${e.n}</bdi> ${t('episodes')}</span></a>`).join('')}</div>
      </div>
    </div>
  </section>`;
  };

  G.decouvrir = () => {
    const C = window.CARTE_SOUSS;
    const carteSvg = `<svg class="carte-souss__svg" viewBox="${C.viewBox}" role="group" ${ta([['aria-label', 'carte_titre']])}>
      ${C.provinces.map((p) => `<path class="province" data-province="${p.id}" d="${p.d}" tabindex="0" role="button" ${ta([['aria-label', 'prov_' + p.id]])}/>`).join('')}
      ${C.villes.map((v) => `<g class="ville ville--${v.rang}"><circle cx="${v.x}" cy="${v.y}" r="${v.rang === 1 ? 6 : 4}"/>${t('ville_' + v.id, 'text', `x="${v.x + 10}" y="${v.y + 5}"`)}</g>`).join('')}
      <text class="carte-souss__ocean" x="40" y="${parseInt(C.viewBox.split(' ')[3], 10) - 40}" data-t="ocean">${esc(val('ocean'))}</text>
    </svg>`;
    const panneau = (p, i) => `<div class="province-info" data-info-province="${p.id}"${i ? ' hidden' : ''}>
      <span class="note">${t('provtype_' + p.id)} · ${t('chef_lieu')} ${t('provchef_' + p.id)}</span>
      ${t('prov_' + p.id, 'h3', 'class="h3"')}
      <span class="bloc__titre" data-t="incontournables">${esc(val('incontournables'))}</span>
      <ul class="province-info__liste">${p.voir.map((_, k) => `<li>${t(`provvoir_${p.id}_${k}`)}</li>`).join('')}</ul>
    </div>`;
    return `<section class="section decouvrir" id="decouvrir" aria-labelledby="decouvrir-titre">
    <div class="container">
      ${teteSection(t('nav_decouvrir'), `<span id="decouvrir-titre" data-t="decouvrir_titre">${esc(val('decouvrir_titre'))}</span>`, t('decouvrir_sous'), ['#decouvrir', 'toutes_destinations'])}
      <div class="decouvrir__grille">
        <div class="carte-souss" data-carte>
          ${carteSvg}
          <p class="note carte-souss__aide">${ico('pin')}${t('carte_aide')} · ${t('carte_note')}</p>
        </div>
        <div class="decouvrir__infos">${D.provinces.map(panneau).join('')}</div>
      </div>
      <div class="destinations">${D.destinations.map((d) => `<a class="destination" href="#destination-${d.id}" data-prov="${d.prov}"><div class="destination__media arc" data-arc="outrepasse">${img(d.img, ...dims(d.img), '', 'loading="lazy" decoding="async"')}</div>${t(d.id + '_nom', 'span', 'class="destination__nom"')}${t(d.id + '_titre', 'span', 'class="destination__titre"')}</a>`).join('')}</div>
    </div>
  </section>`;
  };

  G.agenda = () => `<section class="section agenda" id="agenda" aria-labelledby="agenda-titre">
    <div class="container">
      ${teteSection(null, `<span id="agenda-titre" data-t="agenda_titre">${esc(val('agenda_titre'))}</span>`, t('agenda_sous'), ['#agenda', 'tout_agenda'])}
      <div class="filtres" role="group" data-filtres="agenda" ${ta([['aria-label', 'agenda_titre']])}>${D.typesAgenda.map((ty, i) => `<button type="button" class="filtre" data-filtre="${ty.id}" aria-pressed="${i === 0}">${t('ta_' + ty.id)}</button>`).join('')}</div>
      <ol class="agenda__liste" data-liste="agenda">${D.agenda.map((e) => `<li class="evenement" data-type="${e.type}"><div class="date-chip"><span class="date-chip__jour" data-t="${e.id}_jour">${esc(val(e.id + '_jour'))}</span><b>${e.j}</b><span data-t="mois_${e.m}">${esc(val('mois_' + e.m))}</span></div><div class="evenement__corps"><span class="chip chip--${{ sport: 'sport', culture: 'culture', festivals: 'decouvrir', fetes: 'societe', marches: 'economie' }[e.type]}" data-t="ta_${e.type}">${esc(val('ta_' + e.type))}</span>${t(e.id + '_titre', 'a', `class="evenement__titre" href="#evenement-${e.id}"`)}<span class="meta">${e.fin ? t(e.id + '_fin') : ''}${e.hegire ? `<span class="evenement__hegire">${ico('croissant')}${t(e.id + '_hegire')}</span>` : ''}</span><span class="evenement__lieu">${ico('pin')}${t(e.id + '_lieu')}</span></div></li>`).join('')}</ol>
      <p class="note" data-vide="agenda" hidden>${t('agenda_vide')}</p>
    </div>
  </section>`;

  G.visages = () => {
    const P = D.portrait;
    return `<section class="section visages" id="visages" aria-labelledby="visages-titre">
    <div class="container visages__grille">
      <div class="visages__media"><div class="arc" data-arc="outrepasse">${img(P.img, 960, 720, '', 'loading="lazy" decoding="async"').replace('alt=""', ta([['alt', 'pt_alt']]))}</div></div>
      <div class="visages__texte">
        <span class="kicker" id="visages-titre" data-t="visages_titre">${esc(val('visages_titre'))}</span>
        ${t('pt_titre', 'h3', 'class="h1"')}
        ${t('pt_chapo', 'p', 'class="chapo"')}
        ${t('pt_citation', 'blockquote', 'class="citation"')}
        <div class="rangee"><a href="#portrait" class="btn btn--plein">${t('lire_portrait')}${ico('fleche', 'ico--sens')}</a><span class="meta">${t('pt_duree')}</span></div>
      </div>
    </div>
  </section>`;
  };

  G.sport = () => {
    const sp = D.sport;
    return `<section class="section sport" id="sport" aria-labelledby="sport-titre">
    <div class="container">
      ${teteSection(null, `<span id="sport-titre" data-t="sport_titre">${esc(val('sport_titre'))}</span>`, null, ['#sport', 'tout_voir'])}
      <div class="sport__grille">
        <div class="match"><span class="bloc__titre" data-t="prochain_match">${esc(val('prochain_match'))}</span>${t('spm_comp', 'span', 'class="note"')}
          <div class="match__equipes"><div class="match__equipe"><span class="ecusson" aria-hidden="true">HUSA</span>${t('spm_dom', 'b')}</div><span class="match__vs">vs</span><div class="match__equipe"><span class="ecusson ecusson--b" aria-hidden="true">RCA</span>${t('spm_ext', 'b')}</div></div>
          <div class="match__infos">${ico('calendrier')}${t('spm_quand')}</div><div class="match__infos">${ico('pin')}${t('spm_lieu')}</div>
          <a class="lien" href="#article-a17">${t('lire')}${ico('fleche', 'ico--sens')}</a>
        </div>
        <div class="resultats"><span class="bloc__titre" data-t="resultats">${esc(val('resultats'))}</span>
          <ul>${sp.resultats.map((r, i) => `<li>${t(`spr_${i}_comp`, 'span', 'class="note"')}<div class="resultat">${t(`spr_${i}_a`)}<b class="chiffres"><bdi>${r.s || '—'}</bdi></b>${t(`spr_${i}_b`)}</div></li>`).join('')}</ul>
        </div>
        <div class="spot"><div class="spot__media">${img('imsouane-planches', 960, 720, '', 'loading="lazy" decoding="async"')}</div><div class="spot__corps"><span class="bloc__titre" data-t="spot_jour">${esc(val('spot_jour'))}</span>${t('sps_nom', 'b', 'class="spot__nom"')}
          <div class="meteo__mer-grille"><div>${ico('vague')}${t('houle')}<b><bdi>${sp.spot.houle}</bdi></b></div><div>${ico('horloge')}${t('periode')}<b><bdi>${sp.spot.periode}</bdi></b></div><div>${ico('goutte')}${t('eau')}<b><bdi>${sp.spot.eau}</bdi></b></div></div>
          <p class="note">${t('vent')} : ${t('sps_vent')} · ${t('niveau')} : ${t('sps_niveau')}</p></div></div>
      </div>
    </div>
  </section>`;
  };

  G.images = () => {
    const I = D.images;
    return `<section class="section images" id="images" aria-labelledby="images-titre">
    <div class="container">
      ${teteSection(null, `<span id="images-titre" data-t="images_titre">${esc(val('images_titre'))}</span>`, null, ['#images', 'envoyer_photos'])}
      <div class="images__grille">
        <figure class="images__jour"><img src="${IMG(I.jour.img)}" width="960" height="720" ${ta([['alt', 'im_jour']])} loading="lazy" decoding="async"><figcaption><span class="kicker" style="--kc:var(--safran-clair)" data-t="photo_jour">${esc(val('photo_jour'))}</span>${t('im_jour', 'b')}<small>${esc(I.jour.credit)}</small></figcaption></figure>
        ${I.galerie.slice(0, 4).map((g, i) => `<figure class="images__vignette"><img src="${IMG(g.img)}" width="960" height="720" ${ta([['alt', 'im_' + i]])} loading="lazy" decoding="async"><figcaption data-t="im_${i}">${esc(val('im_' + i))}</figcaption></figure>`).join('')}
      </div>
    </div>
  </section>`;
  };

  G.lettre = () => `<section class="section section--serree" id="lettre" aria-labelledby="lettre-titre">
    <div class="container lettre-info">
      <div class="lettre">
        <div><span class="kicker" style="--kc:var(--safran-clair)" data-t="lettre_kicker">${esc(val('lettre_kicker'))}</span>${t('lettre_titre', 'h2', 'class="h2" id="lettre-titre"')}${t('lettre_texte', 'p')}</div>
        <div class="lettre__actions">
          <form class="champ" data-form-lettre><input type="email" id="lettre-email" required ${ta([['placeholder', 'email_ph'], ['aria-label', 'email_ph']])}><button type="submit" class="btn btn--plein btn--petit" data-t="abonner">${esc(val('abonner'))}</button></form>
          <p class="lettre__merci" data-lettre-merci hidden>${ico('coche')}${t('lettre_merci')}</p>
          <a href="#" class="lien-wa">${ico('whatsapp')}${t('whatsapp')}</a>
        </div>
      </div>
      <div class="info">
        <span class="info__ico">${ico('envoyer')}</span>
        ${t('info_titre', 'h2', 'class="h3"')}${t('info_texte', 'p', 'class="note"')}
        <a href="#envoyer" class="btn btn--contour btn--petit">${ico('photo')}${t('info_btn')}</a>
      </div>
    </div>
  </section>`;

  G.pied = () => `<div class="frise frise--pied"></div>
  <div class="pied__haut">
    <div class="container pied__grille">
      <div class="pied__marque">${logo()}<p data-t="signature">${esc(val('signature'))}</p>${reseaux()}${langues()}</div>
      <nav class="pied__col" ${ta([['aria-label', 'rubriques']])}><span class="pied__titre" data-t="rubriques">${esc(val('rubriques'))}</span>${D.rubriques.map((r) => `<a href="#${r.id === 'actu' ? 'fil' : r.id}" data-t="nav_${r.id}">${esc(val('nav_' + r.id))}</a>`).join('')}</nav>
      <nav class="pied__col" ${ta([['aria-label', 'services']])}><span class="pied__titre" data-t="services">${esc(val('services'))}</span><a href="#meteo" data-t="meteo_titre">${esc(val('meteo_titre'))}</a><a href="#meteo" data-t="prieres_titre">${esc(val('prieres_titre'))}</a><a href="#agenda" data-t="agenda">${esc(val('agenda'))}</a><a href="#meteo" data-t="pratique">${esc(val('pratique'))}</a><a href="#decouvrir" data-t="carte_region">${esc(val('carte_region'))}</a><a href="#lettre" data-t="newsletter">${esc(val('newsletter'))}</a></nav>
      <nav class="pied__col" aria-label="Azul"><span class="pied__titre">Azul</span><a href="#" data-t="a_propos">${esc(val('a_propos'))}</a><a href="#" data-t="equipe">${esc(val('equipe'))}</a><a href="#" data-t="annonceurs">${esc(val('annonceurs'))}</a><a href="#envoyer" data-t="info_btn">${esc(val('info_btn'))}</a><a href="#" data-t="contact">${esc(val('contact'))}</a></nav>
    </div>
  </div>
  <div class="pied__bas"><div class="container">
    <p>${t('legal_1')}</p><p>${t('legal_2')}</p>
    <p class="pied__liens"><a href="#" data-t="mentions">${esc(val('mentions'))}</a><a href="#" data-t="donnees_perso">${esc(val('donnees_perso'))}</a><button type="button" data-ouvrir-cookies data-t="gerer_cookies">${esc(val('gerer_cookies'))}</button></p>
  </div></div>`;

  G.overlays = () => {
    const em = D.emissions.find((e) => e.id === D.episode.emission);
    return `
  <div class="recherche" data-recherche role="dialog" aria-modal="true" ${ta([['aria-label', 'recherche_titre']])} hidden>
    <div class="recherche__boite container">
      <div class="recherche__tete">${ico('recherche')}<input type="search" id="recherche-champ" autocomplete="off" ${ta([['placeholder', 'recherche_ph'], ['aria-label', 'rechercher']])}><button type="button" class="btn-icone" data-fermer-recherche ${ta([['aria-label', 'fermer']])}>${ico('fermer')}</button></div>
      <div class="recherche__corps" data-recherche-resultats aria-live="polite"></div>
    </div>
  </div>
  <div class="menu-mobile" data-menu role="dialog" aria-modal="true" ${ta([['aria-label', 'menu']])} hidden>
    <div class="menu-mobile__tete">${logo()}<button type="button" class="btn-icone" data-fermer-menu ${ta([['aria-label', 'fermer']])}>${ico('fermer')}</button></div>
    <nav class="menu-mobile__nav">${D.rubriques.map((r) => `<a href="#${r.id === 'actu' ? 'fil' : r.id}" data-t="nav_${r.id}">${esc(val('nav_' + r.id))}</a>`).join('')}</nav>
    <div class="menu-mobile__services"><a href="#meteo">${ico('meteo')}${t('meteo_titre')}</a><a href="#meteo">${ico('croissant')}${t('prieres_titre')}</a><a href="#agenda">${ico('calendrier')}${t('agenda')}</a><a href="#lettre">${ico('envoyer')}${t('newsletter')}</a></div>
    <div class="menu-mobile__bas">${langues()}${boutonTheme()}${reseaux()}</div>
  </div>
  <nav class="onglets" ${ta([['aria-label', 'menu']])}>
    <a href="#haut" aria-current="page">${ico('maison')}${t('o_accueil')}</a><a href="#fil">${ico('journal')}${t('o_actu')}</a><a href="#videos">${ico('video')}${t('o_videos')}</a><a href="#podcasts">${ico('micro')}${t('o_podcasts')}</a><a href="#meteo">${ico('meteo')}${t('o_meteo')}</a>
  </nav>
  <div class="dock" data-dock hidden>
    <div class="lecteur dock__lecteur" data-lecteur data-duree="${D.episode.duree}" data-position="0">
      <div class="lecteur__pochette arc" data-arc="plein" data-panneau="principal" data-couleurs="${em.couleurs}" data-echelle="24"></div>
      <div style="min-width:0"><div class="lecteur__titre">${t(em.id + '_nom')} · ${t('ep_titre')}</div><div class="lecteur__onde" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" ${ta([['aria-label', 'progression']])}></div><div class="lecteur__temps"><span data-ecoule>0:00</span><span data-restant>−36:14</span></div></div>
      <div class="lecteur__actions"><button type="button" class="lecteur__btn" data-recul ${ta([['aria-label', 'recul']])}>−15</button><button type="button" class="lecteur__play" ${ta([['aria-label', 'lecture']])}>${ico('play', 'ico--plein ico-play')}${ico('pause', 'ico--plein ico-pause')}</button><button type="button" class="lecteur__btn" data-avance ${ta([['aria-label', 'avance']])}>+15</button><button type="button" class="lecteur__btn" data-vitesse ${ta([['aria-label', 'vitesse']])}>1×</button><button type="button" class="btn-icone dock__fermer" data-fermer-dock ${ta([['aria-label', 'fermer_lecteur']])}>${ico('fermer')}</button></div>
    </div>
  </div>
  <div class="cookies" data-cookies role="region" ${ta([['aria-label', 'cookies_titre']])} hidden>
    <div class="cookies__texte">${t('cookies_titre', 'b')}${t('cookies_texte', 'p')}</div>
    <div class="cookies__details" data-cookies-details hidden>
      <label><input type="checkbox" id="cookie-mesure" checked> ${t('cookies_mesure')}</label>
      <label><input type="checkbox" id="cookie-pub"> ${t('cookies_pub')}</label>
    </div>
    <div class="cookies__actions"><button type="button" class="btn btn--contour btn--petit" data-cookies-choix="refus" data-t="refuser">${esc(val('refuser'))}</button><button type="button" class="btn btn--contour btn--petit" data-cookies-choix="accord" data-t="accepter">${esc(val('accepter'))}</button><button type="button" class="lien" data-cookies-perso data-t="personnaliser">${esc(val('personnaliser'))}</button><button type="button" class="btn btn--plein btn--petit" data-cookies-choix="perso" data-t="enregistrer" hidden>${esc(val('enregistrer'))}</button></div>
  </div>
  <div class="toast" data-toast role="status" aria-live="polite" hidden></div>
  <div class="suggestion" data-suggestion role="status" hidden><button type="button" class="suggestion__btn" data-suggestion-langue></button><button type="button" class="btn-icone" data-suggestion-fermer ${ta([['aria-label', 'ignorer']])}>${ico('fermer')}</button></div>`;
  };

  /* ---------- Montage : remplit le conteneur qui précède le script appelant ---------- */
  function monter(nom) {
    const script = document.currentScript, cible = script && script.previousElementSibling;
    if (!cible || !G[nom]) return;
    // <div data-remplacer> est remplacé par les sections ; un conteneur (header, footer) est rempli
    if (cible.hasAttribute('data-remplacer')) cible.outerHTML = G[nom](); else cible.innerHTML = G[nom]();
  }

  window.Gabarits = { monter, G, A, val, esc, lang, t, ta, ico, chip, carte, absences, IMG, variante };
})();
