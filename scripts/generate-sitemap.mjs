#!/usr/bin/env node
/**
 * Génère public/sitemap.xml avec un lastmod réel par page,
 * pris sur la date du dernier commit touchant la source de la page.
 * Évite les dates écrites en dur qui périment silencieusement.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ORIGIN = 'https://focus-emlyon.com';

// Chaque route, les fichiers dont dépend son contenu, et une date de repli
// (dernier commit connu dans CE dépôt) utilisée quand `git log` échoue au
// moment du build, ce qui arrive dans l'environnement de déploiement de
// Mathieu (pas d'historique git complet) : sans ce repli, le script retombe
// sur la date du jour, donc un lastmod identique sur les 10 pages à chaque
// build, qui change à chaque nouveau build sans que rien n'ait changé.
const ROUTES = [
  { path: '/',                          changefreq: 'weekly',  priority: '1.0', sources: ['src/pages/Index.tsx', 'src/components'], fallback: '2026-10-04' },
  { path: '/prestations',               changefreq: 'monthly', priority: '0.9', sources: ['src/pages/Prestations.tsx'], fallback: '2026-10-04' },
  { path: '/videaste-evenementiel-lyon', changefreq: 'monthly', priority: '0.9', sources: ['src/pages/VideasteEvenementielLyon.tsx', 'src/components/PagePilier.tsx'], fallback: '2026-10-04' },
  { path: '/aftermovie-lyon', changefreq: 'monthly', priority: '0.9', sources: ['src/pages/AftermovieLyon.tsx', 'src/components/PagePilier.tsx'], fallback: '2026-10-04' },
  { path: '/videaste-soiree-privee-lyon', changefreq: 'monthly', priority: '0.9', sources: ['src/pages/VideasteSoireePriveeLyon.tsx', 'src/components/PagePilier.tsx'], fallback: '2026-10-04' },
  { path: '/aftermovie-soiree-club-lyon', changefreq: 'monthly', priority: '0.8', sources: ['src/pages/AftermovieSoireeClubLyon.tsx', 'src/components/PagePilier.tsx'], fallback: '2026-10-04' },
  { path: '/portfolio',                 changefreq: 'weekly',  priority: '0.8', sources: ['src/pages/Portfolio.tsx'], fallback: '2026-10-04' },
  { path: '/contact',                   changefreq: 'monthly', priority: '0.8', sources: ['src/pages/Contact.tsx', 'src/components/Contact.tsx'], fallback: '2026-09-21' },
  { path: '/articles',                  changefreq: 'weekly',  priority: '0.7', sources: ['src/pages/Articles.tsx', 'src/content/articles'], fallback: '2026-10-04' },
  { path: '/mentions-legales',          changefreq: 'yearly',  priority: '0.3', sources: ['src/pages/MentionsLegales.tsx'], fallback: '2026-10-04' },
  { path: '/politique-confidentialite', changefreq: 'yearly',  priority: '0.3', sources: ['src/pages/PolitiqueConfidentialite.tsx'], fallback: '2026-10-04' },
];

const lastModified = (sources, fallback) => {
  const dates = sources
    .map((src) => {
      try {
        return execFileSync('git', ['log', '-1', '--format=%cs', '--', src], {
          encoding: 'utf8',
        }).trim();
      } catch {
        return '';
      }
    })
    .filter(Boolean);
  return dates.sort().at(-1) || fallback;
};

// Articles markdown publies (les brouillons restent hors du sitemap).
const DOSSIER_ARTICLES = 'src/content/articles';
const articles = (() => {
  let fichiers = [];
  try {
    fichiers = readdirSync(DOSSIER_ARTICLES).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  return fichiers
    .map((fichier) => {
      const raw = readFileSync(join(DOSSIER_ARTICLES, fichier), 'utf8');
      const bloc = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const champ = (cle) =>
        bloc.match(new RegExp(`^${cle}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '') ?? '';
      if (champ('brouillon') === 'true') return null;
      return {
        path: `/articles/${fichier.replace(/\.md$/, '')}`,
        changefreq: 'monthly',
        priority: '0.7',
        lastmod: champ('date') || lastModified([join(DOSSIER_ARTICLES, fichier)], new Date().toISOString().slice(0, 10)),
      };
    })
    .filter(Boolean);
})();

// Une page /articles vide est en noindex : elle ne doit pas figurer au sitemap.
const routes = articles.length ? ROUTES : ROUTES.filter((r) => r.path !== '/articles');

const body = [...routes, ...articles].map(({ path, changefreq, priority, sources, lastmod, fallback }) => `  <url>
    <loc>${ORIGIN}${path}</loc>
    <lastmod>${lastmod ?? lastModified(sources, fallback)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n');

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
);

console.log(`sitemap.xml genere : ${routes.length} pages + ${articles.length} article(s)`);
