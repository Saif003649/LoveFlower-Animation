# Love Flower

A client-side creative coding project for making a personalized flower from text. The main experience has two pages: a form at `index.html`, followed by the animated flower at `flower.html`. The flower output has no dedication or message panel.

## Contents

- [Features](#features)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Run the two-page project](#run-the-two-page-project)
- [Use the one-file edition](#use-the-one-file-edition)
- [Personalization and presets](#personalization-and-presets)
- [Privacy](#privacy)
- [Animation controls](#animation-controls)
- [GitHub Pages](#github-pages)
- [Troubleshooting](#troubleshooting)
- [Browser support](#browser-support)
- [Contributing](#contributing)
- [Attribution and license](#attribution-and-license)

## Features

- Romantic responsive input page with optional sender and recipient names, a love message, and four flower color presets.
- The selected message and names form every inscription in the flower text atlas.
- The original flower geometry, shaders, bloom timing, lighting, reflection, and camera movement are preserved.
- The main flower page shows the animation and a small **Back to Edit** link, without a dedication panel.
- An optional one-file edition starts with the same input form and shows only the flower after Generate.
- Fullscreen, replay, rotate, and zoom controls.
- No backend, database, authentication, or build step.

## Technology

- HTML, CSS, and JavaScript ES modules
- Existing bundled React, React Three Fiber, Three.js, GSAP, and shader renderer
- WebGL and browser session storage
- No package installation or external runtime assets

## Project structure

```text
LoveFlower/
|-- index.html                      # Main app page 1: personalization form
|-- flower.html                     # Main app page 2: flower only, with Back to Edit
|-- love-flower-standalone.html     # Optional single-file form-to-flower edition
|-- src/
|   |-- input.js                    # Validation and session handoff
|   |-- animation.js                # Original bundled animation renderer
|   |-- config.js                   # Defaults, palettes, and safe normalization
|   |-- styles.css                  # Personalization page styles
|   `-- flower.css                  # Full-screen flower page styles
|-- assets/
|   `-- screenshots/                # Empty until real screenshots are added
|-- README.md
`-- .gitignore
```

The main app has exactly two pages. The standalone file is an optional alternative that includes its own input and animation views in one HTML document.

## Run the two-page project

Prerequisites: Python 3 and a modern browser with WebGL enabled.

1. Open PowerShell in the project folder.
2. Start a local static server:

   ```powershell
   python -m http.server 8000
   ```

   If your Windows installation uses the Python launcher, use `py -m http.server 8000` instead.

3. Open `http://localhost:8000`.
4. Enter a message, optionally enter either name, choose a palette, and select **Generate Love Flower**.
5. Select **Back to Edit** to return to the form. Values are kept in the current tab session.
6. Stop the server with **Ctrl+C**.

Serve the main project over HTTP because it uses ES modules. No internet connection is needed for the bundled animation assets.

## Use the one-file edition

Open or tap `love-flower-standalone.html` in a current browser. It contains the form, presets, styles, fonts, renderer, and animation code in that one file. Choose **Generate Love Flower** to switch to the animation-only view. Use the browser Back action to return to the form. It does not need Python, a separate server, or other project files.

## Personalization and presets

- Your name and recipient name are optional, up to 24 characters each.
- The love message is required, defaults to `LOVE YOU`, and allows up to 48 characters.
- Rose, Orchid, Ruby, and Champagne preserve the renderer's original gradient stops and geometry.
- To adjust defaults or define another preset, edit `src/config.js`. `CONFIG` contains the fallback message and original rose palette; `COLOR_PRESETS` contains the selectable palettes.
- Text is rendered with canvas `fillText` and the dedication-free output does not insert user strings as HTML.

## Privacy

The main two-page flow uses `sessionStorage`, not `localStorage`; it does not send names to a server. The one-file edition includes a temporary URL-fragment handoff for browsers that restrict storage on local files, then replaces the fragment after reading it. No backend or database is used.

## Animation controls

| Input | Action |
| --- | --- |
| F | Toggle fullscreen |
| Double-click the flower | Toggle fullscreen |
| R | Replay the bloom |
| Mouse drag | Rotate |
| Mouse wheel | Zoom |
| Touch drag and pinch | Rotate and zoom on touch devices |

## GitHub Pages

The main app is static and uses relative paths.

1. Push the project files to a GitHub repository.
2. Open **Settings > Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and the `/ (root)` folder, then save.
5. Open the URL GitHub Pages provides.

Keep both main HTML files and the `src` folder together at repository root. The standalone HTML can also be committed and opened directly.

## Troubleshooting

- **Blank flower:** Use a recent browser with WebGL enabled; the renderer has no 2D fallback.
- **Main app modules fail:** Start the server in the project root and visit `http://localhost:8000`.
- **Standalone does not show the flower after Generate:** Make sure the browser supports JavaScript modules and allows same-file navigation. The form passes its payload in a temporary URL fragment as a local-file fallback.
- **Flower takes time to start:** The browser creates the text atlas and geometry before the bloom begins.
- **Fullscreen unavailable on mobile:** Mobile browser support varies. Touch drag and pinch still control the flower.

## Browser support

Use a current Chrome, Edge, Firefox, or Safari release with JavaScript modules and WebGL enabled. Performance depends on the device GPU. The standalone edition uses inline modules and embedded assets; mobile browsers may apply their own restrictions to locally opened files.

## Contributing

Keep changes focused and preserve the original renderer unless a visual change is intentional. Check JavaScript syntax and exercise the personalization-to-flower handoff. Do not add screenshots unless they come from a real run.

## Attribution and license

The underlying animation was created by **Arpita Tech AI**. Third-party copyright and license notices remain in `src/animation.js` and in the bundled standalone file, including the notices for included libraries and GSAP.

No project-wide `LICENSE` file is included because a compatible repository-wide license for the original bundle could not be confirmed. Review the retained third-party notices and obtain any permissions needed before redistributing the bundled code.
