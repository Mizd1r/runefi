import { defineConfig } from 'vitepress';
import red from '@shikijs/themes/red';
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://docs.runefi.xyz';
const DESCRIPTION = 'Runefi is a credit layer for Etchy runes and Solana assets. Borrow USDC or SOL against runes, JitoSOL, mSOL and pump.fun memecoins; rune loans repay themselves with Etchy rewards in Bitcoin.';

// shiki "red" without its green accents: strings/keys (#9df39f) and inserted/css classes (#41a83e) in warm light peach
const warmRed = JSON.parse(
  JSON.stringify(red).replace(/#9df39f/gi, '#F5C9A8').replace(/#41a83e/gi, '#F5C9A8'),
);
warmRed.name = 'runefi-red';

// page description for og/twitter when frontmatter has none: first text paragraph of the page, plain text, up to ~200 chars
function firstParagraph(file: string): string | null {
  let src: string;
  try { src = fs.readFileSync(file, 'utf8'); } catch { return null; }
  src = src.replace(/^---[\s\S]*?\n---\n/, '').replace(/```[\s\S]*?```/g, '');
  const para = src.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^(#|<|:::|\||-|\*|>|!\[|\d+\.)/.test(p));
  if (!para) return null;
  let s = para.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
  if (s.length > 200) s = s.slice(0, 197).replace(/\s+\S*$/, '') + '...';
  return s;
}

export default defineConfig({
  title: 'Runefi Docs',
  description: DESCRIPTION,
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  sitemap: { hostname: SITE },
  // warm code highlighting: brand has no cold colors
  markdown: { theme: { light: warmRed, dark: warmRed } },
  // meta name=description = the same per-page text as og:description (VitePress renders it from pageData.description)
  transformPageData(pageData, { siteConfig }) {
    if (!pageData.frontmatter.description && !pageData.description) {
      const d = firstParagraph(path.join(siteConfig.srcDir, pageData.relativePath));
      if (d) pageData.description = d;
    }
  },
  // og/twitter title and description per page (page title + frontmatter description, else site description)
  transformHead({ pageData, title, siteConfig }) {
    const t = pageData.frontmatter.title ?? title;
    const d = pageData.frontmatter.description || pageData.description || firstParagraph(path.join(siteConfig.srcDir, pageData.relativePath)) || DESCRIPTION;
    const url = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    return [
      ['meta', { property: 'og:title', content: t }],
      ['meta', { property: 'og:description', content: d }],
      ['meta', { property: 'og:url', content: `${SITE}/${url}` }],
      ['meta', { name: 'twitter:title', content: t }],
      ['meta', { name: 'twitter:description', content: d }],
    ];
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '32x32' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#EC3E0E' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Runefi Docs' }],
    ['meta', { property: 'og:image', content: `${SITE}/og.png?v=5` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@getrunefi' }],
    ['meta', { name: 'twitter:image', content: `${SITE}/og.png?v=5` }],
    // fonts self-hosted (same Inter Tight / JetBrains Mono latin variable files as Google Fonts) and preloaded:
    // no late font swap that shifted the page (CLS)
    ['link', { rel: 'preload', href: '/fonts/inter-tight-latin-var.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }],
    ['link', { rel: 'preload', href: '/fonts/jetbrains-mono-latin-var.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }],
  ],
  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'Runefi' },
    siteTitle: 'Runefi',
    nav: [
      { text: 'Guide', link: '/', activeMatch: '^/(?!api)' },
      { text: 'API', link: '/api/', activeMatch: '^/api' },
      { text: 'App', link: 'https://app.runefi.xyz' },
      { text: 'Website', link: 'https://runefi.xyz' },
    ],
    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'What is Runefi', link: '/' },
          { text: 'How to take a loan', link: '/guide/how-to-borrow' },
          { text: 'Repaying and getting runes back', link: '/guide/repaying' },
        ],
      },
      {
        text: 'How it works',
        items: [
          { text: 'Self-repayment with Etchy rewards', link: '/guide/self-repayment' },
          { text: 'Collateral and LTV', link: '/guide/collateral-and-ltv' },
          { text: 'Liquidation', link: '/guide/liquidation' },
          { text: 'Credit history', link: '/guide/credit-history' },
        ],
      },
      {
        text: 'Products',
        items: [
          { text: 'Auto-Stack', link: '/guide/auto-stack' },
          { text: 'Reward Advance', link: '/guide/reward-advance' },
          { text: 'Memecoin Loans', link: '/guide/memecoins' },
          { text: 'runeUSD', link: '/guide/runeusd' },
          { text: 'Rune Shorts', link: '/guide/shorts' },
          { text: 'Liquidation Market', link: '/guide/liquidation-market' },
        ],
      },
      {
        text: '$RUNEFI',
        items: [
          { text: '$RUNEFI tiers', link: '/guide/tiers' },
          { text: 'BTC to holders', link: '/guide/btc-to-holders' },
          { text: 'Rune Listings', link: '/guide/rune-listings' },
        ],
      },
      {
        text: 'Transparency',
        items: [
          { text: 'Architecture', link: '/guide/architecture' },
          { text: 'Program and verify', link: '/guide/program' },
          { text: 'Security', link: '/guide/security' },
        ],
      },
      {
        text: 'Developers',
        items: [
          { text: 'API overview', link: '/api/' },
          { text: 'Endpoints', link: '/api/endpoints' },
          { text: 'TypeScript SDK', link: '/api/sdk' },
        ],
      },
      {
        text: 'Help',
        items: [
          { text: 'FAQ', link: '/faq' },
          { text: 'Risks in plain words', link: '/risks' },
          { text: 'Glossary', link: '/glossary' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'x', link: 'https://x.com/getrunefi', ariaLabel: 'Runefi on X' },
      { icon: 'github', link: 'https://github.com/Mizd1r/runefi' },
    ],
    editLink: { pattern: 'https://github.com/Mizd1r/runefi/edit/main/docs/:path', text: 'Edit this page on GitHub' },
    docFooter: { prev: 'Previous', next: 'Next' },
    footer: { message: 'Runefi: the loan that pays itself back in Bitcoin.', copyright: '© 2026 Runefi' },
  },
});
