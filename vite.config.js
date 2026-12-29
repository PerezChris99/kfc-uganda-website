import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

const defaultSiteUrl='https://kfc-uganda-web.pages.dev';

export default defineConfig(({mode})=>{
 const env=loadEnv(mode,process.cwd(),'VITE_');
 const siteUrl=(env.VITE_SITE_URL||defaultSiteUrl).replace(/\/+$/,'');
 const robotsDirective=env.VITE_SITE_INDEXABLE==='false'?'noindex,nofollow':'index,follow';

 return {
  plugins:[
   react(),
   {
    name:'kfc-pages-document-metadata',
    transformIndexHtml(html){
     return html
      .replaceAll('__KFC_SITE_URL__',siteUrl)
      .replaceAll('__KFC_ROBOTS_DIRECTIVE__',robotsDirective);
    }
   }
  ],
  build:{
   target:'es2022',
   sourcemap:false,
   rollupOptions:{output:{manualChunks:{
    react:['react','react-dom','react-router-dom'],
    state:['zustand'],
    i18n:['i18next','react-i18next']
   }}}
  },
  server:{host:'0.0.0.0'},
  preview:{host:'0.0.0.0'}
 };
});