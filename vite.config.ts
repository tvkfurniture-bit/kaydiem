import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        tailwindcss({
          content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
          darkMode: 'class',
          theme: {
            extend: {
              fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
              },
              colors: {
                brand: {
                  obsidian: '#0F172A',
                  cobalt: '#2563EB',
                  emerald: '#059669',
                  amber: '#D97706'
                }
              }
            }
          }
        }),
        autoprefixer()
      ]
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
