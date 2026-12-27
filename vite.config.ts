import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  // Relative base works seamlessly on any GitHub Pages repo subpath
  // (e.g. /happy-birthday-mynna/ as well as /happy-birthday-my-darling/)
  base: command === 'build' ? './' : '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
}));
