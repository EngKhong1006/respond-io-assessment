import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built files work from any folder, such as GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] })
