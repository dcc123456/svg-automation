import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: ['**/*.svg', '**/*.svg?react'],
      svgrOptions: {
        svgo: true,
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  // Keep IDs intact to avoid collisions between imported SVGs
                  cleanupIds: false,
                },
              },
            },
          ],
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@site/src': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});