import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { viteSingleFile } from 'vite-plugin-singlefile';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile({
      overrideConfig: {
        base: mode === 'production' ? '/test/' : '/',
      },
    }),
  ],
  // Use '/test/' base path for production builds (GCS bucket subfolder)
  // Use '/' for development server
  base: mode === 'production' ? '/test/' : '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}));
