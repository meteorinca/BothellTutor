# Aurora Tutor Booking

Interactive tutoring slot picker inspired by the provided aesthetic. The page blends a bespoke calendar, animated cards, and a dark/light toggle so clients can quickly grab an available time.

## Features
- Custom calendar with Monday-first layout, month navigation, and availability highlights.
- Slot chooser that adapts to session type, shows a same-day summary, and guards against past dates.
- Dark/light theme toggle with system preference detection and persistence.
- Responsive layout that reflows to a single column on mobile and keeps tap targets comfortable.
- Animated glassmorphism styling with gradient glows, accent cards, and subtle hover states.
- Informational panels for tutor bio, resources, and testimonials to add credibility.

## Quick Start
1. Open `index.html` in a modern browser. No build step or server required.
2. Pick a date with availability, choose a time, and click **Book** to simulate a booking confirmation.
3. Toggle the theme button in the header to switch between dark and light modes.

## Project Structure
- `index.html` – Page markup and component structure.
- `style.css` – Theme variables, layout system, animations, and responsive rules.
- `script.js` – Calendar generation, slot selection logic, theming, and small UX helpers.

## Customization
- **Availability:** In `script.js`, edit `buildAvailability()` or replace it with your own data source. Keys use `YYYY-MM-DD` (e.g., `2024-05-04`) and values are arrays of time strings.
- **Session types:** Update the `<select id="session-type">` options in `index.html`.
- **Branding:** Swap the header text, avatar image URL, and color variables in `style.css` to match your brand.
- **Copy:** Update the about, resources, and testimonial text blocks directly in `index.html`.

## Behavior Details
- Past dates are disabled; Sundays are marked unavailable by default in `buildAvailability()`.
- The first available upcoming date auto-selects on load. Changing the date resets the chosen slot.
- Theme preference is stored in `localStorage` and aligns with `prefers-color-scheme` for first-time visitors.
- The layout switches to a single column below ~1080px and tightens spacing below ~720px.

## Tech Notes
- Uses system-safe web technologies only (HTML, CSS, vanilla JS) and Google Fonts (Manrope + Space Grotesk).
- No external dependencies or build tools; suitable for static hosting (e.g., GitHub Pages, Netlify Drop).

## Future Enhancements (ideas)
- Connect to a real backend or calendar API (e.g., Google Calendar/Microsoft Graph) for live availability.
- Add timezone selection and localization for labels and time formatting.
- Persist slots per service type and surface duration hints per option.
- Integrate form capture for name/email and push to a CRM or Zapier webhook.
