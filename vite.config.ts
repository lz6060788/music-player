import { defineConfig } from 'vite'
import { resolve } from 'path'
import UnoCSS from 'unocss/vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [
    svelte(),
    UnoCSS(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/types': resolve(__dirname, 'src/types'),
      '@/core': resolve(__dirname, 'src/core'),
      '@/components': resolve(__dirname, 'src/components'),
      '@/sdk': resolve(__dirname, 'src/sdk'),
      '@/utils': resolve(__dirname, 'src/utils'),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'MusicPlayer',
      fileName: (format) => `music-player.${format === 'es' ? 'es' : 'umd'}.js`,
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      external: ['svelte'],
      output: {
        globals: {
          svelte: 'Svelte'
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'music-player.css'
          return assetInfo.name || ''
        },
      },
    },
    sourcemap: true,
  },
  server: {
    port: 3000,
    open: true,
    host: true,
  },
  preview: {
    port: 4173,
    open: true,
  },
}) 
 