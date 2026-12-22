import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// One HTML entry per page: the home page and each case study
export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, 'index.html'),
                bookClub: resolve(import.meta.dirname, 'projects/book-club/index.html'),
                rescapeAi: resolve(import.meta.dirname, 'projects/rescape-ai/index.html'),
                projects: resolve(import.meta.dirname, 'projects/index.html'),
                notFound: resolve(import.meta.dirname, '404.html'),
            },
        },
    },
})
