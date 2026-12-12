import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

function resolveBaseUrl(): string {
  // If explicitly set via env var (and not just empty or root)
  if (process.env.VITE_BASE_URL) {
    const raw = process.env.VITE_BASE_URL.trim();
    if (raw && raw !== '/') {
      return raw.endsWith('/') ? raw : `${raw}/`;
    }
  }

  // FORCE ROOT PATH FOR CUSTOM DOMAIN
  return '/';
}

const base = resolveBaseUrl();

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: 'auto',
      manifestFilename: 'manifest.json',
      includeAssets: [
        'favicon.ico',
        'favicon.png',
        'favicon-48x48.png',
        'favicon-96x96.png',
        'apple-touch-icon.png',
        'icon.svg',
        'icon-maskable.svg',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'robots.txt',
        'sitemap.xml',
      ],
      manifest: {
        id: base,
        name: 'Easy Grade Tool',
        short_name: 'Easy Grade Tool',
        description: 'Free grade calculators for students and teachers: quick grade chart, weighted grades, final exam score, test grade, curve, letter grade, GPA and CGPA.',
        theme_color: '#FAFBFF',
        background_color: '#ffffff',
        lang: 'en-US',
        dir: 'ltr',
        display: 'standalone',
        display_override: ['standalone', 'window-controls-overlay', 'minimal-ui'],
        orientation: 'any',
        start_url: base,
        scope: base,
        categories: ['education', 'productivity', 'utilities'],
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
        ],
        shortcuts: [
          { name: 'Quick Grade Chart', short_name: 'Quick Grade', description: 'Print a score chart for any test length', url: '/', icons: [{ src: '/pwa-192x192.png', sizes: '192x192' }] },
          { name: 'Weighted Grade Calculator', short_name: 'Weighted', description: 'Course grade from weighted categories', url: '/grade-calculator/', icons: [{ src: '/pwa-192x192.png', sizes: '192x192' }] },
          { name: 'Final Exam Calculator', short_name: 'Final Exam', description: 'Score needed on the final for your target grade', url: '/final-exam-grade-calculator/', icons: [{ src: '/pwa-192x192.png', sizes: '192x192' }] },
          { name: 'GPA Calculator', short_name: 'GPA', description: 'Semester and cumulative GPA', url: '/gpa-calculator/', icons: [{ src: '/pwa-192x192.png', sizes: '192x192' }] },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2,json}'],
        // Crawler/social assets and the many prerendered scale pages are not needed for the offline app shell.
        // PDF-export stack (jspdf/html2canvas/canvg/dompurify, ~800 KB) is
        // click-only via dynamic import; never precache it on install.
        globIgnores: [
          'og-cards/**', 'images/**', 'grading-scale/**', '404.html', '500.html',
          'assets/jspdf*.js', 'assets/html2canvas*.js', 'assets/index.es-*.js',
          'assets/purify*.js', 'assets/pdfExport*.js',
        ],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [
          /^\/api/,
          /^\/easy-grade-calculator(\/|$)/i,
        ],
        cleanupOutdatedCaches: true,
        // The new service worker waits until the person taps "Reload" in the update banner (see UpdatePrompt),
        // so code is never swapped under someone who is in the middle of entering grades.
        clientsClaim: false,
        skipWaiting: false,
        runtimeCaching: [
          // Network-first navigation routes: never cache HTML shell forever (max 24 hours)
          // Excludes /api and non-GET requests entirely
          {
            urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/api'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'v2-easygradetool-pages',
              networkTimeoutSeconds: 3,
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 24 * 60 * 60, // 24 hours max - never cache HTML shell forever
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          // Manifest file: Stale-While-Revalidate
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/manifest.json') || url.pathname === '/manifest.json',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'v2-easygradetool-manifest',
              expiration: {
                maxEntries: 1,
                maxAgeSeconds: 24 * 60 * 60, // 24 hours
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          // Local Self-Hosted Fonts: CacheFirst for optimal performance
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/fonts\/.*\.(?:woff|woff2|ttf|eot)$/i.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'v2-easygradetool-fonts',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 365 * 24 * 60 * 60, // 1 year immutable
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          // Images and icons cache (Stale-While-Revalidate)
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/i.test(url.pathname),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'v2-easygradetool-images',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'react-router-dom',
      'react-helmet-async',
      'lucide-react',
      'motion/react',
      'recharts',
    ],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    cssMinify: 'esbuild',
    // Public source maps so large first-party bundles can be debugged in production (Lighthouse best practice).
    sourcemap: true,
    minify: 'esbuild',
    modulePreload: {
      polyfill: false,
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !/(vendor-pdf|pdfExport|jspdf|html2canvas|canvg|purify)/.test(dep)),
    },
    chunkSizeWarningLimit: 300,
    // No manualChunks (route-splitting tranche, 2026-12-12): the former
    // vendor-react/vendor-motion/vendor-icons manual chunks made Rolldown
    // assign shared React modules (jsx-runtime) into the motion/icons
    // chunks, so every page statically imported ~130 KB of animation code
    // just to get React. Natural splitting keeps motion in a chunk only
    // the animated calculators load, and initial JS per page fell from
    // ~1.37 MB to ~0.42 MB. PDF generation stays click-only via dynamic
    // import() (see modulePreload filter above and PWA globIgnores).
  },
});
