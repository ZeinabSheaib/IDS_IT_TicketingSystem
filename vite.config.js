<<<<<<< HEAD
=======
<<<<<<< HEAD
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
            fonts: [
                bunny('Instrument Sans', {
                    weights: [400, 500, 600],
                }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
=======
>>>>>>> 522ba6b765b6a8ffc9d288057cc51166e469ecf0
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
<<<<<<< HEAD
=======
>>>>>>> 8482fca5a8e5915c8f243f191476f8caad856a4a
>>>>>>> 522ba6b765b6a8ffc9d288057cc51166e469ecf0
