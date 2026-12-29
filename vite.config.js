import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins:[react()],
  build:{target:'es2022',sourcemap:false,rollupOptions:{output:{manualChunks:{react:['react','react-dom','react-router-dom'],state:['zustand'],i18n:['i18next','react-i18next']}}}},
  server:{host:'0.0.0.0'},preview:{host:'0.0.0.0'}
});