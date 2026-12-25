import { useEffect } from 'react';
import { SEO, VILLAGE } from './config';

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

function setTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.append(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/** Sayfanın arama motorlarında görünen başlığını ve açıklamasını ayarlar. noindex: aramalarda çıkmasın. */
export default function usePageMeta({ title, description = SEO.description, noindex = false } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${VILLAGE.name}` : SEO.title;
    const url = (SITE_URL || window.location.origin) + window.location.pathname;
    document.title = fullTitle;
    setTag('meta[name="description"]', 'meta', { name: 'description', content: description });
    setTag('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex' : 'index, follow, max-image-preview:large' });
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    setTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: fullTitle });
    setTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
    setTag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
  }, [title, description, noindex]);
}
