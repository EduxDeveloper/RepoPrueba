import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Puerto especificado en la configuración de la API y CORS
    host: true,  // Permitir accesos por red local
  },
});
