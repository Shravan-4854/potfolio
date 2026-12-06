import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built site work on any host or sub-folder (Vercel, Netlify, GitHub Pages).
export default defineConfig({ base: './', plugins: [react()] })
