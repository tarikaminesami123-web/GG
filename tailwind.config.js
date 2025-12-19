/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./views/**/*.{js,ts,jsx,tsx}",
    "./providers/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: {
          bg: '#000000',      // Primary BG
          surface: '#111111', // Secondary Cards
          border: '#333333',  // Subtle borders
        },
        mono: {
          white: '#FFFFFF',
          light: '#AAAAAA',
          dim: '#555555',
          dark: '#222222',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'tap-hit': 'tapHit 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)',
        'ripple-out': 'rippleOut 0.6s ease-out forwards',
        'float-up': 'floatUp 8s linear infinite',
        'snow-fall': 'snowFall 10s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'spark-fall': 'sparkFall 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        tapHit: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.96)' },
          '100%': { transform: 'scale(1)' },
        },
        rippleOut: {
          '0%': { transform: 'scale(0.8)', opacity: '0.4', borderWidth: '2px' },
          '100%': { transform: 'scale(1.5)', opacity: '0', borderWidth: '0px' },
        },
        floatUp: {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-20vh) scale(1)', opacity: '0' },
        },
        snowFall: {
          '0%': { transform: 'translateY(-10vh)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '100%': { transform: 'translateY(110vh)', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        sparkFall: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), 100px) scale(0)', opacity: '0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    }
  },
  plugins: [],
}
