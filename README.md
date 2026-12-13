# ORQEN — Yaman Obiedat

[Open ORQEN](https://yamanoe.github.io/) · [GitHub](https://github.com/YAMANOE) · [LinkedIn](https://www.linkedin.com/in/yaman-obiedat)

Static portfolio. Serve `dist/` with any static server. Check both `dist/app.js` and `dist/story.js` with `node --check` after editing.

- Edit the twelve project records, featured order and character associations in `dist/app.js`. The numeric references are zero-based array positions. Keep the distinction between project contributions, course projects and system descriptions.
- Update the introduction, navigation and contact links in `dist/index.html`.
- The opening and closing portraits use assets/team.webp as one group with four agent hotspots. The central character and its badge link to Yaman’s LinkedIn profile. The SVG overlays in dist/faces.js register to the portrait at 820 units. Keep the portrait intact. Only the transition to a project uses the individual agents.webp sprites.
- Check the character links, project directory, dialogs, email and social links on a phone and desktop before publishing.

The live site is served from the main branch of [YAMANOE.github.io](https://github.com/YAMANOE/YAMANOE.github.io). Publish the static files in dist to that repository’s root, retaining its redirects and sitemap.

## Scroll stories

Select a character or open its project URL. Vertical scrolling controls the story in either direction. No play button is required. A sticky stage sits above the text on phones and beside it on wider displays. A tap on the model reveals an optional observation. Pause switches to a still pose for each chapter. Below the illustrated case, the engineering notes use the existing project contribution and tags.

| Character | Story URL | Sample question |
| --- | --- | --- |
| SCOUT | [Pulga](https://yamanoe.github.io/#project/pulga) | Is the road open? |
| FLUX | [VOC-360](https://yamanoe.github.io/#project/voc-360) | Do three reports describe one outage? |
| LENS | [Aerial Traffic Analysis](https://yamanoe.github.io/#project/aerial-traffic-analysis) | How many crossings appear in 18 frames? |
| BYTE | [Moodle](https://yamanoe.github.io/#project/moodle-people-enrolment) | Does a retry double the watch time? |

All sample messages, timings, counts and outcomes are fictional. Keep the examples separate from the author's project contributions in `dist/app.js`. Edit the four stories and the layout in `dist/story.js` and `dist/story.css`. Their order matches the featured projects. The reader interpolates between section centers in the scrolling dialog and shares a single stage with the short tour. `src/scenes.js` drives the camera and poses, while `src/chapters.js` assembles the additional scenery and reports. Rebuild the bundle after edits to these files or to the software renderer.

When testing, scroll from the first scene to the report and back, jump to the end, follow a related link, and reopen the tour. Check that the active label and model match after rapid scrolling, a window resize and switching motion off.

## Interactive project scenes

The four illustrative scenes use Three.js, with a CPU rasterizer when WebGL 2 is unavailable. The static illustrations remain visible while loading. Drag sideways or use the arrow keys to rotate. In the guided tour, Home or Reset restores orientation. Reduced motion starts playback paused. The models use illustrative data only.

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

Start at `#tour/1` or `?tour=1`. The stages are SCOUT, FLUX, LENS, BYTE, and Yaman. Scroll, use chapter links, or press Left and Right outside the canvas. Each project linked from the tour returns to its chapter through Back. The desktop stage remains pinned while the chapter text scrolls. Narrow layouts keep the stage in the active chapter.

Scroll partway through a stop to reveal the sample result. To explore another example, click a robot or a prop in the 3D view. SCOUT turns to Amman when tapped. Dragging the globe rotates it and tapping its surface selects the nearest of eight sample cities. FLUX routes the selected letter. LENS follows the selected vehicle to the counting line. BYTE processes a duplicate watch event once. These are fictional demonstrations. Findings and visited missions are local to the current page. Replay clears the tour.

The 3D canvas accepts Enter or Space to step through objects, arrows to turn and Home to reset. With motion paused, interactions reveal their final state directly. Scenes resume their idle work after the action while the example remains readable. Run node --check on dist/faces.js, dist/app.js and the rebuilt dist/stage.js before publishing.
