import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
    hmr: {
      host: 'localhost',
      port: 3001,
      protocol: 'ws',
      clientPort: 3001,
    },
    proxy: {
      '/api': {
        target: 'http://backend:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  build: {
    outDir: '../backend/public',
    emptyOutDir: true,
  }
});