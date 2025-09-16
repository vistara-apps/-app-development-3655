/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 10%, 98%)',
        accent: 'hsl(130, 70%, 55%)',
        primary: 'hsl(210, 90%, 50%)',
        surface: 'hsl(220, 10%, 100%)',
        'text-primary': 'hsl(220, 15%, 20%)',
        'text-secondary': 'hsl(220, 10%, 40%)',
        dark: {
          bg: 'hsl(220, 15%, 8%)',
          surface: 'hsl(220, 12%, 12%)',
          'surface-alt': 'hsl(220, 10%, 16%)',
          'text-primary': 'hsl(220, 10%, 90%)',
          'text-secondary': 'hsl(220, 8%, 65%)',
        }
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.08)',
        'card-dark': '0 4px 12px hsla(220, 10%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.25, 0.8, 0.25, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}