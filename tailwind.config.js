/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep Cosmic Twilight Sky Palette matching the reference UI
        skyBase: '#08142C',
        skyDeep: '#0D224A',
        skyMid: '#163B75',
        skyLight: '#1E4D94',
        // Dreamy Clouds & Celestial Glow
        cyan: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          bright: '#22D3EE',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          cloud: '#C084FC',
        },
        pink: {
          glow: '#F472B6',
          sunset: '#FDA4AF',
        },
        accent: '#38BDF8',
        mute: '#94A3B8',
        muteLight: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Manrope', 'Inter', 'sans-serif'],
      },
      borderColor: {
        DEFAULT: 'rgba(255, 255, 255, 0.12)',
        glass: 'rgba(255, 255, 255, 0.18)',
        glow: 'rgba(56, 189, 248, 0.35)',
      },
      boxShadow: {
        dreamGlow: '0 0 35px -5px rgba(139, 92, 246, 0.45)',
        cyanGlow: '0 0 30px -5px rgba(56, 189, 248, 0.5)',
        glass: '0 25px 50px -12px rgba(8, 20, 44, 0.5)',
      },
    },
  },
  plugins: [],
};
