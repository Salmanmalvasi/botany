import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/collectors/',
  build: {
    outDir: '../backend-api/public/collectors',
    emptyOutDir: true
  },
  server: {
    port: 5174,
    proxy: {
      '/api': 'http://localhost:4000',
      '/dashboard': 'http://localhost:4000',
      '/collectors': 'http://localhost:4000',
      '/consumer': 'http://localhost:4000',
      '/logs': 'http://localhost:4000'
    }
  }
});
