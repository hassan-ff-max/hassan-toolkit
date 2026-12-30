HASSAN TOOLKIT PWA

Files:
- index.html: main page
- style.css: extracted page styles
- script.js: original page JavaScript
- pwa.js: install prompt + service worker registration
- manifest.webmanifest: install metadata and app icons
- service-worker.js: app-shell caching for offline shell access
- icons/: PWA icons

DEPLOYMENT:
1. Upload the contents of this folder to the same folder/root of an HTTPS website.
2. Keep all filenames and folder paths unchanged.
3. Open the HTTPS URL in a supported browser (for example, Chrome on Android).
4. When the browser makes the app installable, the Install bar appears. Some browsers may show installation through their browser menu instead.

IMPORTANT:
- PWA installation requires HTTPS (localhost is allowed for testing).
- Browsers decide when to show the native install prompt; a website cannot force it to appear.
- Offline support caches the app shell. Features needing external services/internet still need a connection.
- External CDN fonts/icons and third-party tools may not work offline.
