import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import inertia from "@inertiajs/vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/css/app.css", "resources/js/app.jsx"],
            refresh: true,
        }),

        react(),
        inertia(),
        tailwindcss(),
    ],

    css: {
        preprocessorOptions: {
            scss: {
                // Bootstrap and the integrated AdminKit theme still use legacy Sass APIs.
                silenceDeprecations: [
                    "import",
                    "if-function",
                    "global-builtin",
                    "color-functions",
                ],
            },
        },
    },

    resolve: {
        alias: {
            "@admin": fileURLToPath(
                new URL("./resources/js/AdminKit", import.meta.url),
            ),
        },
    },

    server: {
        watch: {
            ignored: ["**/storage/framework/views/**"],
        },
    },
});
