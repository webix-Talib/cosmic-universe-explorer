/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          900: '#06080f',
          800: '#0b1020',
          700: '#111b34',
          600: '#1b2a52',
          500: '#2b427a',
        },
        neon: {
          cyan: '#49f5ff',
          blue: '#2aa8ff',
          purple: '#8d5bff',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Rajdhani', 'Segoe UI', 'sans-serif'],
        body: ['Sora', 'Manrope', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(73, 245, 255, 0.25)',
        glass: '0 24px 60px rgba(3, 8, 24, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-4%, -6%, 0)' },
        },
        shoot: {
          '0%': { transform: 'translateX(0) translateY(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateX(320px) translateY(120px)', opacity: '0' },
        },
        warp: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '20%': { opacity: '0.9' },
          '100%': { transform: 'scale(1.2)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 10s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        drift: 'drift 25s linear infinite',
        shoot: 'shoot 3.4s ease-in infinite',
        warp: 'warp 1.2s ease-out',
      },
      backgroundImage: {
        nebula:
          'radial-gradient(circle at 20% 20%, rgba(73, 245, 255, 0.12), transparent 40%), radial-gradient(circle at 80% 10%, rgba(141, 91, 255, 0.18), transparent 35%), radial-gradient(circle at 40% 80%, rgba(42, 168, 255, 0.16), transparent 45%)',
      },
    },
  },
  plugins: [],
}
