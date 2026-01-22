/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: { bg: '#1a1a1a', card: '#252525', accent: '#3b82f6' }
      }
    }
  },
  plugins: []
};
