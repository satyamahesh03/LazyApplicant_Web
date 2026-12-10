import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { release } from './src/config.js';

const releaseFeed = JSON.stringify({ version: release.version });

export default defineConfig({
  base: './',
  plugins: [{
    name: 'lazy-applicant-release-feed',
    configureServer(server) {
      server.middlewares.use('/latest.json', (_request, response) => {
        response.setHeader('Content-Type', 'application/json');
        response.setHeader('Cache-Control', 'no-store');
        response.end(releaseFeed);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'latest.json', source: releaseFeed });
    }
  }, {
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
