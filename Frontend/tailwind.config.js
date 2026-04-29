export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#00236F',
        royal: '#1E3A8A',
        blue: '#2170E4',
        skyblue: '#3B82F6',
        soft: '#F9F9FF',
        mist: '#F1F3FF',
        periwinkle: '#E9EDFF',
        ink: '#141B2B',
        gold: '#F59E0B',
      },
      boxShadow: {
        card: '0 22px 60px rgba(0, 35, 111, 0.10)',
        soft: '0 14px 38px rgba(30, 58, 138, 0.12)',
      },
    },
  },
  plugins: [],
};
