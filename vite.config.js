import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./src', import.meta.url));
const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  base: isVercel ? '/' : '/Eduverse-React-Platform/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': src,
      // Official Animate UI core path -> local core (so `shadcn add @animate-ui/icons-lucide-*` files resolve).
      '@animate-ui/react/icons': src + '/components/animate-ui/icons/icon.jsx',
    },
  },
});