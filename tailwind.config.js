/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brutal-black': '#000000',
        'brutal-white': '#FFFFFF',
        'brutal-gray': '#808080',
        'brutal-light-gray': '#D3D3D3',
        'brutal-dark-gray': '#404040',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
        'mono': ['Space Mono', 'monospace'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'brutal': '8px 8px 0px 0px #000000',
        'brutal-lg': '12px 12px 0px 0px #000000',
        'brutal-white': '8px 8px 0px 0px #FFFFFF',
        'brutal-white-lg': '12px 12px 0px 0px #FFFFFF',
      },
    },
  },
  plugins: [],
}
