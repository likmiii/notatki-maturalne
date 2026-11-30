import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Maturoza — Biologia Matura 2027',
        short_name: 'Maturoza',
        description: 'Aktywna nauka biologii do matury 2027: schematy, podstawa CKE, zadania z kluczem i fiszki FSRS.',
        theme_color: '#154734',
        background_color: '#FBFBF9',
        display: 'standalone',
        lang: 'pl',
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
