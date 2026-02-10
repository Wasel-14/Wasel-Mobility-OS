import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { compression } from 'vite-plugin-compression2';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Enable Fast Refresh
      fastRefresh: true,
      // Babel plugins for optimization
      babel: {
        plugins: [
          // Remove console.log in production
          ['transform-remove-console', { exclude: ['error', 'warn'] }]
        ]
      }
    }),
    // Gzip compression
    compression({
      algorithm: 'gzip',
      threshold: 1024,
    }),
    // Brotli compression
    compression({
      algorithm: 'brotliCompress',
      threshold: 1024,
    }),
    // Bundle analyzer
    visualizer({
      filename: './dist/stats.html',
      open: false,
      gzipSize: true,
      brotliSize: true,
    })
  ],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    // Disable sourcemaps in production for smaller builds
    sourcemap: false,
    // Target modern browsers
    target: 'es2020',
    // Optimize chunk size
    chunkSizeWarningLimit: 1000,
    // Minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
        passes: 2,
      },
      mangle: {
        safari10: true,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        // Advanced code splitting strategy
        manualChunks: (id) => {
          // Core vendor libraries
          if (id.includes('node_modules')) {
            // React core
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) {
              return 'vendor-react';
            }
            // UI libraries
            if (id.includes('lucide-react') || id.includes('motion')) {
              return 'vendor-ui';
            }
            // Maps
            if (id.includes('leaflet') || id.includes('googlemaps')) {
              return 'vendor-maps';
            }
            // Charts
            if (id.includes('recharts')) {
              return 'vendor-charts';
            }
            // Payment
            if (id.includes('stripe')) {
              return 'vendor-payment';
            }
            // Supabase
            if (id.includes('supabase')) {
              return 'vendor-supabase';
            }
            // Form handling
            if (id.includes('react-hook-form') || id.includes('zod')) {
              return 'vendor-forms';
            }
            // Other vendors
            return 'vendor-misc';
          }
          
          // Admin components - Large, separate chunk
          if (id.includes('/components/admin/')) {
            return 'admin';
          }
          
          // Revenue features
          if (id.includes('/components/revenue/')) {
            return 'revenue';
          }
          
          // Advanced features
          if (id.includes('/components/advanced/') || 
              id.includes('/components/ai/') ||
              id.includes('/components/ar/')) {
            return 'advanced';
          }
          
          // Social features
          if (id.includes('/components/social/') || 
              id.includes('/components/gamification/')) {
            return 'social';
          }
          
          // Transport services
          if (id.includes('/components/') && 
              (id.includes('Rental') || id.includes('Transport') || 
               id.includes('Delivery') || id.includes('Shipping'))) {
            return 'services';
          }
          
          // Premium features
          if (id.includes('/components/premium/')) {
            return 'premium';
          }
          
          // Legal components
          if (id.includes('/components/legal/')) {
            return 'legal';
          }
        },
        // Optimize chunk naming
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // CSS code splitting
    cssCodeSplit: true,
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
      '@supabase/supabase-js',
    ],
    // Force re-optimize on dependency changes
    force: false,
  },
  // Performance hints
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' },
    legalComments: 'none',
  },
  // Preload strategy
  preview: {
    port: 4173,
    host: true,
  },
});
