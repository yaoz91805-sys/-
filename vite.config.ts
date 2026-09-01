import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({plugins:[react(),VitePWA({registerType:'autoUpdate',includeAssets:['icon.svg'],manifest:{name:'WorkBuddy 工作日',short_name:'WorkBuddy',description:'看见每一个工作日的消费',theme_color:'#f7f7f5',background_color:'#f7f7f5',display:'standalone',start_url:'/',scope:'/',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]}})]});
