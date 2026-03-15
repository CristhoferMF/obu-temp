import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import laravel from 'laravel-vite-plugin';
import path from 'path';
import { defineConfig } from 'vite';

const prefix = process.env.SERVER_ALIAS;

function prefixDeps(prefix?: string) {
    return {
        name: 'prefix-deps',
        closeBundle() {
            if (!prefix) {
                console.log('ℹ️ No prefix definido, no se toca __vite__mapDeps');
                return;
            }

            // Carpeta de salida del build
            const outDir = path.resolve(__dirname, 'public/build/assets');

            // Recorre todos los .js generados
            fs.readdirSync(outDir).forEach((file) => {
                if (file.endsWith('.js')) {
                    const fullPath = path.join(outDir, file);
                    const code = fs.readFileSync(fullPath, 'utf-8');

                    // reemplazar solo cuando empiece con "assets/"
                    const newCode = code.replace(/"assets\//g, `"build/assets/`);

                    if (newCode !== code) {
                        fs.writeFileSync(fullPath, newCode);
                        console.log(`✅ Prefijo aplicado en ${file}`);
                    }
                }
            });
        },
    };
}

export default defineConfig({
    base: prefix ? `/${prefix}` : '/',
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
        prefixDeps(prefix),
    ],
    esbuild: {
        jsx: 'automatic',
    },
});
