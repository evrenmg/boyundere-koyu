import { SEO, VILLAGE } from './src/config.js';

// Kişi adı içeren sayfalar (köylülerimiz, ziyaretçi defteri) ve yönetim paneli bilerek listede yok.
const PAGES = ['/', '/duyurular', '/galeri', '/konum'];

/** index.html'e arama/paylaşım etiketlerini ekler; derlemede robots.txt ve sitemap.xml üretir. */
export default function seoPlugin({ siteUrl = '', googleVerification = '' }) {
  const base = siteUrl.replace(/\/+$/, '');
  if (base && !/^https?:\/\/[^/]+$/.test(base)) throw new Error(`VITE_SITE_URL hatalı: "${siteUrl}". Örnek: https://www.ornek.com`);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: VILLAGE.name, inLanguage: 'tr', ...(base && { url: `${base}/` }) },
      {
        '@type': 'Place',
        name: VILLAGE.name,
        description: SEO.description,
        address: { '@type': 'PostalAddress', addressLocality: 'Malazgirt', addressRegion: 'Muş', addressCountry: 'TR' },
        geo: { '@type': 'GeoCoordinates', latitude: VILLAGE.location.lat, longitude: VILLAGE.location.lng },
      },
    ],
  };
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });

  return {
    name: 'koy-seo',
    transformIndexHtml: () => [
      { tag: 'title', children: SEO.title, injectTo: 'head' },
      meta({ name: 'description', content: SEO.description }),
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:locale', content: 'tr_TR' }),
      meta({ property: 'og:site_name', content: VILLAGE.name }),
      meta({ property: 'og:title', content: SEO.title }),
      meta({ property: 'og:description', content: SEO.description }),
      meta({ property: 'og:image', content: `${base}/kapak.jpg` }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ...(googleVerification ? [meta({ name: 'google-site-verification', content: googleVerification })] : []),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(structuredData).replaceAll('<', '\\u003c'), injectTo: 'head' },
    ],
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /'];
      if (base) {
        robots.push('', `Sitemap: ${base}/sitemap.xml`);
        const urls = PAGES.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n');
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      } else {
        this.warn('VITE_SITE_URL boş: sitemap.xml üretilmedi. Yayına almadan önce frontend/.env dosyasına alan adını yazın.');
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` });
    },
  };
}
