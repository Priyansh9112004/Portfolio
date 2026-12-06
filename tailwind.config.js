/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05070e',
        abyss: '#0a0f1d',
        obsidian: '#0a0f1d',
        elevated: '#11192e',
        deck: '#11192e',
        luminous: '#f8fafc',
        silver: '#cbd5e1',
        dim: '#7c8ba1',
        hairline: {
          DEFAULT: 'rgba(148, 163, 184, 0.16)',
          strong: 'rgba(248, 250, 252, 0.32)',
        },
        solar: {
          DEFAULT: '#38bdf8',
          dim: '#0284c7',
        },
        copper: {
          DEFAULT: '#38bdf8',
          dim: '#0284c7',
        },
        telemetry: '#38bdf8',
        crimson: {
          DEFAULT: '#f43f5e',
          soft: '#fb7185',
        },
        mint: '#34d399',
        prism: '#818cf8',
        emerald: {
          signal: '#10b981',
        },
        amber: {
          signal: '#f59e0b',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
