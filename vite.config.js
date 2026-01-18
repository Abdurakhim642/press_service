import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/repository-name/',  // GitHub repo nomingiz bilan almashtiring
  plugins: [react(), tailwindcss(),],
})
