import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  theme: {
    colors: {
      primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',
      },
    },
  },
  shortcuts: {
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors duration-200',
    'btn-primary': 'btn bg-primary-500 text-white hover:bg-primary-600',
    'btn-secondary': 'btn bg-gray-200 text-gray-800 hover:bg-gray-300',
    'player-control': 'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105',
    'player-control-primary': 'player-control bg-primary-500 text-white hover:bg-primary-600',
    'player-control-secondary': 'player-control bg-gray-200 text-gray-800 hover:bg-gray-300',
  },
  rules: [
    [/^text-(.+)$/, ([, c]) => ({ color: c })],
  ],
}) 
