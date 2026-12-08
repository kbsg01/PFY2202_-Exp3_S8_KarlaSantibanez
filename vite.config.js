import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Política de seguridad de contenido (CSP) para el sitio publicado. GitHub Pages no permite configurar
// cabeceras HTTP, por eso se agrega como <meta> solo en el build. Todo se carga desde el propio sitio
// (no hay scripts ni estilos de CDN, así que no se necesitan atributos SRI).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function cspEnBuild() {
  return {
    name: 'csp-en-build',
    apply: 'build',
    transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
  };
}

// Base relativa para que los recursos funcionen en GitHub Pages (https://<usuario>.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react(), cspEnBuild()],
  build: { target: ['es2020', 'chrome90', 'edge90', 'firefox90', 'safari14'] },
});
