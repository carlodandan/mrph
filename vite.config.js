import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa';
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: [
          '**/*.{js,jsx,css,html,ico,png,jpg,jpeg,webp,svg,woff,woff2,ttf,eot,xml,txt}']
      }
    }),
    Sitemap({
      hostname: 'https://mrph.pages.dev',
      dynamicRoutes: [
        '/exam/professional',
        '/exam/subprofessional',
        '/exam/practice',
        '/tutorial',
        '/privacy',
        '/terms'
      ],
      changefreq: {
        '/': 'weekly',
        '/exam/professional': 'weekly',
        '/exam/subprofessional': 'weekly',
        '/exam/practice': 'weekly',
        '/tutorial': 'monthly',
        '/privacy': 'yearly',
        '/terms': 'yearly'
      },
      priority: {
        '/': 1.0,
        '/exam/professional': 0.9,
        '/exam/subprofessional': 0.9,
        '/exam/practice': 0.8,
        '/tutorial': 0.7,
        '/privacy': 0.3,
        '/terms': 0.3
      },
      readable: true,
      robots: [
        {
          userAgent: '*',
          allow: '/',
          disallow: ['/results'],
        },
      ]
    }),
    tailwindcss(),
  ],
  build: {
    target: "es2022",
    outDir: "dist",
    assetsDir: "assets",
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor', test: /node_modules[\\/](react|react-dom)[\\/]/ },
            { name: 'router', test: /node_modules[\\/]react-router-dom[\\/]/ },
            { name: 'ui', test: /node_modules[\\/]lucide-react[\\/]/ },
            { name: 'player', test: /node_modules[\\/]artplayer[\\/]/ },
          ],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
