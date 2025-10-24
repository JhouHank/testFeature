import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import ViteRestart from 'vite-plugin-restart';
import { vitePluginFakeServer } from 'vite-plugin-fake-server';

export default defineConfig({
  plugins: [vue(), tailwindcss(), vitePluginFakeServer(), ViteRestart()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
