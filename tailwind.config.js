/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          darkest: '#070B12',
          dark: '#0D1117',
          surface: '#111827',
          card: '#161B22',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        brand: {
          primary: '#00C2A8',
          secondary: '#4F8EF7',
          highlight: '#00E5FF',
          darkTeal: '#003831',
          darkBlue: '#0d244a',
        },
        text: {
          main: '#F3F4F6',
          muted: '#9CA3AF',
          slate: '#6B7280',
          accent: '#00C2A8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
        display: ['Manrope', 'Inter', 'sans-serif'],
      },
      animation: {
        'ticker': 'ticker 35s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'grid-flow': 'gridFlow 20s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4, filter: 'drop-shadow(0 0 15px rgba(0, 194, 168, 0.3))' },
          '50%': { opacity: 0.8, filter: 'drop-shadow(0 0 25px rgba(0, 229, 255, 0.6))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gridFlow: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        }
      },
      boxShadow: {
        'glass-sm': '0 4px 20px -2px rgba(0, 0, 0, 0.5), inset 0 1px 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-glow': '0 0 30px -5px rgba(0, 194, 168, 0.15), inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)',
        'cyan-glow': '0 0 25px -5px rgba(0, 229, 255, 0.25)',
      }
    },
  },
  plugins: [],
}
