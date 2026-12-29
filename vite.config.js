import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

const defaultSiteUrl='https://kfc-uganda-web.netlify.app';

export default defineConfig(({mode})=>{
 const env=loadEnv(mode,process.cwd(),'VITE_');
 const siteUrl=(env.VITE_SITE_URL||defaultSiteUrl).replace(/\/+$/,'');
 const robotsDirective=env.VITE_SITE_INDEXABLE==='true'?'index,follow':'noindex,nofollow';

 return {
  plugins:[
   react(),
   {
    name:'kfc-site-document-metadata',
    transformIndexHtml(html){
     return html
      .replaceAll('__KFC_SITE_URL__',siteUrl)
      .replaceAll('__KFC_ROBOTS_DIRECTIVE__',robotsDirective);
    }
   }
  ],
  build:{
   target:'es2022',
   sourcemap:false
  },
  server:{host:'0.0.0.0'},
  preview:{host:'0.0.0.0'}
 };
});
