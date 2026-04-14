import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/consumer/',
  build: {
    outDir: '../backend-api/public/consumer',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/dashboard': 'http://localhost:4000',
      '/collectors': 'http://localhost:4000',
      '/consumer': 'http://localhost:4000',
      '/logs': 'http://localhost:4000'
    }
  }
});
