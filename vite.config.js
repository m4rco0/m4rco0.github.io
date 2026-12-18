import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// O site é publicado como user site em https://m4rco0.github.io/,
// então os assets ficam na raiz. Use BASE_PATH para previews em subpasta.
export default defineConfig({
  // eslint-disable-next-line no-undef
  base: process.env.BASE_PATH ?? '/',
  build: {
    // SVGs pequenos viram data URI e alguns quebram ao serem usados em <img>.
    assetsInlineLimit: 0,
  },
  plugins: [react()],
})
