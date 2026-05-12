import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#060810',
        surface: '#0d1117',
        surface2: '#131a24',
        surface3: '#1a2332',
        accent: '#00d4ff',
        accent2: '#7b5ea7',
        accent3: '#ff6b35',
        success: '#00e5a0',
        danger: '#ff4757',
        warning: '#ffc107',
        muted: '#6b7a8d',
        dim: '#3d4f63',
      },
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        pulse: 'pulse 1.5s infinite',
        wave: 'wave 0.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
