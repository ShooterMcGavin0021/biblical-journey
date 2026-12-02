# Biblical Journey — Essentials v0.1

A zero-dependency, local-first Bible study prototype. No API keys, server database, subscriptions, or build tools required. It starts with an empty journal; no personal notes are included.

## Test locally
Open index.html in a desktop browser. Some browsers restrict storage or scripts in local files; for a reliable installation, serve the folder through HTTPS (or localhost for development). A file preview inside iPad Files or ChatGPT may not execute the application.

## Publish for free on GitHub Pages
1. Create a free GitHub account at https://github.com/ if you don't have one.
2. Create a new **public** repository, e.g. `biblical-journey`. Keep your private notes and backups out of this repository. The app files will be public.
3. Extract the ZIP. Upload the files inside this folder to the root of the repository (`index.html`, `manifest.webmanifest`, `sw.js`, both PNG icons, and optionally this README).
4. In the repository, open Settings > Pages. Under Build and deployment, choose Deploy from a branch. Select `main` and `/ (root)`, then Save.
5. Use the published URL shown in Pages settings, typically `https://USERNAME.github.io/biblical-journey/`.
6. Open the published URL in Safari on iPad. Share > Add to Home Screen; enable Open as Web App if shown. Then open the new icon.

Official docs: https://docs.github.com/en/pages/quickstart

## Use
- Pick a section and create an entry. The app supports typed guided notes and separate freehand pages. For handwritten-only notes, skip the typed prompts and use the writing area.
- Use the pen or eraser and choose ink, width and page ruling. Pencil-only mode ignores finger drawing so you can scroll.
- Add continuation pages as needed. Search finds titles, references and typed notes, not handwriting.
- The NLT button opens the YouVersion Bible; select the exact passage there. No copyrighted Bible text is embedded.
- Settings > Export backup saves a JSON snapshot of all entries, handwriting, theme and reading progress. Restore backup replaces current data, after confirmation.
- Print / Save PDF uses the browser printing interface. Actual output varies by browser.

## Privacy and limitations
Notes are designed to stay in IndexedDB in the same browser and origin, with localStorage fallback. Nothing is uploaded by the app; external YouVersion links leave the app. Browser storage can be cleared, evicted, or unavailable; an HTML preview is not a safe primary journal. Export backups regularly, and keep them private (they are unencrypted). No accounts, cloud sync, authentication, OCR, sticker importing, or native PencilKit handwriting. Do not store sensitive information without accepting these limitations. A service worker is included for offline operation after installation on HTTPS; real-device testing is required.

## Validation performed
JavaScript syntax check and Chromium in-memory UI smoke test: creation, typed notes, mouse drawing, continuation pages, reopening in the same session, undo, 66-book tracker, theme changes, backup export and import, responsive mobile width. No JavaScript runtime errors during the smoke test. The sandbox blocked browser navigation to local URLs, so persistent storage across reloads, offline service worker, deployment, printing, and real Apple Pencil behavior have not been verified.
