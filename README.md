# THE-PARADISE

**Aaya Sher Reveal** is an independent, unofficial cinematic fan-page experiment. Its interactive canvas reveals a second image beneath a dark overlay as the visitor moves the pointer or touches the scene.

## Experience

- Pointer and touch-driven scratch/reveal interaction.
- Cinematic typography, responsive layout and a glowing animated trail.
- Optional background audio initiated by user interaction, subject to browser autoplay behavior.
- Standalone HTML, CSS and JavaScript reveal logic, with optional Vite development tooling.

## Run locally

The application is in the [`paradise-movie-reveal/`](paradise-movie-reveal/) folder, not the repository root.

For a simple local preview, install Python 3 and run:

```bash
cd paradise-movie-reveal
python -m http.server 8000
```

Open **http://localhost:8000**. Move the pointer or drag across the reveal area. Audio is optional; only use an authorized audio file.

Alternatively, install Node.js and npm:

```bash
cd paradise-movie-reveal
npm install
npm run dev
```

Open the URL printed by Vite. The package defines port 3000. The current canvas experience is implemented in `index.html`; the adjacent React/Vite scaffold is not required for the Python preview.

## Files

| Path inside the application folder | Purpose |
| --- | --- |
| `index.html` | Canvas rendering, interface, interaction and audio control |
| `bg1.jpg`, `bg2.jpg` | Referenced image layers |
| `background.mp3` | Referenced optional audio asset |
| `package.json`, `vite.config.ts` | Optional Vite toolchain |
| `src/` | React scaffold and styling |
| `README.md` | Original project notes |

Use your **own original or correctly licensed** replacement images and audio in the referenced paths; a file's availability online does not establish reuse permission.

## Validation checklist

- Load the page from localhost and inspect the browser console.
- Check that both image layers load, pointer and touch reveal work, and resizing preserves the layout.
- Check audio behavior only with authorized media.
- Optional toolchain: `npm run lint` and `npm run build`. If using a built output, verify that required local assets are present and accessible before deployment.

Source and file paths were inspected; the live browser, build and audio have not been tested as part of this documentation review.

## Status and rights

This is an experimental fan project, not an official project of the film, performers, studio or production team. Film names, images, audio and related assets belong to their respective rights holders. No license or redistribution rights for the existing media have been verified. Do not reuse or distribute third-party assets without authorization. Repository visibility does not establish any license.
