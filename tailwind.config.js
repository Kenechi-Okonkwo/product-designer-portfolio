/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        canvas: '#FFFFFF',
        rail: '#F7F7F7',
        ink: {
          DEFAULT: '#111111',
          muted: '#666666',
          subtle: '#8C8C8C',
        },
        line: '#EAEAEA',
      },
    },
  },
  plugins: [],
}
