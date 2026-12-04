import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0a09',
        cream: '#faf6ee',
        champagne: '#d8bf8a',
        gold: '#b8955a',
        bone: '#efe8da',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.32em' },
    },
  },
  plugins: [],
};
export default config;
