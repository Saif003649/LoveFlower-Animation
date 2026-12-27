# Love Flower

A full-screen creative coding animation of a blooming flower built from repeated text. The default inscription is **LOVE YOU**. The original flower geometry, bloom sequence, shaders, lighting, reflection, and camera movement are preserved.

## Table of contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation and local execution](#installation-and-local-execution)
- [Customize the message](#customize-the-message)
- [Add or change names](#add-or-change-names)
- [Customize colors and animation settings](#customize-colors-and-animation-settings)
- [Controls](#controls)
- [Screenshots](#screenshots)
- [GitHub Pages deployment](#github-pages-deployment)
- [Troubleshooting](#troubleshooting)
- [Browser compatibility](#browser-compatibility)
- [Contributing](#contributing)
- [Attribution and license](#attribution-and-license)

## Features

- Text forms the petals and other flower elements.
- Blooming, stem growth, camera movement, lighting, glossy reflection, and post-processing from the original animation.
- One configuration file for the message, optional names, flower palette, background, animation speed, and text size.
- Fullscreen, replay, rotate, and zoom controls.
- Static files only; no backend, account, database, build step, or runtime package installation.

## Technology stack

- HTML and CSS
- JavaScript ES modules
- Bundled React, React Three Fiber, Three.js, GSAP, and shader code from the existing animation
- WebGL in a modern browser

The animation dependencies are already bundled in `src/animation.js`; there is no `npm install` step.

## Project structure

```text
LoveFlower/
├── index.html
├── src/
│   ├── config.js          # Beginner-friendly settings
│   ├── animation.js       # Bundled renderer and original animation
│   └── styles.css         # Full-screen canvas layout
├── assets/
│   └── screenshots/
│       └── .gitkeep
├── README.md
└── .gitignore
```

## Prerequisites

- Windows 10/11 (or another desktop operating system)
- A recent Chrome, Edge, Firefox, or Safari release with WebGL enabled
- Python 3 available on PATH. On Windows, the Python launcher is usually `py`.

## Installation and local execution

1. Download or clone this project and open its folder in File Explorer.
2. Open PowerShell in the project folder. In File Explorer, use **Open in Terminal**, or run:

   ```powershell
   cd "D:\Project\MyProject\ASCII-Renderer\LoveFlower"
   ```

3. Start Python’s small local file server:

   ```powershell
   python -m http.server 8000
   ```

   If `python` is unavailable, try `py -m http.server 8000`.

4. Open [http://localhost:8000](http://localhost:8000) in your browser. The animation starts automatically.
5. When finished, return to PowerShell and press **Ctrl+C** to stop the server.

Serve the folder over HTTP instead of double-clicking `index.html`: browsers restrict JavaScript modules loaded from `file://` URLs. No internet connection is needed after the project files are present.

## Customize the message

Open `src/config.js` and edit `message`:

```js
message: "LOVE YOU",
```

For example:

```js
message: "YOU ARE MY SUNSHINE",
```

Save the file and refresh the browser. Each text inscription in the flower uses the configured message.

## Add or change names

Names are optional. Add one or more names to the `names` array:

```js
names: ["Mira", "Sam"],
showNames: true,
```

The flower alternates inscriptions such as `LOVE YOU · Mira` and `LOVE YOU · Sam`. To hide names while keeping the list for later, set:

```js
showNames: false,
```

The default is an empty names list, so no personal names appear until you add them.

## Customize colors and animation settings

All supported settings are in `src/config.js`:

| Setting | What it changes | Default |
| --- | --- | --- |
| `backgroundColor` | Scene and fog background | `#070306` |
| `animationSpeed` | Multiplier for the original bloom and camera timeline | `1` |
| `textSize` | Base font size used to make the text atlas | `84` |
| `colors.petal` | Main petal gradient, dark to light | Original six colors |
| `colors.innerPetal` | Inner petal gradient | Original four colors |
| `colors.edge` | Petal edge gradient | Original three colors |
| `colors.centre` | Flower center gradient | Original three colors |
| `colors.stem` | Stem gradient | Original three colors |
| `colors.leaf` | Leaf gradient | Original three colors |
| `colors.sepal` | Sepal gradient | Original two colors |

Color arrays replace the existing gradient colors in order. Keep the same number of color values in each group so every original gradient stop remains intact. Use CSS-style hex values, for example `"#ff6688"`. An animation speed of `1` preserves the original timing; larger values play faster and smaller values play slower. Refresh after changes.

## Controls

| Input | Action |
| --- | --- |
| **F** | Toggle fullscreen |
| **Double-click** | Toggle fullscreen |
| **R** | Replay the bloom animation |
| **Mouse drag** | Rotate the flower view |
| **Mouse wheel** | Zoom in or out |

## Screenshots

No screenshots are included yet. The `assets/screenshots/` folder is ready for genuine captures of the running project. Add an image there and link it in this section when one is available.

## GitHub Pages deployment

This is a static project and needs no build step.

1. Commit and push the project files to a GitHub repository.
2. On GitHub, open the repository’s **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the project (usually `main`) and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish, then use the URL shown in the Pages settings.

Keep `index.html` at the repository root. The relative `./src/...` paths work from a GitHub Pages project URL. The first published build and every later change can take a short while to become available.

## Troubleshooting

- **A blank or black view appears:** Confirm the local server is still running and open the page through `http://localhost:8000`, not a `file://` URL. Check that `src/animation.js` and `src/config.js` are present.
- **The browser reports a WebGL error:** Enable hardware acceleration and update the browser and graphics driver. The animation has no non-WebGL fallback.
- **The flower takes a while to appear:** The text atlas and flower geometry are prepared in the browser before the bloom begins. Keep the tab open during startup.
- **A configuration edit does not appear:** Save `src/config.js`, refresh the tab, and check for a spelling or comma error.
- **Port 8000 is busy:** Start the server on another port, such as `py -m http.server 8001`, then open `http://localhost:8001`.

## Browser compatibility

The project uses JavaScript modules, WebGL, and the Fullscreen API. Use a recent desktop browser with WebGL enabled. Fullscreen is available only when the browser allows it; press **Esc** to leave fullscreen. Performance depends on the device’s graphics hardware and browser.

## Contributing

Keep changes focused on the animation or its documented configuration. Preserve the existing flower geometry and animation behavior unless a change is intentional. Before submitting a change, check JavaScript syntax, test message/name options, and run the project locally in a WebGL-capable browser. Include real screenshots only when captured from the running project.

## Attribution and license

The underlying creative coding animation was created by **Arpita Tech AI**. Existing third-party copyright and license notices are retained in `src/animation.js`, including notices for the bundled libraries and GSAP.

No project-wide license is added: the original project did not provide a confirmed repository-level license, and the bundled third-party components have their own license terms. Review those notices and obtain any needed permissions before redistributing the bundled code.


