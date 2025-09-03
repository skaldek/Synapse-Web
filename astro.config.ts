import {defineConfig} from 'astro/config';
import starlight from "@astrojs/starlight";
import {visualizer} from "rollup-plugin-visualizer";

export default defineConfig({
    site: "http://localhost:4321",
    prefetch: {
        prefetchAll: true
    },
    scopedStyleStrategy: "class",
    i18n: {
        locales: ["ru"],
        defaultLocale: "ru",
    },

    integrations: [],

    vite: {
        plugins: [
            visualizer({
                emitFile: true,
                filename: "stats.html",
            })
        ]
    }
});