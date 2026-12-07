import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: path.resolve(import.meta.dirname),
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@design': path.resolve(import.meta.dirname, '../src/design'),
      '@data': path.resolve(import.meta.dirname, '../src/data'),
      '@components': path.resolve(import.meta.dirname, '../src/components'),
      '@utils': path.resolve(import.meta.dirname, '../src/utils'),
    },
  },
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
  },
});
