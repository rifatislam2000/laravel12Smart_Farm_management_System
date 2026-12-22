# AdminKit React integration files for Smart Farm Management System

This folder is prepared from the uploaded AdminKit React 4.1.0 Free source. It is arranged under `resources/js/AdminKit/` for the Laravel 12 + React + Inertia project.

## Included

- AdminKit components (Bootstrap helpers, navbar, sidebar, charts, page components)
- Layout context and hooks
- AdminKit dashboard and auth layouts
- AdminKit SCSS theme, recolored to the Smart Farm green palette
- Demo data/configuration needed by included components
- Selected free image assets under `public/adminkit/img/`
- Inertia adaptations for Sidebar links, active URL state, and user menu

## Intentionally not copied

The standalone `src/main.tsx`, `src/app.tsx`, and `src/routes/` are not included because they bootstrap AdminKit's separate React Router application. This Laravel project uses Inertia routing instead.

## Vite alias required

Add the following alias to the existing `resolve.alias` object in `vite.config.js` (do not replace the whole Vite config):

```js
'@admin': fileURLToPath(new URL('./resources/js/AdminKit', import.meta.url)),
```

Also add this import to `resources/js/app.jsx` after importing `./bootstrap`:

```js
import './AdminKit/scss/app.scss';
```

Do not also import Bootstrap's CSS separately; the AdminKit SCSS entry already imports Bootstrap's SCSS and AdminKit's theme. Keep Bootstrap JavaScript only if the rest of the app needs it; AdminKit's own dropdown/offcanvas components manage their interactions in React.

## Admin layout use

Use `AdminLayout` from `@admin/layouts/admin-layout` as the persistent layout for Admin Inertia pages. The AdminKit sidebar items other than Dashboard are intentionally disabled until their React pages and Laravel routes are built.

## Assets

Image assets are stored under `public/adminkit/img/`. The adapted `asset()` helper generates `/adminkit/...` paths.

## License

The upstream AdminKit Free source is MIT licensed. See `LICENSE-ADMINKIT.txt`. Keep this notice with the copied source.
