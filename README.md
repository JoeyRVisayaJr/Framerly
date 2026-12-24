# Framerly: batch photo frame tool for event photography

Framerly puts one branded frame on hundreds of event photos at once. Upload a
PNG frame, drop in a folder of photos, check the results in a grid, and download
everything as a ZIP. It runs in your browser, so there is nothing to install and
framing uploads nothing.

**[Try Framerly in your browser](https://framerly-bay.vercel.app)**

![Framerly Visual Grid showing eight event Pictures inside the same branded Frame, with Crop Mode and ZIP export controls](docs/images/visual-grid.png)

## Features

- **Batch framing:** drop a whole event folder, including subfolders, and apply
  one Frame to every Picture.
- **Aperture detection:** Framerly finds the transparent area of your PNG Frame.
  You can also set the Aperture by hand.
- **Auto-Centering:** Pictures are centered on faces in browsers that support
  face detection, and on the middle of the Picture everywhere else.
- **Two Crop Modes:** Crop to Fill, or Fit with Blurred Background.
- **Manual adjustments:** pan, zoom, and rotate any single Picture.
- **HEIC support:** iPhone HEIC and HEIF files convert in the browser, alongside
  JPG, PNG, and WebP.
- **ZIP export:** save as JPEG or lossless PNG at the Frame's full size, named
  after the original files. JPEG export can keep EXIF metadata.
- **Frame presets:** your Frames are saved in the browser for the next event.

## How it works

1. Upload a PNG Frame with a transparent area.
2. Drop a folder of Pictures, or choose files.
3. Review the Visual Grid and adjust any Picture that needs it.
4. Export the Batch as a ZIP, or download one Framed Picture.

## Privacy

Decoding, framing, and ZIP packaging all happen on your computer. Your original
Pictures are never uploaded, and you do not need an Account to frame or export.

## Getting started

You need npm and Node.js `^20.19.0` or `>=22.12.0`.

```bash
git clone https://github.com/JoeyRVisayaJr/Framerly.git
cd Framerly
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Typecheck and build for production |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the unit and integration tests |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run test:e2e` | Run the browser tests (first run `npx playwright install chromium`) |
| `npm run typecheck` | Typecheck without building |
| `npm run check:guards` | Check typography and domain language |

## Project structure

```text
src/
  components/    React components
  hooks/         React state and workflow hooks
  lib/
    framing/     Aperture detection, Subject Detection, placement, rendering
    picture/     Decoding, HEIC conversion, EXIF, single Picture export
    batch/       Batch ingestion, Batch state, ZIP export and its Web Worker
    storage/     Saved Frames in IndexedDB
    hosted/      Optional sign-in through Supabase
e2e/             Playwright browser tests
docs/            Glossary, decision records, specs, and tickets
```

Built with React, TypeScript, Vite, Tailwind CSS, Web Workers, and JSZip.
Tested with Vitest and Playwright.

## Hosted Sharing (in development)

Hosted Sharing will let an Organizer publish a Batch and send a Share Link.
Only the sign-in code exists so far; publishing and Share Links are not built
yet. Progress is tracked in the
[Hosted Sharing spec](docs/issues/hosted-sharing/spec.md).

To work on it, copy `.env.example` to `.env` and fill in the two public Supabase
values. Without them the app runs without sign-in. Never put a Supabase secret
key in a `VITE_` variable, because those are compiled into the browser bundle.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and the
[glossary](docs/GLOSSARY.md) for the project's terms. Design decisions are in
[docs/adr](docs/adr). Enable the pre-commit guard once per clone:

```bash
git config core.hooksPath githooks
```
