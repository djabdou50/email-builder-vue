import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
    plugins: [vue(), dts({ insertTypesEntry: true })],
    build: {
        lib: {
            entry: 'src/index.ts',
            name: 'EmailBuilderVue',
            // 👇 remove the hash
            fileName: (format) => `email-builder-vue.${format}.js`
        },
        rollupOptions: {
            external: ['vue'],
            output: {
                globals: { vue: 'Vue' },
                // 👇 disable chunk/asset hashes
                entryFileNames: `email-builder-vue.[format].js`,
                chunkFileNames: `[name].js`,
                assetFileNames: `[name][extname]`
            }
        },
        copyPublicDir: false
    },
    publicDir: 'src/assets'
})