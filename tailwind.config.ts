import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'var(--background-1)',
          2: 'var(--background-2)',
          3: 'var(--background-3)',
          4: 'var(--background-4)',
          5: 'var(--background-5)',
          6: 'var(--background-6)',
        },
        foreground: {
          DEFAULT: 'var(--accent-1)',
          2: 'var(--accent-2)',
        },
        text: {
          DEFAULT: 'var(--text-1)',
          2: 'var(--text-2)',
          3: 'var(--text-3)',
          4: 'var(--text-4)',
          5: 'var(--text-5)',
          6: 'var(--text-6)',
        },
        card: {
          DEFAULT: 'var(--accent-1)',
          2: 'var(--background-3)',
          foreground: 'var(--text-1)',
          foreground2: 'var(--text-2)',
        },
        primary: {
          DEFAULT: 'var(--background-2)',
          foreground: 'var(--text-1)',
        },
        secondary: {
          DEFAULT: 'var(--background-3)',
          foreground: 'var(--text-2)',
        },
        muted: {
          DEFAULT: 'var(--accent-2)',
          foreground: 'var(--text-3)',
        },
        accent: {
          DEFAULT: 'var(--background-1)',
          foreground: 'var(--text-1)',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'var(--background-3)',
        input: 'var(--text-2)',
        ring: 'var(--text-6)',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '4rem',
      },
      fontFamily: {
        nunito: 'var(--font-nunito)',
        worksans: 'var(--font-work-sans)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
