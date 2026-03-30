import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        'primary-blue': '#3b82f6',
        'accent-cyan': '#06b6d4',
        'dark-bg': '#0a0e27',
        'dark-navy': '#111111',

        // Extended palette
        'emerald': {
          '50': '#f0fdf4',
          '100': '#dcfce7',
          '500': '#10b981',
          '900': '#065f46',
        },
        'amber': {
          '400': '#fbbf24',
          '500': '#f59e0b',
          '700': '#b45309',
        },
      },

      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },

      fontSize: {
        'body': '16px',
        'small': '14px',
        'overline': '13px',
      },

      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Space Grotesk', 'system-ui', 'sans-serif'],
        'mono': ['IBM Plex Mono', 'monospace'],
      },

      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },

      boxShadow: {
        'card': '0 8px 32px rgba(0,0,0,0.1)',
        'card-hover': '0 16px 48px rgba(59,130,246,0.15)',
        'sm': '0 2px 8px rgba(0,0,0,0.05)',
      },

      lineHeight: {
        'tight': '1.1',
        'snug': '1.4',
        'normal': '1.6',
        'relaxed': '1.8',
      },
    },
  },
  plugins: [],
}

export default config
