/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Geist Mono', 'monospace'],
      },
      colors: {
        portfolio: {
          bg: '#DDDAD3',
          card: '#E8E6E0',
          border: '#C8C5BC',
          text: '#1A1A1A',
          body: '#3A3D40',
          accent: '#565B61',
          underline: '#96999B',
          highlight: '#2563EB',
        },
      },
      fontSize: {
        '10': '10pt',
      },
    },
  },
  plugins: [],
}
