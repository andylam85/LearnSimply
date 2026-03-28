import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// LearnSimply — deployed to /Tic-tac-toe/
export default defineConfig({
  plugins: [react()],
  base: '/Tic-tac-toe/',
})
