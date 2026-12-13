# ORQEN — Yaman Obiedat

Static portfolio. Serve `dist/` with any static server. Run `node --check dist/app.js` after editing.

- Edit the twelve project records, featured order and character associations in `dist/app.js`. The numeric references are zero-based array positions. Keep the distinction between project contributions, course projects and system descriptions.
- Update the introduction, navigation and contact links in `dist/index.html`.
- The transparent team illustration uses four focusable buttons. The four project scenes share a 2×2 WebP sprite sheet, ordered BYTE, SCOUT, LENS, FLUX. Their transitions respect reduced motion.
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
