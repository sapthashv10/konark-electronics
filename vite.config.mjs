import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api/health': 'http://127.0.0.1:3000',
      '/api/showroom': 'http://127.0.0.1:3000',
      '/api/inquiries': 'http://127.0.0.1:3000',
      '/api/orders': 'http://127.0.0.1:3000',
      '/api/products': 'http://127.0.0.1:3000'
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
});
