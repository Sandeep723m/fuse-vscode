# Shift Orbits • ShiftR8 landing page

Use Node 18 or later. No package installation is needed.

- `npm run dev` serves editable source at http://localhost:5173.
- `npm run check` checks routes, includes and assets.
- `npm run build` generates the static site in dist.
- `npm run preview` serves the build on the same port after stopping the development server.

## Add a section

Create an HTML fragment under `src/pages/shiftr8/sections/` and include it in `src/pages/shiftr8/layout.html` in the desired order.

```html
<!-- include: pages/shiftr8/sections/example.html -->
```

Use a unique section ID for anchor navigation. Add reusable fragments to `src/components/`. Shared typography, colors, buttons, navigation, section spacing and cards live in `src/styles/shift-orbits.css`. The renderer loads this file for every route. Keep product-specific styles in `src/styles/routes/shiftr8.css`.

```html
<section id="example" class="section">
  <div class="wrap split">
    <div><h2>Section heading</h2><p>Supporting copy</p></div>
    <div class="card"><a class="button" data-a="pickTrial" href="#start">Start free trial</a></div>
  </div>
</section>
```

The design reference is [Shift Orbits design system](docs/SHIFT_ORBITS_DESIGN_SYSTEM.md). The source HTML in docs is kept unchanged. The original Fuse files are design references, with their route list in docs/fuse-routes.json. Only src/routes.json controls active pages.

## Demo and launch

The dashboard, sales workflow and sample booking times are local examples. Reloading resets them. Edit prices and FORM_ENDPOINT at the top of `src/js/shiftr8.js`. Registration sends no data until a JSON POST endpoint is configured. Confirm pricing, data-handling claims and registration terms before publishing. The logo and Figtree are local, with the font license in public/assets/fonts. The two sales photos are AI-generated.

## Integration showcase

The eight logos illustrate possible integrations. Confirm availability before describing any connection as supported. The orbit illustration uses local SVGs from Iconify Logos (CC0) and the Outlook icon from vscode-icons (MIT, license in public/assets/images/integrations). Edit the tools in src/pages/shiftr8/sections/integrations.html and ring speeds in src/styles/routes/shiftr8.css.
