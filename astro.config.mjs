// @ts-check
import {defineConfig} from 'astro/config';

import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
    site: "http://localhost:4321",
    prefetch: {
        prefetchAll: true
    },

    i18n: {
        locales: ["ru"],
        defaultLocale: "ru",
    },

    integrations: [
        starlight({
            disable404Route: true,
            routeMiddleware: "./src/starlightRouteMiddleware.ts",
            defaultLocale: "ru",
            title: {
                ru: "Документация",
                en: "Synapse Docs"
            }
        })
    ]
});