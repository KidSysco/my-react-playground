import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; 

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,              // ← THIS is the key: listens on all interfaces (0.0.0.0)
    port: 5173,
    // Optional but often helps in Docker / WSL / macOS bind-mounts
    watch: {
      usePolling: true,      // Polls files instead of inotify/fs events
      interval: 1000,
    },
    // If you still see 0.0.0.0 in browser errors, try forcing this (less common now)
    // hmr: { host: 'localhost' },
  },
});
