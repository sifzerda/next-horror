/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "surface-hover": "var(--surface-hover)",
        "theme-border": "var(--line)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-fill": "var(--accent-fill)",
        minty: '#cefff4',
        lred: '#f02652',
        midblue: '#006eff',
        boldpurple: '#4845fd', 
        borderblue: '#062c4c',
      },
      fontFamily: {
        'amatic-sc': ['var(--font-amatic-sc)', 'cursive'],
        'source-code-pro': ['var(--font-source-code-pro)', 'monospace'],
        'rubik': ['var(--font-rubik)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;