/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stitch Sahara Design System Tokens
        sahara: {
          50: '#FAF5EE',   // background / warm linen
          100: '#F6F0E8',  // surface_container_low
          200: '#F2ECE4',  // surface_container
          300: '#ECE6DC',  // surface_container_high
          400: '#D8D0C8',  // outline_variant / warm sand
          500: '#9A9088',  // outline / stone
          600: '#78706A',  // secondary
          700: '#C2652A',  // primary burnt sienna
          800: '#8C3C3C',  // tertiary dusty rose
          900: '#3A302A',  // on_surface deep espresso
          950: '#2A2420',  // dark espresso
          primary: '#C2652A',
          hover: '#A34F19',
          container: '#E08850',
          fixed: '#FBE8D8',
          linen: '#FAF5EE',
          sand: '#F2ECE4',
          espresso: '#3A302A',
          terracotta: '#E08850',
          rose: '#8C3C3C',
          gold: '#D9A85A',
        },
        // Core ERP Palette mapped to Sahara
        core: {
          bg: '#FAF5EE',
          surface: '#FFFFFF',
          sidebar: '#2A2420',
          primary: '#C2652A',
          hover: '#A34F19',
          teal: '#C2652A',
          border: '#D8D0C8',
          text: '#3A302A',
          muted: '#605850',
        },
        // Nursery Panel Palette (Infused with Sahara warmth & playful accents)
        nursery: {
          bg: '#FAF5EE',
          surface: '#FFFFFF',
          yellow: '#E6A23C',
          sky: '#C2652A',
          pink: '#D47070',
          mint: '#2E7D32',
          purple: '#8C3C3C',
          orange: '#C2652A',
          text: '#3A302A',
          border: '#D8D0C8',
        },
        // Navy re-mapped to Sahara Warm Espresso & Sienna
        navy: {
          50: '#FAF5EE',
          100: '#F2ECE4',
          200: '#ECE6DC',
          300: '#D8D0C8',
          400: '#9A9088',
          500: '#78706A',
          600: '#605850',
          700: '#C2652A', // Signature Burnt Sienna Accent
          800: '#4A3B32',
          900: '#3A302A', // Deep Espresso Headline
          950: '#2A2420',
        },
        // Blue re-mapped to Sahara Burnt Sienna & Terracotta Tones
        blue: {
          50: '#FAF5EE',
          100: '#F6F0E8',
          200: '#FBE8D8',
          300: '#F0A878',
          400: '#E08850',
          500: '#D47035',
          600: '#C2652A', // Sahara Primary Burnt Sienna
          700: '#A34F19', // Deep Sienna
          800: '#8A4518',
          900: '#6E3410',
          950: '#401A08',
        },
        // Slate re-mapped to Sahara Warm Stone & Sand
        slate: {
          50: '#F6F0E8',
          100: '#F2ECE4',
          200: '#D8D0C8', // Warm Hairline Border
          300: '#C8C0B8',
          400: '#9A9088',
          500: '#605850', // Warm Secondary Text
          600: '#504840',
          700: '#3A302A',
          800: '#2A2420',
          900: '#1F1A17',
          950: '#14100E',
        },
        brand: {
          primary: '#C2652A',
          hover: '#A34F19',
          light: '#FBE8D8',
          border: '#F0A878',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        display: ['"EB Garamond"', 'Plus Jakarta Sans', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 16px rgba(58, 48, 42, 0.04)',
        'card': '0 2px 16px rgba(58, 48, 42, 0.04)',
        'elevated': '0 8px 24px -4px rgba(58, 48, 42, 0.08)',
        'sahara': '0 2px 16px rgba(58, 48, 42, 0.04)',
        'pop-yellow': '0 5px 0 #E6A23C',
        'pop-sky': '0 5px 0 #C2652A',
        'pop-pink': '0 5px 0 #D47070',
        'pop-mint': '0 5px 0 #2E7D32',
        'pop-purple': '0 5px 0 #8C3C3C',
        'pop-orange': '0 5px 0 #C2652A',
      }
    },
  },
  plugins: [],
}
