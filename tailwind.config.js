/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta de Pulso: verde bosque (marca) y ámbar (energía).
        pulso: { 50: '#ecfdf7', 100: '#d1f7e9', 200: '#a5eed4', 500: '#17936f', 600: '#127a5c', 700: '#0f5c4d', 800: '#0c4a3e', 900: '#093a31' },
        energia: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
      },
    },
  },
  plugins: [],
};
