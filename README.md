# ORQEN — Yaman Obiedat

Static portfolio. Serve `dist/` with any static server. Run `node --check dist/app.js` after editing.

- Edit the twelve project records, featured order and character associations in `dist/app.js`. The numeric references are zero-based array positions. Keep the distinction between project contributions, course projects and system descriptions.
- Update the introduction, navigation and contact links in `dist/index.html`.
- The transparent team illustration uses four focusable links. The four crew illustrations share a 2×2 WebP sprite sheet, ordered BYTE, SCOUT, LENS, FLUX. Their transitions respect reduced motion.
- Check the character links, project directory, dialogs, email and social links on a phone and desktop before publishing.

The public GitHub Pages workflow in YAMANOE/yaman-portfolio-studio deploys dist from codex/portfolio. The hosted Sites copy has independent access settings.

## Interactive project scenes

The four illustrative scenes use Three.js, with a CPU rasterizer when WebGL 2 is unavailable. The static illustrations remain visible while loading. Drag sideways or use the arrow keys to rotate. Home or Reset restores orientation. Reduced motion starts playback paused. The models use illustrative data only.

The compiled script is committed for static hosting. To rebuild from this repository root run:

```sh
npm install --no-save --package-lock=false three@0.180.0 esbuild@0.25.11
npx --no-install esbuild src/scenes.js --bundle --minify --legal-comments=inline --outfile=dist/stage.js
```

Inter Tight and Three.js licenses are under dist/assets.

## Gallery and navigation

Project links use hashes such as `#project/pulga`. Selecting a project creates a history entry, Next replaces it, and Back returns to the originating list. Project cover art uses a 2×2 sheet in featured order. Agent motion responds to pointer position, with a global motion switch and local scene controls.

The globe uses a dot sample from Natural Earth land geometry distributed by world-atlas. The routes and pins are illustrative. Regenerate the sample with world-atlas 2 and topojson-client 3 installed using `node src/land.cjs > src/land.json` before rebuilding the scene bundle.

## Guided visit

Start at `#tour/1`. Each of four hypothetical decisions leads to an explanation and the corresponding case. The final stop is the contact screen. Answers stay in memory only. The chapter selector and left/right keys change scenes. Arrow keys on the canvas rotate the model. Each project linked from the tour returns to its chapter through Back.
