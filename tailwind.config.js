/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        carbon: '#07080a',
        graphite: '#111419',
        signal: '#82f8ff',
        vapor: '#d9e6ef',
      },
      boxShadow: {
        neon: '0 0 40px rgba(130, 248, 255, 0.16)',
      },
    },
  },
  plugins: [],
};
