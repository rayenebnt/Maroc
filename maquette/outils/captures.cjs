// Captures HD de la maquette pour apercus/ : node outils/captures.cjs <page.html> <dossier> <fichier-de-plan.json>
// Le plan liste les captures : { "nom", "selecteur" ("haut" pour le début de page), "decalage", "largeur", "hauteur", "langue", "theme" }.
// Chromium sans carte graphique ; densité 2 pour des captures nettes ; JPEG qualité 82 via ImageMagick.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  const [, , page, dossier, planFichier] = process.argv;
  const plan = JSON.parse(fs.readFileSync(planFichier, 'utf8'));
  fs.mkdirSync(dossier, { recursive: true });
  const navigateur = await chromium.launch();
  for (const c of plan) {
    const ctx = await navigateur.newContext({ viewport: { width: c.largeur, height: c.hauteur }, deviceScaleFactor: 2, colorScheme: c.theme === 'dark' ? 'dark' : 'light' });
    const p = await ctx.newPage();
    await p.addInitScript(([l, t]) => { try { localStorage.setItem('azul-langue', l); localStorage.setItem('azul-theme', t); localStorage.setItem('azul-cookies', 'refus'); } catch (e) { /* rien */ } }, [c.langue, c.theme]);
    await p.goto('file://' + path.resolve(page), { waitUntil: 'load' });
    await p.waitForTimeout(600);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(35); }
    await p.evaluate(([s, d]) => { const el = s === 'haut' ? null : document.querySelector(s); window.scrollTo(0, el ? el.getBoundingClientRect().top + scrollY + d : 0); }, [c.selecteur, c.decalage || 0]);
    await p.waitForTimeout(2600);
    const png = path.join(dossier, c.nom + '.png');
    await p.screenshot({ path: png });
    execFileSync('convert', [png, '-strip', '-quality', '82', png.replace(/\.png$/, '.jpg')]);
    fs.unlinkSync(png);
    console.log(c.nom + '.jpg');
    await ctx.close();
  }
  await navigateur.close();
})();
