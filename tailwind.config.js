/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          orange: '#F5A623',
          yellow: '#FFCC02',
        },
        brand: {
          brown: '#3D2914',
          cream: '#FFF8E7',
          'light-cream': '#FFFDF7',
          'dark-text': '#2D1810',
          'muted-text': '#8B7355',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        'card': '16px',
        'input': '8px',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #FFB347, #FFCC33)',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(61, 41, 20, 0.08)',
        'card-hover': '0 8px 30px rgba(61, 41, 20, 0.15)',
        'soft': '0 2px 10px rgba(61, 41, 20, 0.05)',
      }
    },
  },
  plugins: [],
}

