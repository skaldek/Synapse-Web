// @ts-check
import {defineConfig} from 'astro/config';

// https://astro.build/config
export default defineConfig({
    prefetch: true,
    i18n: {
        locales: ["ru", "en"],
        defaultLocale: "ru",
    }
});
