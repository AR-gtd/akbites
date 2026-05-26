import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // (or vue, etc., depending on your framework)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/akbites/', // <-- ADD THIS LINE
})