import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    // Inline every asset (including the resume PDF) so one HTML file works on its own
    assetsInlineLimit: () => true,
  },
})
