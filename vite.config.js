import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/js/main.jsx',
                'resources/js/Api.jsx'
            ],
            refresh: true,
        }),
        react(),
    ],
    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     // Add this to proxy API requests to Laravel
    //     proxy: {
    //         '/api': {
    //             target: 'http://localhost:8000',
    //             changeOrigin: true,
    //             secure: false,
    //         },
    //     },
    // },
    // Remove appType: 'custom' or change it to 'spa'
    appType: 'spa',
});

// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: ['resources/js/main.jsx'],
//             refresh: true,
//         }),
//         react(),
//     ],
//     appType: 'custom',
// });
// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';
// import { resolve } from 'path'

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: ['resources/js/main.jsx'],
//             refresh: true,
//         }),
//         react(),
//     ],
//     root: resolve(__dirname),
//     publicDir: false,
//     build: {
//         manifest: true,
//         outDir: 'public/build',
//         rollupOptions: {
//             input: resolve(__dirname, 'resources/js/main.jsx'),
//         },
//     },
//     server: {
//         host: 'localhost',
//         port: 5173,
//         strictPort: true,
//         hmr: {
//             host: 'localhost',
//         },
//     },
//     // Prevent Vite from serving its own index.html
//     appType: 'custom',
// });

// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: ['resources/js/main.jsx'],
//             refresh: true,
//         }),
//         react(),
//     ],
//     build: {
//         rollupOptions: {
//             external: [
//                 'react',
//                 'react-dom',
//                 'react-scroll'
//             ],
//         },
//     },
//     optimizeDeps: {
//         include: ['react-scroll']
//     }
// });

// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';
// import { resolve } from 'path';

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: ['resources/js/app.js'], // Laravel expects this path
//             refresh: [
//                 'resources/views/**',
//                 'frontend/src/**', // Add your React files here for refresh
//             ],
//         }),
//         react(),
//     ],
//     // Point root to your Laravel project root
//     root: resolve(__dirname),
//     build: {
//         outDir: 'public/build',
//         manifest: true,
//         rollupOptions: {
//             input: resolve(__dirname, 'frontend/src/main.jsx'), // Your React entry
//         },
//     },
//     resolve: {
//         alias: {
//             '@': resolve(__dirname, 'frontend/src'), // Correct alias path
//         },
//     },
//     server: {
//         host: 'localhost',
//         port: 5173,
//     },
// });

// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';
// import { resolve } from 'path';

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: ['frontend/src/main.jsx'],
//             refresh: [
//                 'resources/views/**',
//                 'frontend/src/**',
//             ],
//         }),
//         react(),
//     ],
//     // Set root to frontend folder but build into Laravel public
//     root: resolve(__dirname, 'frontend'),
//     build: {
//         outDir: resolve(__dirname, 'public/build'),
//         manifest: true,
//         emptyOutDir: true,
//     },
//     resolve: {
//         alias: {
//             '@': resolve(__dirname, 'frontend/src'),
//         },
//     },
// });
// // import { defineConfig } from 'vite';
// // import laravel from 'laravel-vite-plugin';
// // import tailwindcss from '@tailwindcss/vite';

// // export default defineConfig({
// //   plugins: [
// //     laravel({
// //             input: ['resources/js/main.jsx'], // Make sure this points to your React entry
// //             refresh: true,
// //         }),
// //     react(),
// //   ],
// // })
