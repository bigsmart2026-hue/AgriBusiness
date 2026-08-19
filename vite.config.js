import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)/ },
            { name: 'vendor-zustand', test: /node_modules\/zustand/ },
            { name: 'vendor-mui', test: /node_modules\/(@mui|@emotion)/ },
            { name: 'vendor-firebase', test: /node_modules\/firebase/ },
            { name: 'vendor-anim', test: /node_modules\/(framer-motion)/ },
            { name: 'vendor-lucide', test: /node_modules\/(lucide-react)/ },
            { name: 'vendor-other', test: /node_modules/ },
          ],
        },
      },
    },
  },
  legacy: {
    inconsistentCjsInterop: true,
  },
  optimizeDeps: {
    noDiscovery: true,
    include: [
      'cookie',
      'set-cookie-parser',
      'react-is',
      'prop-types',
      'hoist-non-react-statics',
      'react',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      'zustand',
      'framer-motion',
      '@emotion/react',
      '@emotion/styled',
      '@mui/material',
      '@mui/icons-material',
      'lucide-react',
      'firebase/app',
      'firebase/auth',
      'firebase/firestore',
    ],
  },
})
