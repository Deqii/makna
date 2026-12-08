import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function previewCleanUrls(): Plugin {
  return {
    name: 'preview-clean-urls',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url;

        if (url && !url.includes('.') && !url.endsWith('/')) {
          const [pathname, query] = url.split('?');
          const indexPath = path.resolve(process.cwd(), 'dist', pathname.slice(1), 'index.html');

          if (existsSync(indexPath)) {
            req.url = `${pathname}/${query ? `?${query}` : ''}`;
          }
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), previewCleanUrls()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    globals: true,
    css: true,
    exclude: ['tests/e2e/**', '**/node_modules/**', '**/dist/**', '**/dist-ssr/**'],
  },
});
