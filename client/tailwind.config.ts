import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          black: '#000000',
          white: '#FFFFFF',
        },
        primary: '#111111',
        accent: '#276EF1',
        positive: '#1DB954',
        warning: '#F5A623',
        negative: '#E11900',
        backgroundPrimary: '#FFFFFF',
        backgroundSecondary: '#F6F6F6',
        backgroundTertiary: '#EEEEEE',
        contentPrimary: '#111111',
        contentSecondary: '#6B7280',
        contentTertiary: '#9CA3AF',
        borderOpaque: '#E5E7EB',
        borderTransparent: 'rgba(0,0,0,0.05)',
        borderInverse: '#000000',
        backgroundAccent: '#EDF4FF',
        backgroundNegative: '#FDE8E8',
        backgroundWarning: '#FFF4E5',
        backgroundPositive: '#E6F4EA',
        contentAccent: '#276EF1',
        contentNegative: '#E11900',
        contentWarning: '#F5A623',
        contentPositive: '#1DB954',
        borderAccent: '#276EF1',
        borderNegative: '#E11900',
        borderWarning: '#F5A623',
        borderPositive: '#1DB954',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '12px',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
      },
    },
  },
};

export default config;
