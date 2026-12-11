import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// base: './' => caminhos relativos. Funciona no GitHub Pages
// com qualquer nome de repositório, sem precisar configurar nada.
export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    // "@/..." aponta para "src/..." (padrão shadcn: @/components/ui/...)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
