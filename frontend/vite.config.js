import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './seo-plugin.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname);
  return {
  plugins: [react(), seoPlugin({ siteUrl: env.VITE_SITE_URL, googleVerification: env.VITE_GOOGLE_VERIFICATION })],
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
      '/uploads': 'http://localhost:8080',
    },
  },
  };
});
