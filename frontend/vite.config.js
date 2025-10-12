import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // CRITICAL CONFIGURATION:
  // Set the output directory for the optimized React build.
  // We place it in the 'static' folder inside the backend project root.
  build: {
    outDir: '../backend/static',
    emptyOutDir: true, // Clean the 'static' folder before each build
  },
});