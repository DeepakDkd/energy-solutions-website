import react from '@vitejs/plugin-react'
import path from "node:path"
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(),tailwindcss()],
  resolve:{
    // Make the app and shared-ui use the same module instances.
    dedupe: ['react', 'react-dom', 'react-router-dom'],
    alias:{
      "@":path.resolve(import.meta.dirname,"./src"),
      "@shared":path.resolve(import.meta.dirname,"../shared-ui")
    },
  },
  server:{
    fs:{
      allow:[path.resolve(import.meta.dirname,"..")],
    }
  }
})
