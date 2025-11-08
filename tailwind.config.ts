import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class', // Habilitar dark mode por clase
  theme: {
    extend: {
      colors: {
        // Colores base para un look moderno y de salud
        'primary-blue': 'var(--primary-blue)',
        'secondary-blue': 'var(--secondary-blue)',
        'accent-green': 'var(--accent-green)',
        'base-light': 'var(--base-light)',
        'base-dark': 'var(--base-dark)',
        // Colores de fondo/texto
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'card-bg': 'var(--card-bg)', // Nuevo para contenedores internos
      },
      spacing: {
        "1/6": "16.666667%",
        "1/8": "12.5%",
      },
    },
  },
  plugins: [],
} satisfies Config;
