module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        gyefam: {
          DEFAULT: '#1f7a2e',
          light: '#84c24a',
          dark: '#0f5a1f',
          gold: '#caa241'
        }
      }
    }
  },
  plugins: [],
}
