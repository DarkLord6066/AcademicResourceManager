/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "White and Blue" College Design Tokens
        brand: {
          deep: '#08315a',
          primary: '#026fc7',
          bright: '#0e8ce9',
          sky: '#7cc7fb',
        },
        page: '#f6f9fe',
        surface: '#ffffff',
        line: '#dbe5f1',
        ink: {
          DEFAULT: '#0a2540',
          muted: '#4a6483',
          faint: '#7b90a8',
        },
        tint: '#e6f1fc',
        live: {
          DEFAULT: '#e0243a',
          tint: '#fde8ea',
          text: '#b3202f',
        },
        // Backwards-compatible aliases
        porcelain: {
          bg: {
            from: '#f6f9fe',
            to: '#f6f9fe',
          },
          ink: '#0a2540',
          muted: '#4a6483',
          faint: '#7b90a8',
          surface: '#ffffff',
          border: '#dbe5f1',
          divider: '#e8eff7',
          track: '#eef4fb',
          accent: {
            DEFAULT: '#026fc7',
            deep: '#08315a',
          },
          success: {
            DEFAULT: '#107e54',
            surface: '#eef8f3',
            border: '#c2e7d3',
          },
          warn: {
            DEFAULT: '#b4690e',
            surface: '#fdf6ed',
            border: '#f8deb6',
          },
          danger: {
            DEFAULT: '#b3202f',
            surface: '#fde8ea',
            border: '#f9d2d2',
          },
        },
        academic: {
          50: '#f6f9fe',
          100: '#e6f1fc',
          200: '#bae0fd',
          300: '#7cc7fb',
          400: '#38a9f7',
          500: '#0e8ce9',
          600: '#026fc7',
          700: '#08315a',
          800: '#062648',
          900: '#041b33',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'control': '10px',
        'badge': '7px',
        'chip': '7px',
      },
      boxShadow: {
        'card-hover': '0 12px 26px -16px rgba(8, 49, 90, 0.4)',
        'subtle': '0 1px 3px rgba(8, 49, 90, 0.04)',
        'porcelain': '0 12px 26px -16px rgba(8, 49, 90, 0.25)',
        'porcelain-sm': '0 2px 8px -2px rgba(8, 49, 90, 0.08)',
        'porcelain-md': '0 12px 26px -16px rgba(8, 49, 90, 0.3)',
        'porcelain-lg': '0 16px 32px -16px rgba(8, 49, 90, 0.35)',
      },
      transitionTimingFunction: {
        'entrance': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        'glider': 'cubic-bezier(0.65, 0, 0.35, 1)',
      }
    },
  },
  plugins: [],
}
