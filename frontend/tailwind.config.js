/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        policy: {
          background: '#07101f',
          surface: '#0b1426',
          surface2: '#111c33',
          border: 'rgba(255,255,255,0.08)',
          maroon: '#991b1b',
          maroon2: '#b91c1c',
          cyan: '#22d3ee',
          gold: '#d4a853'
        }
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0,0,0,0.32)',
        redGlow: '0 0 36px rgba(153, 27, 27, 0.35)'
      }
    }
  },
  plugins: []
};
