import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/v3-boards-design-planning/',
  plugins: [
    react({
      // Exclude generated LD components from Fast Refresh — they are read-only
      exclude: /src\/components\/ld\/.*/,
    }),
  ],
  server: {
    strictPort: false,
  },
});
