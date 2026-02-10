import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router'],
          ui: ['lucide-react', 'motion'],
          maps: ['leaflet', '@googlemaps/js-api-loader'],
          charts: ['recharts'],
          payment: ['@stripe/stripe-js', '@stripe/react-stripe-js'],
        },
      },
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router',
      'lucide-react',
      'motion',
      '@googlemaps/js-api-loader',
      '@stripe/stripe-js',
      '@stripe/react-stripe-js',
      'sonner',
    ],
  },
});
