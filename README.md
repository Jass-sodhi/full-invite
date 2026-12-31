# Jaspreet & Himanshi wedding invitation

## Publish on GitHub Pages
1. Extract this ZIP. Upload `index.html`, `.nojekyll`, and the entire `assets` folder to the **root** of your GitHub repository. Do not upload only the HTML.
2. In GitHub: **Settings > Pages > Build and deployment > Deploy from a branch**. Select `main` and `/(root)`, then Save.
3. Visit the Pages URL shown in Settings > Pages. Test from an iPhone, Android, and a WhatsApp message link.

## Important
- The original opening animation, images, music, event links, family tabs, RSVP preview and WhatsApp send are preserved.
- Music cannot reliably start automatically on iOS, Android or WhatsApp browsers without a user gesture. Use the music button.
- WhatsApp RSVP opens a prefilled message; the guest must press **Send**.
- Google Sheets automatic RSVP recording is **not configured**: the original HTML contains an empty `SHEET_URL`. GitHub Pages alone cannot write to Sheets. A deployed Apps Script endpoint would be required.
- External Google Maps, Calendar, WhatsApp and Google Fonts links require an internet connection.
- Old browser compatibility is best-effort, not guaranteed for every version/device.
