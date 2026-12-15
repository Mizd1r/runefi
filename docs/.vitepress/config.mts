import { defineConfig } from 'vitepress';

const SITE = 'https://docs.runefi.xyz';

export default defineConfig({
  title: 'Runefi Docs',
  description: 'The loan that pays itself back in Bitcoin. Borrow USDC or SOL against Etchy runes; Etchy rewards repay the loan.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  sitemap: { hostname: SITE },
  // warm code highlighting: brand has no cold colors
  markdown: { theme: { light: 'red', dark: 'red' } },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#EC3E0E' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Runefi Docs' }],
    ['meta', { property: 'og:image', content: `${SITE}/og.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@getrunefi' }],
    ['meta', { name: 'twitter:image', content: `${SITE}/og.png` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap' }],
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
          { text: '$RUNEFI tiers', link: '/guide/tiers' },
          { text: 'Credit history', link: '/guide/credit-history' },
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
