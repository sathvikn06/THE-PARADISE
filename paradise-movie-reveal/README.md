# Paradise — Aaya Sher Reveal

A premium, interactive cinematic reveal page for "Paradise" featuring Nani. This landing page is built as a single-file HTML application without external frameworks or build tools, showcasing an immersive "scratch-off" reveal effect driven by an HTML5 canvas.

## Features

- **Interactive Reveal Canvas:** Move your mouse or drag your finger across the screen to "scratch off" the dark cinematic overlay and the top image, revealing a glowing trail and the image underneath.
- **Cinematic Visuals:** Designed with a striking color palette of Deep Red (`#e50914`), Gold (`#d4af37`), and Pitch Black (`#04060c`), using elegant typography pairings (`Bangers`, `Luckiest Guy`, `Bebas Neue`, `Cormorant Garamond`).
- **Immersive Audio:** Autoplays an epic background trailer track upon user interaction to amplify the "Aaya Sher" dramatic mood.
- **Single-File Architecture:** Pure HTML, CSS, and Vanilla JavaScript—no build tools required.

## Setup Instructions

To get the application working with your custom assets, ensure the following files are present in the same directory as `index.html`:

1. **Background Image 1 (Base Layer):** 
   Download your preferred image from Pinterest and save it as `bg1.jpg` in the root folder.
2. **Background Image 2 (Top Layer):** 
   Download your second image from Pinterest and save it as `bg2.jpg` in the root folder.
3. **Background Audio:**
   Upload your trailer audio track to the root folder and save it as `background.mp3`.

## Usage

Simply open the `index.html` file in any modern web browser (e.g., Chrome, Firefox, Safari). Move your cursor across the screen to interact with the canvas and hear the background audio.

*Note: For the images to render correctly on the canvas without CORS issues when running locally, it is recommended to run this file via a local development server (like VS Code Live Server or python HTTP server).*
