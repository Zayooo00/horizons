import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // The variables keep the names they already have in Vercel.
  envPrefix: 'REACT_APP_',
  server: { port: 3000 },
  build: { outDir: 'build' },
});
