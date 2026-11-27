/* Azul — comportements du site : en-tête, méga-menus, recherche, menu mobile, lecteur persistant, cookies,
 * filtres, météo, rails, carte, chiffres clés, suggestion de langue. Aucune dépendance. */
(function () {
  'use strict';
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const D = window.DONNEES, G = window.Gabarits, Z = () => window.Azul;
  const lang = () => (doc.getAttribute('lang') || 'fr').slice(0, 2);
  const val = (c) => G.val(c);
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
  const LOC = { fr: 'fr-MA', ar: 'ar-MA', en: 'en-GB' };

  /* ---------- Message bref (toast) ---------- */
  let minuterieToast;
  function toast(cle) {
    const el = $('[data-toast]');
    if (!el) return;
    el.setAttribute('data-t', cle);
    el.textContent = val(cle);
    el.hidden = false;
    clearTimeout(minuterieToast);
    minuterieToast = setTimeout(() => { el.hidden = true; }, 3200);
  }

  /* ---------- En-tête : la barre utilitaire défile, la barre principale reste ; masquée en descendant ---------- */
  function initEntete() {
    const e = $('[data-entete]');
    if (!e) return;
    let dernier = scrollY, attente = false;
    const maj = () => {
      const y = scrollY;
      e.classList.toggle('est-vitree', y > 40);
      if (!document.querySelector('.mega:not([hidden])')) e.classList.toggle('est-cachee', y > 320 && y > dernier + 2);
      if (y < dernier - 2) e.classList.remove('est-cachee');
      dernier = y;
      attente = false;
    };
    addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
    maj();
  }

  /* ---------- Méga-menus (ordinateur) ---------- */
  function initMega() {
    const panneau = $('[data-mega-panneau]'), liens = $$('[data-mega]');
    if (!panneau || !liens.length) return;
    let fermeture, actif = null;
    const grand = () => matchMedia('(min-width: 1181px)').matches;
    const remplir = (id) => {
      const r = D.rubriques.find((x) => x.id === id);
      panneau.innerHTML = `<div class="container mega__grille">
        <div class="mega__col"><span class="bloc__titre" data-t="nav_${id}">${G.esc(val('nav_' + id))}</span><ul class="mega__liens">${r.sous.map((_, i) => `<li><a href="#${id === 'actu' ? 'fil' : id}">${G.t(`rubsous_${id}_${i}`)}</a></li>`).join('')}</ul>
          <a class="lien" href="#${id === 'actu' ? 'fil' : id}">${G.t('tout_voir')}${G.ico('fleche', 'ico--sens')}</a></div>
        <div class="mega__unes">${r.une.map((aid) => G.carte.compacte(G.A[aid])).join('')}</div>
      </div>`;
      if (Z()) Z().typoFr(panneau);
    };
    const ouvrir = (lien) => {
      if (!grand()) return;
      clearTimeout(fermeture);
      if (actif !== lien.dataset.mega) { remplir(lien.dataset.mega); actif = lien.dataset.mega; }
      liens.forEach((l) => l.setAttribute('aria-expanded', String(l === lien)));
      panneau.hidden = false;
    };
    const fermer = (delai = 140) => {
      clearTimeout(fermeture);
      fermeture = setTimeout(() => { panneau.hidden = true; actif = null; liens.forEach((l) => l.setAttribute('aria-expanded', 'false')); }, delai);
    };
    liens.forEach((l) => {
      l.addEventListener('mouseenter', () => ouvrir(l));
      l.addEventListener('focus', () => ouvrir(l));
      l.addEventListener('mouseleave', () => fermer());
    });
    panneau.addEventListener('mouseenter', () => clearTimeout(fermeture));
    panneau.addEventListener('mouseleave', () => fermer());
    panneau.addEventListener('focusout', (e) => { if (!panneau.contains(e.relatedTarget) && !e.relatedTarget?.matches?.('[data-mega]')) fermer(0); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panneau.hidden) { fermer(0); $(`[data-mega="${actif}"]`)?.focus(); } });
    document.addEventListener('azul:langue', () => { if (!panneau.hidden && actif) remplir(actif); });
  }

  /* ---------- Fenêtres (recherche, menu) : ouverture, fermeture, Échap, retour du focus ---------- */
  function fenetre(el, ouvrirSel, fermerSel, onOuvrir) {
    if (!el) return {};
    let retour = null;
    const ouvrir = (declencheur) => {
      retour = declencheur || document.activeElement;
      el.hidden = false;
      doc.classList.add('fenetre-ouverte');
      onOuvrir && onOuvrir();
    };
    const fermer = () => {
      el.hidden = true;
      if (!$$('[data-recherche]:not([hidden]),[data-menu]:not([hidden])').length) doc.classList.remove('fenetre-ouverte');
      retour?.focus?.();
    };
    $$(ouvrirSel).forEach((b) => b.addEventListener('click', () => ouvrir(b)));
    $$(fermerSel, el).forEach((b) => b.addEventListener('click', fermer));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') fermer();
      if (e.key === 'Tab') { // focus maintenu dans la fenêtre
        const f = $$('a[href],button:not([hidden]),input', el).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    el.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) fermer(); });
    return { ouvrir, fermer };
  }

  /* ---------- Recherche instantanée (titres dans la langue affichée, saisie en arabe possible) ---------- */
  const normaliser = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[ً-ٰٟـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[«»“”'’"]/g, ' ');
  function index() {
    const l = lang(), x = (o) => (o && (o[l] ?? o.fr)) || '';
    return [
      ...D.articles.map((a) => ({ type: 't_article', titre: x(a.titre), cle: a.id + '_titre', rub: a.rub, lien: `#article-${a.id}`, img: a.img })),
      ...[D.videos.semaine, ...D.videos.rail, ...D.videos.shorts].map((v) => ({ type: 't_video', titre: x(v.titre), cle: v.id + '_titre', rub: 'videos', lien: `#video-${v.id}`, img: v.img })),
      ...D.emissions.map((e) => ({ type: 't_podcast', titre: x(e.nom), cle: e.id + '_nom', rub: 'podcasts', lien: `#podcast-${e.id}` })),
      ...D.agenda.map((e) => ({ type: 't_agenda', titre: x(e.titre), cle: e.id + '_titre', rub: 'culture', lien: `#evenement-${e.id}` })),
      ...D.destinations.map((d) => ({ type: 't_destination', titre: `${x(d.nom)} · ${x(d.titre)}`, rub: 'decouvrir', lien: `#destination-${d.id}`, img: d.img })),
    ];
  }
  function initRecherche() {
    const el = $('[data-recherche]'), champ = $('#recherche-champ'), zone = $('[data-recherche-resultats]');
    if (!el) return;
    const afficher = () => {
      const q = normaliser(champ.value.trim());
      if (!q) {
        zone.innerHTML = `<span class="bloc__titre" data-t="recherche_frequentes">${G.esc(val('recherche_frequentes'))}</span><div class="rangee">${['sug1', 'sug2', 'sug3', 'sug4'].map((k) => `<button type="button" class="filtre" data-suggestion-recherche="${k}">${G.esc(val(k))}</button>`).join('')}</div>`;
        return;
      }
      const res = index().filter((r) => normaliser(r.titre).includes(q)).slice(0, 12);
      zone.innerHTML = res.length
        ? `<p class="note"><bdi>${res.length}</bdi> ${G.esc(val('resultats_n'))}</p><ul class="recherche__liste">${res.map((r) => `<li><a href="${r.lien}">${r.img ? `<img src="${G.IMG(G.variante(r.img))}" alt="" width="64" height="64" loading="lazy">` : `<span class="recherche__puce">${G.ico({ t_podcast: 'micro', t_agenda: 'calendrier', t_video: 'video' }[r.type] || 'journal')}</span>`}<span><span class="note">${G.esc(val(r.type))}</span><b>${G.esc(r.titre)}</b></span></a></li>`).join('')}</ul>`
        : `<p class="recherche__vide">${G.esc(val('recherche_vide'))}</p>`;
    };
    const f = fenetre(el, '[data-ouvrir-recherche]', '[data-fermer-recherche]', () => { champ.value = ''; afficher(); setTimeout(() => champ.focus(), 30); });
    champ.addEventListener('input', afficher);
    zone.addEventListener('click', (e) => { const b = e.target.closest('[data-suggestion-recherche]'); if (b) { champ.value = val(b.dataset.suggestionRecherche); afficher(); champ.focus(); } });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.target.closest('input,textarea,[contenteditable]') && el.hidden) { e.preventDefault(); f.ouvrir($('[data-ouvrir-recherche]')); }
    });
    document.addEventListener('azul:langue', () => { if (!el.hidden) afficher(); });
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const el = $('[data-menu]');
    const f = fenetre(el, '[data-ouvrir-menu]', '[data-fermer-menu]', () => setTimeout(() => $('[data-fermer-menu]', el)?.focus(), 30));
    $$('[data-ouvrir-menu]').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', 'true')));
    return f;
  }

  /* ---------- Lecteur persistant (dock) ---------- */
  function initDock() {
    const dock = $('[data-dock]'), lecteur = dock && $('[data-lecteur]', dock);
    if (!dock || !lecteur) return;
    const titre = $('.lecteur__titre', dock), modele = titre.innerHTML;
    const ouvrir = (contenu, duree) => {
      titre.innerHTML = contenu;
      dock.hidden = false;
      doc.classList.add('dock-ouvert');
      lecteur._charger?.(duree, 0);
      lecteur._jouer?.();
      if (Z()) Z().initArcs(dock);
    };
    $$('[data-jouer-episode]').forEach((b) => b.addEventListener('click', () => ouvrir(modele, D.episode.duree)));
    $$('[data-ecouter-article]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.ecouterArticle;
      ouvrir(`${G.t('article_audio')} · ${G.t(id + '_titre')}`, id === 'a2' ? 482 : 365);
    }));
    $('[data-fermer-dock]', dock)?.addEventListener('click', () => { lecteur._stop?.(); dock.hidden = true; doc.classList.remove('dock-ouvert'); });
  }

  /* ---------- Cookies : refuser aussi simple qu'accepter ---------- */
  function initCookies() {
    const el = $('[data-cookies]');
    if (!el) return;
    const memo = Z().memo;
    if (!memo.get('azul-cookies')) el.hidden = false;
    const fermer = (choix) => { memo.set('azul-cookies', choix); el.hidden = true; };
    $$('[data-cookies-choix]', el).forEach((b) => b.addEventListener('click', () => fermer(b.dataset.cookiesChoix)));
    $('[data-cookies-perso]', el)?.addEventListener('click', (e) => {
      $('[data-cookies-details]', el).hidden = false;
      $('[data-cookies-choix="perso"]', el).hidden = false;
      e.currentTarget.hidden = true;
    });
    $$('[data-ouvrir-cookies]').forEach((b) => b.addEventListener('click', () => { el.hidden = false; $('button', el)?.focus(); }));
  }

  /* ---------- Filtres (fil par province, agenda par type) ---------- */
  function initFiltres() {
    $$('[data-filtres]').forEach((groupe) => {
      const nom = groupe.dataset.filtres, liste = $(`[data-liste="${nom}"]`), vide = $(`[data-vide="${nom}"]`);
      const attr = nom === 'fil' ? 'prov' : 'type';
      groupe.addEventListener('click', (e) => {
        const b = e.target.closest('[data-filtre]');
        if (!b) return;
        $$('[data-filtre]', groupe).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        let n = 0;
        $$(':scope > li', liste).forEach((li) => { const ok = b.dataset.filtre === 'tout' || li.dataset[attr] === b.dataset.filtre; li.hidden = !ok; n += ok; });
        if (vide) vide.hidden = n > 0;
      });
    });
  }

  /* ---------- Météo : onglets par jour ---------- */
  function initMeteo() {
    const w = $('[data-meteo]');
    if (!w) return;
    const onglets = $$('[role="tab"]', w);
    const choisir = (i, focus) => {
      onglets.forEach((o, k) => { o.setAttribute('aria-selected', String(k === i)); o.tabIndex = k === i ? 0 : -1; });
      $$('[data-panneau-jour]', w).forEach((p) => { p.hidden = +p.dataset.panneauJour !== i; });
      if (focus) onglets[i].focus();
    };
    onglets.forEach((o, i) => o.addEventListener('click', () => choisir(i)));
    w.addEventListener('keydown', (e) => {
      const i = onglets.indexOf(document.activeElement);
      if (i < 0 || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const rtl = getComputedStyle(w).direction === 'rtl', sens = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
      e.preventDefault();
      choisir((i + sens + onglets.length) % onglets.length, true);
    });
    choisir(0);
  }

  /* ---------- Rails horizontaux : flèches, glisser à la souris, sens de lecture ---------- */
  function initRails() {
    $$('[data-rail]').forEach((rail) => {
      const piste = $('.rail__piste', rail), prec = $('[data-rail-prec]', rail), suiv = $('[data-rail-suiv]', rail);
      const rtl = () => getComputedStyle(piste).direction === 'rtl';
      const pas = () => Math.max(200, piste.clientWidth * 0.8);
      const maj = () => {
        const max = piste.scrollWidth - piste.clientWidth, x = Math.abs(piste.scrollLeft);
        if (prec) prec.disabled = x <= 2;
        if (suiv) suiv.disabled = x >= max - 2;
      };
      const aller = (s) => piste.scrollBy({ left: s * pas() * (rtl() ? -1 : 1), behavior: reduit.matches ? 'auto' : 'smooth' });
      prec?.addEventListener('click', () => aller(-1));
      suiv?.addEventListener('click', () => aller(1));
      piste.addEventListener('scroll', maj, { passive: true });
      let glisse = null;
      piste.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; glisse = { x: e.clientX, s: piste.scrollLeft, bouge: false }; });
      addEventListener('pointermove', (e) => { if (!glisse) return; const dx = e.clientX - glisse.x; if (Math.abs(dx) > 4) glisse.bouge = true; piste.scrollLeft = glisse.s - dx; });
      addEventListener('pointerup', () => { if (glisse?.bouge) piste.addEventListener('click', (ev) => ev.preventDefault(), { capture: true, once: true }); glisse = null; });
      maj();
      addEventListener('resize', maj);
    });
  }

  /* ---------- Carte du Souss-Massa ---------- */
  function initCarte() {
    const carte = $('[data-carte]');
    if (!carte) return;
    const choisir = (id) => {
      $$('.province', carte).forEach((p) => { const on = p.dataset.province === id; p.classList.toggle('is-choisie', on); p.setAttribute('aria-pressed', String(on)); });
      $$('[data-info-province]').forEach((p) => { p.hidden = p.dataset.infoProvince !== id; });
      $$('.destination').forEach((d) => d.classList.toggle('is-province', d.dataset.prov === id));
    };
    $$('.province', carte).forEach((p) => {
      p.addEventListener('mouseenter', () => choisir(p.dataset.province));
      p.addEventListener('focus', () => choisir(p.dataset.province));
      p.addEventListener('click', () => choisir(p.dataset.province));
      p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(p.dataset.province); } });
    });
    choisir('agadir');
  }

  /* ---------- Chiffres clés : formatés selon la langue, comptés à l'entrée dans l'écran ---------- */
  function initChiffres() {
    const els = $$('[data-compte]');
    if (!els.length) return;
    const format = (el, v) => {
      const d = +el.dataset.decimales || 0;
      return new Intl.NumberFormat(LOC[lang()], { minimumFractionDigits: d, maximumFractionDigits: d }).format(v) + el.dataset.suffixe;
    };
    const afficher = (el, v) => { el.textContent = format(el, v); };
    els.forEach((el) => afficher(el, +el.dataset.compte));
    document.addEventListener('azul:langue', () => els.forEach((el) => afficher(el, +el.dataset.compte)));
    if (reduit.matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, fin = +el.dataset.compte, t0 = performance.now(), duree = 1400;
      const pas = (t) => { const p = Math.min(1, (t - t0) / duree), v = fin * (1 - (1 - p) ** 3); afficher(el, el.dataset.decimales > 0 ? v : Math.round(v)); if (p < 1) requestAnimationFrame(pas); };
      requestAnimationFrame(pas);
    }), { threshold: 0.6 });
    els.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) io.observe(el); });
  }

  /* ---------- Prochaine prière dans la barre utilitaire ---------- */
  function initProchainePriere() {
    const el = $('[data-prochaine-priere]');
    if (!el) return;
    const maj = () => {
      const p = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Casablanca' }).formatToParts(new Date());
      const now = +p.find((x) => x.type === 'hour').value * 60 + +p.find((x) => x.type === 'minute').value;
      const [cle, h] = D.prieres.find(([, hh]) => { const [a, b] = hh.split(':').map(Number); return a * 60 + b > now; }) || D.prieres[0];
      const nom = $('[data-pp-nom]', el);
      nom.setAttribute('data-t', cle);
      nom.textContent = val(cle);
      $('[data-pp-heure]', el).textContent = h;
    };
    maj();
    setInterval(() => { if (!document.hidden) maj(); }, 60000);
  }

  /* ---------- Newsletter (démonstration : rien n'est envoyé) ---------- */
  function initLettre() {
    $$('[data-form-lettre]').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      f.hidden = true;
      $('[data-lettre-merci]').hidden = false;
    }));
  }

  /* ---------- Liens vers les pages de l'étape 3 ---------- */
  function initLiensFuturs() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const h = a.getAttribute('href');
      if (/^#(article|video|podcast|destination|evenement|portrait|envoyer)/.test(h) || h === '#') { e.preventDefault(); toast('bientot'); }
    });
  }

  /* ---------- Suggestion de langue (navigateur en arabe ou en anglais) ---------- */
  function initSuggestion() {
    const el = $('[data-suggestion]'), memo = Z().memo;
    if (!el || memo.get('azul-langue') || memo.get('azul-suggestion')) return;
    const nav = (navigator.languages || [navigator.language || ''])[0].slice(0, 2);
    if (!['ar', 'en'].includes(nav) || nav === lang()) return;
    const b = $('[data-suggestion-langue]', el);
    b.textContent = val(nav === 'ar' ? 'suggere_ar' : 'suggere_en');
    b.lang = nav;
    b.addEventListener('click', () => { Z().appliquerLangue(nav); el.hidden = true; });
    $('[data-suggestion-fermer]', el).addEventListener('click', () => { memo.set('azul-suggestion', 'non'); el.hidden = true; });
    setTimeout(() => { el.hidden = false; }, 1200);
  }

  function init() {
    initEntete();
    initMega();
    initRecherche();
    initMenu();
    initDock();
    initCookies();
    initFiltres();
    initMeteo();
    initRails();
    initCarte();
    initChiffres();
    initProchainePriere();
    initLettre();
    initLiensFuturs();
    initSuggestion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
