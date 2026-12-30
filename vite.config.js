import {defineConfig} from 'vite';
import legacy from '@vitejs/plugin-legacy';
export default defineConfig({plugins:[legacy({targets:['defaults','Safari >= 10','iOS >= 10','Chrome >= 49','Android >= 5'],modernPolyfills:true})]});
