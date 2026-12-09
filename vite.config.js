import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'privacy-clean-url',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/privacy' || req.url?.startsWith('/privacy?')) req.url = req.url.replace('/privacy', '/privacy.html');
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/privacy' || req.url?.startsWith('/privacy?')) req.url = req.url.replace('/privacy', '/privacy.html');
        next();
      });
    }
  }],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html')
      }
    }
  }
});
