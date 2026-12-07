import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function resolveOfficialSiteUrl(): string {
  const candidates = [
    process.env.VITE_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.APP_URL,
  ];
  for (const raw of candidates) {
    if (!raw || raw === 'MY_APP_URL') continue;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Ignore invalid URL candidates
    }
  }
  return '';
}

export default defineConfig(() => {
  const siteUrl = resolveOfficialSiteUrl();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-official-domain-metadata',
        transformIndexHtml(html) {
          if (!siteUrl) return html;
          const canonicalTag = `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`;
          return html
            .replace('</head>', `${canonicalTag}\n  </head>`)
            .replaceAll(
              'content="/images/mara-barber-profissional.png"',
              `content="${siteUrl}/images/mara-barber-profissional.png"`,
            )
            .replace(
              '"image": "/images/mara-barber-profissional.png"',
              `"url": "${siteUrl}/",\n        "image": "${siteUrl}/images/mara-barber-profissional.png"`,
            )
            .replace(
              '"logo": "/images/logo-mara-barber.png"',
              `"logo": "${siteUrl}/images/logo-mara-barber.png"`,
            );
        },
        closeBundle(error?: Error): void {
          if (error || !siteUrl) return;
          const distDir = path.resolve(__dirname, 'dist');
          const sitemapPath = path.join(distDir, 'sitemap.xml');
          const robotsPath = path.join(distDir, 'robots.txt');
          if (fs.existsSync(sitemapPath)) {
            const xml = fs.readFileSync(sitemapPath, 'utf8');
            fs.writeFileSync(sitemapPath, xml.replace('<loc>/</loc>', `<loc>${siteUrl}/</loc>`));
          }
          if (fs.existsSync(robotsPath)) {
            const txt = fs.readFileSync(robotsPath, 'utf8');
            fs.writeFileSync(robotsPath, txt.replace('Sitemap: /sitemap.xml', `Sitemap: ${siteUrl}/sitemap.xml`));
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
