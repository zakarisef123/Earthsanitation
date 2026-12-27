// node source/build.mjs            -> propositions/<design>/*.html (sites multi-pages)
// node source/build.mjs --apercu D -> D/<design>/index.html (apercu en un fichier, navigation par #page)
import { readFileSync as lire, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, SERVICES, S, ENGAGEMENTS, DEROULE, SYMPTOMES, VILLES, APROPOS, LEGAL } from './contenu.mjs';
import { DESIGNS } from './designs.mjs';
const ici = dirname(fileURLToPath(import.meta.url)), racine = join(ici, '..');
const ap = process.argv.indexOf('--apercu'), apercu = ap > 0, sortie = apercu ? process.argv[ap + 1] : join(racine, 'propositions');

const u = (p) => (apercu ? '#' + p : p === 'accueil' ? 'index.html' : p + '.html');
const WA = lire(join(ici, 'whatsapp.svg'), 'utf8').match(/ d="([^"]+)"/)[1];
const ico = {
  tel: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"/></svg>',
  wa: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${WA}"/></svg>`,
  fl: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 5.3 12 6.6l4.3 4.5H4v1.8h12.3L12 17.4l1.2 1.3 6.6-6.7z"/></svg>',
};
const TAILLE = { camion: [1500, 1992], debouchage: [1500, 1992], cuve: [1500, 1992], epandage: [1500, 1992], terrassement: [1500, 1992], inspection: [1500, 1129], hydrocureur: [1500, 1705], conduite: [1500, 1992], nuit: [1500, 1992] };
const img = (n, alt, { sizes = '(max-width:800px) 100vw, 50vw', pos = '50% 50%', tot = false } = {}) => { const [w, h] = TAILLE[n] || [1500, 1000]; return `<img src="assets/${n}-1500.webp" srcset="assets/${n}-800.webp 800w, assets/${n}-1500.webp 1500w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" style="object-position:${pos}"${tot ? '' : ' loading="lazy"'}>`; };
const video = (n, titre, boucle = true) => `<div class="v"><video src="assets/${n}.mp4" poster="assets/${n}.jpg" autoplay muted loop playsinline preload="${boucle ? 'auto' : 'metadata'}" aria-label="${titre}"></video><button class="pause" type="button" aria-label="Mettre la vidéo en pause"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button></div>`;
const appel = (c = '', t = E.tel) => `<a class="btn ${c}" href="${E.telHref}">${ico.tel}${t}</a>`;
const wapp = (c = '', t = 'Envoyer des photos') => `<a class="btn ${c}" href="${E.wa}" target="_blank" rel="noopener">${ico.wa}${t}</a>`;
const lien = (p, t, c = '') => `<a class="btn ${c}" href="${u(p)}">${t}</a>`;
// films explicatifs de 20 s : 4 etapes de 5 s
const films = {
  debouchage: ['intervention', 'Animation : un évier bouché, la caméra repère le bouchon, l’eau haute pression le détruit, l’eau s’écoule à nouveau', DEROULE],
  vidange: ['fosse', 'Animation : la fosse septique est ouverte, les boues sont pompées, la cuve est nettoyée puis remise en eau', S.vidange.etapes],
};
films.curage = films.debouchage;
const film = (d, slug = 'debouchage') => { const [n, titre, etapes] = films[slug]; return `<div class="film">${video(`${n}-${d}`, titre, false)}<ol>${etapes.map(([t, p]) => `<li><button class="e" type="button"><i></i><b>${t}</b><span>${p}</span></button></li>`).join('')}</ol></div>`; };
const terrain = video('terrain', 'Interventions Earth Sanitation : camion, hydrocureuse, débouchage d’un siphon et de toilettes', false);
const faq = (l) => l.map(([q, r]) => `<details class="q"><summary>${q}</summary><p>${r}</p></details>`).join('');
const formulaire = `<form id="demande" data-wa="${E.wa}" data-mail="${E.mail}" action="#">
<label>Nom<input id="f-nom" name="nom" autocomplete="name" required></label><label>Téléphone<input id="f-tel" name="tel" type="tel" autocomplete="tel" required></label>
<label>Ville<input id="f-ville" name="ville" autocomplete="address-level2"></label><label>Votre besoin<select id="f-service" name="service">${SERVICES.map((s) => `<option>${s.nom}</option>`).join('')}<option>Autre demande</option></select></label>
<label class="l">Que se passe-t-il ?<textarea id="f-message" name="message" required></textarea></label>
<div class="l btns"><a class="btn b1" id="wa" href="${E.wa}" target="_blank" rel="noopener">${ico.wa}Envoyer par WhatsApp</a><a class="btn b2" id="mel" href="mailto:${E.mail}">Envoyer par e-mail</a></div>
<p class="l">Votre message s’ouvre prêt à partir. Vous pouvez y joindre des photos. <a href="${u('mentions-legales')}">Vos données</a> servent uniquement à vous répondre.</p></form>`;
const villes = (n = 99) => VILLES.map(([d, c, v]) => `<div><h3>${d} <small>${c}</small></h3><ul class="villes">${v.slice(0, n).map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
const k = { E, SERVICES, S, ENGAGEMENTS, DEROULE, SYMPTOMES, VILLES, APROPOS, u, ico, img, video, appel, wapp, lien, films, film, terrain, faq, formulaire, villes };

const nav = `<a href="${u('a-propos')}">L’entreprise</a><a href="${u('nos-agences')}">Nos agences</a><a href="${u('contact')}">Contact</a>`;
const navS = SERVICES.map((s) => `<a href="${u(s.slug)}">${s.nom}</a>`).join('');
const tete = `<a class="saut" href="#contenu">Aller au contenu</a><header class="tete"><div class="w"><a class="marque" href="${u('accueil')}"><img src="assets/logo.webp" alt="" width="194" height="186">${E.nom}</a><nav class="nav" aria-label="Navigation principale"><details><summary>Services</summary><div>${navS}</div></details>${nav}</nav>${appel('tel b1')}<details class="mob"><summary aria-label="Ouvrir le menu"><span></span></summary><div>${navS}${nav}</div></details></div></header>`;
const pied = `<footer class="pied"><div class="w"><div class="pg"><div><p class="pn">${E.nom}</p><p>Débouchage et assainissement dans l’Hérault, le Gard et l’Aude.</p><p><a href="${E.telHref}">${E.tel}</a><br><a href="mailto:${E.mail}">${E.mail}</a></p></div><nav aria-label="Services"><h3>Services</h3>${navS}</nav><nav aria-label="Entreprise"><h3>Entreprise</h3>${nav}<a href="${u('mentions-legales')}">Mentions légales</a></nav><nav aria-label="Réseaux sociaux"><h3>Suivre</h3><a href="${E.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a></nav></div></div></footer><div class="barre"><a class="b1" href="${E.telHref}">${ico.tel}Appeler</a><a class="b2" href="${E.wa}" target="_blank" rel="noopener">${ico.wa}WhatsApp</a></div>`;

// espaces insecables avant la ponctuation double
const fr = (h) => h.replace(/>[^<]+/g, (t) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'));

const PAGES = [
  ['accueil', 'Débouchage de canalisations à Montpellier et Nîmes', 'Canalisation bouchée ? Intervention en 45 minutes en moyenne, 24h/24 et 7j/7, dans l’Hérault, le Gard et l’Aude. Devis gratuit.', (d) => d.accueil(k)],
  ...SERVICES.map((s) => [s.slug, s.titre, s.court, (d) => d.service(k, s)]),
  ['a-propos', 'L’entreprise', 'Jamal Azzat travaille dans les réseaux depuis 2006. Découvrez son parcours et son matériel.', (d) => d.apropos(k)],
  ['nos-agences', 'Nos agences à Montpellier et Nîmes', 'Deux agences et une zone d’intervention de 100 km : Hérault, Gard et Aude.', (d) => d.agences(k)],
  ['contact', 'Contact et devis gratuit', 'Appelez à toute heure ou décrivez votre problème par WhatsApp ou e-mail.', (d) => d.contact(k)],
  ['mentions-legales', 'Mentions légales', 'Mentions légales et données personnelles.', (d) => d.simple(k, 'Mentions légales', `<dl class="legal">${LEGAL.map(([t, p]) => `<div><dt>${t}</dt><dd>${p}</dd></div>`).join('')}</dl>`)],
];

const base = lire(join(ici, 'base.css'), 'utf8'), js = lire(join(ici, 'commun.js'), 'utf8');
for (const d of DESIGNS) {
  const dir = join(sortie, d.dossier), as = join(dir, 'assets'); rmSync(dir, { recursive: true, force: true }); mkdirSync(as, { recursive: true });
  const css = `@font-face{font-family:"${d.police}";src:url(${apercu ? 'assets/' : ''}${d.fichier}) format("woff2");font-weight:100 900;${d.fichier.includes('wdth') ? 'font-stretch:62% 125%;' : ''}font-display:swap}\n` + base + d.css;
  copyFileSync(join(ici, 'fonts', d.fichier), join(as, d.fichier));
  copyFileSync(join(ici, 'photos/logo.webp'), join(as, 'logo.webp'));
  const tetier = (t, desc, extra) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${t.replace(/ ([:;?!])/g, '\u00a0$1')}</title><meta name="description" content="${desc}"><meta name="viewport" content="width=device-width,initial-scale=1">${extra}</head>`;
  let tout = '';
  if (apercu) {
    tout = tetier(`Earth Sanitation design ${d.lettre.toUpperCase()}`, d.nom, `<meta name="claude:search" content="Maquette de site vitrine multi-pages pour Earth Sanitation, entreprise de débouchage et d'assainissement à Montpellier et Nîmes. Design ${d.lettre.toUpperCase()}, ${d.nom}. Vidéo en en-tête, film explicatif de l'intervention, pages services, agences et contact."><style>${css}</style>`) + `<body data-p="accueil">${tete}<main id="contenu">${PAGES.map(([p, , , f], i) => `<div data-page="${p}"${i ? ' hidden' : ''}>${fr(f(d))}</div>`).join('')}</main>${pied}<script>${js}</script></body></html>`;
    writeFileSync(join(dir, 'index.html'), tout);
  } else {
    writeFileSync(join(as, 'site.css'), css); writeFileSync(join(as, 'site.js'), js);
    for (const [p, t, desc, f] of PAGES) {
      const h = tetier(p === 'accueil' ? `${t} | Earth Sanitation` : `${t} | Earth Sanitation`, desc, `<link rel="icon" href="assets/logo.webp"><link rel="stylesheet" href="assets/site.css">`) + `<body data-p="${p}">${tete.replaceAll(`href="${u(p)}"`, `href="${u(p)}" aria-current="page"`)}<main id="contenu"><div data-page="${p}">${fr(f(d))}</div></main>${pied}<script src="assets/site.js"></script></body></html>`;
      writeFileSync(join(dir, u(p)), h); tout += h;
    }
  }
  for (const f of new Set([...tout.matchAll(/assets\/([a-z]+-(?:800|1500)\.webp)/g)].map((m) => m[1]))) copyFileSync(join(ici, 'photos', f), join(as, f));
  for (const f of new Set([...tout.matchAll(/assets\/([a-z]+(?:-[abc])?)\.mp4/g)].map((m) => m[1]))) for (const x of ['mp4', 'jpg']) copyFileSync(join(ici, 'videos', `${f}.${x}`), join(as, `${f}.${x}`));
  console.log(d.dossier, PAGES.length, 'pages');
}
