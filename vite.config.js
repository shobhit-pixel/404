import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    base: '/404/',
    server: {
        port: 3000,
        open: false
    }
});
