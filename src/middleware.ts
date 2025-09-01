import {defineMiddleware} from "astro:middleware";

export const onRequest =
    defineMiddleware(async (context, next) => {
        const response = await next();
        if (response.headers.get("Cache-Control") == null)
        response.headers.set("Cache-Control", "public, max-age=300, s-maxage=3600");
        return response;
    });