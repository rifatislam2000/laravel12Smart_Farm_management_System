
import "./bootstrap";

// AdminKit Theme + Bootstrap SCSS
import "./AdminKit/scss/app.scss";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";

createInertiaApp({
    pages: {
        path: "./Pages",
        extension: ".jsx",
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: "#166534",
    },
});
