# Himanshi & Jaspreet wedding invitation (React + legacy fallback)

Source: user-supplied updated HTML. Includes RSVP-to-WhatsApp, embedded music extracted as MP3, calendar links, directions, family tabs, countdown, petals and envelope.

## Deploy to Netlify
- Sign in to Netlify Drop and upload this project folder. Netlify detects Vite and builds it.
- Or locally: `npm install`, `npm run build`, upload the `dist` folder to Netlify Drop.
- The `_headers` file applies security headers on Netlify.

## Browser support
- Vite legacy plugin creates ES5-compatible bundles targeting iOS Safari 10+, Android 5+ Chrome/WebView variants and modern browsers. Actual hardware/browser testing is still required. Older than these targets: use `/legacy.html`, which serves the original HTML and plain JavaScript. It is not a guarantee on every ancient browser.
- HTML content fallback and a link to `/legacy.html` appear when the React bundle cannot run.
- Audio playback on iOS and Android requires user interaction. Audio is not guaranteed to autoplay.
- WhatsApp RSVP opens a prefilled message; guest must tap Send. No backend or stored guest data.
- No framework can guarantee every browser version. React is bundled into the build; visitors do not need React installed.

## Security
- CSP and security headers included for Netlify. The invitation is static, does not accept payments or store user data. Trusted local HTML is rendered through `dangerouslySetInnerHTML`, so never replace it with untrusted HTML. Test Netlify headers after deployment. Third-party fonts require connectivity.
- Original invitation JS is kept in `public/invitation-behavior.js` for fidelity. Original HTML fallback is `public/legacy.html`.
