import fs from 'node:fs';
import path from 'node:path';
import type { HeadConfig, PageData, TransformContext } from 'vitepress';

export const DOCS_HOSTNAME = 'https://docs.euerwerk.net';
const SITE_NAME = 'EÜRwerk Dokumentation';
const OG_IMAGE_URL = `${DOCS_HOSTNAME}/images/og-euerwerk-docs.png`;

const LOCALE_CONFIG = [
  { prefix: '', hreflang: 'de', ogLocale: 'de_DE', homeLabel: 'Startseite' },
  { prefix: 'en', hreflang: 'en', ogLocale: 'en_US', homeLabel: 'Home' },
  { prefix: 'tr', hreflang: 'tr', ogLocale: 'tr_TR', homeLabel: 'Ana Sayfa' },
  { prefix: 'ru', hreflang: 'ru', ogLocale: 'ru_RU', homeLabel: 'Главная' },
] as const;

const toCleanUrlPath = (relativePath: string): string => {
  const normalized = relativePath.replace(/\\/g, '/').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  if (!normalized || normalized === '/') return '/';
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
};

const splitLocaleAndBasePath = (relativePath: string): { prefix: string; baseRelativePath: string } => {
  const normalized = relativePath.replace(/\\/g, '/');
  for (const loc of LOCALE_CONFIG) {
    if (loc.prefix && normalized.startsWith(`${loc.prefix}/`)) {
      return { prefix: loc.prefix, baseRelativePath: normalized.slice(loc.prefix.length + 1) };
    }
  }
  return { prefix: '', baseRelativePath: normalized };
};

const stripMarkdown = (raw: string): string =>
  raw
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]+/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const truncateDescription = (text: string, maxLength = 158): string => {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
};

/** Extrahiert eine eindeutige Meta-Description aus dem ersten Fließtext-Absatz einer Markdown-Seite. */
export const extractPageDescription = (srcDir: string, relativePath: string): string | null => {
  const filePath = path.join(srcDir, relativePath);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const withoutFrontmatter = raw.replace(/^---[\s\S]*?---\s*/, '');
  const lines = withoutFrontmatter.split(/\r?\n/);
  const paragraphLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (paragraphLines.length > 0) break;
      continue;
    }
    if (
      trimmed.startsWith('#') ||
      trimmed.startsWith('<') ||
      trimmed.startsWith(':::') ||
      trimmed.startsWith('```') ||
      trimmed.startsWith('|') ||
      trimmed.startsWith('![')
    ) {
      if (paragraphLines.length > 0) break;
      continue;
    }
    paragraphLines.push(trimmed);
  }

  const cleaned = stripMarkdown(paragraphLines.join(' '));
  return cleaned.length >= 25 ? truncateDescription(cleaned) : null;
};

/** Ergänzt fehlende `description`-Metadaten pro Seite automatisch aus dem Seiteninhalt sowie `lastUpdated` aus dem Datei-Zeitstempel (ohne `git`-Abhängigkeit im Docker-Build). */
export const applyAutoDescription = (pageData: PageData, srcDir: string): void => {
  const filePath = path.join(srcDir, pageData.relativePath);
  if (!pageData.lastUpdated && fs.existsSync(filePath)) {
    pageData.lastUpdated = fs.statSync(filePath).mtimeMs;
  }
  if (pageData.frontmatter.description) return;
  if (pageData.frontmatter.layout === 'home') {
    const tagline = typeof pageData.frontmatter.hero?.tagline === 'string' ? pageData.frontmatter.hero.tagline : '';
    if (tagline) pageData.description = truncateDescription(tagline);
    return;
  }
  const extracted = extractPageDescription(srcDir, pageData.relativePath);
  if (extracted) {
    pageData.description = extracted;
  }
};

const serializeJsonLd = (payload: Record<string, unknown>): string =>
  JSON.stringify(payload).replace(/[<>&\u2028\u2029]/g, (char) => {
    const map: Record<string, string> = {
      '<': '\\u003c',
      '>': '\\u003e',
      '&': '\\u0026',
      '\u2028': '\\u2028',
      '\u2029': '\\u2029',
    };
    return map[char] ?? char;
  });

/** Erzeugt Canonical, 4-sprachige Hreflang-Tags, Open Graph, Twitter Cards und Schema.org JSON-LD. */
export const buildDocsSeoHead = (context: TransformContext, srcDir: string): HeadConfig[] => {
  const { pageData, siteData } = context;
  if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex, nofollow' }]];

  const { prefix, baseRelativePath } = splitLocaleAndBasePath(pageData.relativePath);
  const activeLocale = LOCALE_CONFIG.find((loc) => loc.prefix === prefix) ?? LOCALE_CONFIG[0];
  const urlPath = toCleanUrlPath(pageData.relativePath);
  const canonicalUrl = `${DOCS_HOSTNAME}${urlPath}`;
  const pageTitle = pageData.title ? `${pageData.title} | ${SITE_NAME}` : siteData.title;
  const description = pageData.description || siteData.description;
  const isHome = pageData.frontmatter.layout === 'home';

  const head: HeadConfig[] = [
    ['link', { rel: 'canonical', href: canonicalUrl }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
    ['meta', { property: 'og:title', content: pageTitle }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: canonicalUrl }],
    ['meta', { property: 'og:locale', content: activeLocale.ogLocale }],
    ['meta', { property: 'og:image', content: OG_IMAGE_URL }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: pageTitle }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE_URL }],
  ];

  for (const loc of LOCALE_CONFIG) {
    if (loc.ogLocale !== activeLocale.ogLocale) {
      head.push(['meta', { property: 'og:locale:alternate', content: loc.ogLocale }]);
    }
    const candidateRel = loc.prefix ? `${loc.prefix}/${baseRelativePath}` : baseRelativePath;
    if (fs.existsSync(path.join(srcDir, candidateRel))) {
      const altUrl = `${DOCS_HOSTNAME}${toCleanUrlPath(candidateRel)}`;
      head.push(['link', { rel: 'alternate', hreflang: loc.hreflang, href: altUrl }]);
      if (loc.prefix === '') {
        head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: altUrl }]);
      }
    }
  }

  const homeUrl = `${DOCS_HOSTNAME}${activeLocale.prefix ? `/${activeLocale.prefix}/` : '/'}`;
  const organization = {
    '@type': 'Organization',
    '@id': `${DOCS_HOSTNAME}/#organization`,
    name: 'EÜRwerk',
    url: 'https://app.euerwerk.net/',
    logo: `${DOCS_HOSTNAME}/images/EUERWerkLogo.svg`,
  };

  const graph: Record<string, unknown>[] = isHome
    ? [
        organization,
        {
          '@type': 'WebSite',
          '@id': `${DOCS_HOSTNAME}/#website`,
          name: SITE_NAME,
          url: homeUrl,
          inLanguage: activeLocale.hreflang,
          publisher: { '@id': `${DOCS_HOSTNAME}/#organization` },
        },
      ]
    : [
        organization,
        {
          '@type': 'TechArticle',
          headline: pageData.title || SITE_NAME,
          description,
          url: canonicalUrl,
          inLanguage: activeLocale.hreflang,
          ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
          publisher: { '@id': `${DOCS_HOSTNAME}/#organization` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: activeLocale.homeLabel, item: homeUrl },
            { '@type': 'ListItem', position: 2, name: pageData.title || SITE_NAME, item: canonicalUrl },
          ],
        },
      ];

  head.push(['script', { type: 'application/ld+json' }, serializeJsonLd({ '@context': 'https://schema.org', '@graph': graph })]);
  return head;
};
