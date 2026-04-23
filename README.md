# USA Dance Erie Chapter 3032 — Website (v2)

A standalone multi-page website for USA Dance Chapter 3032, the Erie, PA ballroom, swing, and Latin dance community of Northwest Pennsylvania.

## What's in this build

14 HTML pages with a Schwab-inspired mega-menu navigation, built as a fully standalone brand (no links to the old usadanceerie.com site or the national USA Dance portal, except one single "Join or Renew" button on the membership page where it's functionally necessary).

```
usa-dance-erie/
├── index.html              Home
├── get-started.html        Beginner on-ramp
├── first-visit.html        What to expect on a first visit
├── faq.html                Frequently asked questions
├── about.html              Who we are, mission, venues
├── schedule.html           Calendar + recurring events
├── social-dances.html      Monthly social info
├── lessons.html            Group lesson info
├── workshops.html          Special workshop info
├── membership.html         Pricing ($15 promo / $35 standard) + benefits
├── registration.html       Class/event signup form
├── contact.html            Contact info + message form
├── announcements.html      Chapter news
├── gallery.html            Photo gallery (placeholders)
├── css/styles.css          Shared stylesheet with mega-menu
├── js/main.js              Mobile nav + mega-menu toggle
├── build.py                Regenerator — edit once, rebuild all 14
└── images/                 (Add photos and logo here)
```

## Navigation structure

Schwab-inspired: 5 top-level categories (each with a mega-menu) plus a "News" link and a gold "Register" CTA button on the far right.

- **Get Started** → New to Ballroom, What to Expect, FAQ, dance types, registration
- **Events & Schedule** → Calendar, Social Dances, Lessons, Workshops, Venues
- **Membership** → Overview, pricing, benefits, FAQ
- **About** → Chapter info, mission, venues, gallery, news, contact
- **News** → Simple link to announcements
- **Register** → Gold CTA button

Above the main header: a dark utility bar with the tagline, email, phone, and contact link.
Above that: a gold announcement banner highlighting the free lesson at every social.

## Running locally

Pure static HTML/CSS/JS. Open `index.html` in a browser, or for correct relative paths:

```bash
cd usa-dance-erie
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deployment

Any static host works, and most are free:
- **Netlify** (recommended) — drag the folder onto app.netlify.com. Free custom domain, free form handling.
- **GitHub Pages** — push to a repo, enable Pages.
- **Cloudflare Pages** — similar to Netlify.
- **Any web host** — FTP upload.

## Before going live

### 1. Google Calendar embed
On `schedule.html` there's a dashed placeholder block. To wire up:
1. Create a Google Calendar under the `dancing3032@gmail.com` account (call it "USA Dance Erie Events").
2. Google Calendar → Settings → your calendar → "Integrate calendar" → copy the `<iframe>` code.
3. Paste into the placeholder block in `schedule.html`.

Google Calendar auto-updates the embed whenever events are added — no site changes needed for future updates.

### 2. Form handler
Both forms POST to `https://formspree.io/f/your-form-id` as a placeholder.
- **Netlify Forms** (if hosting there): change form tag to `<form name="registration" method="POST" data-netlify="true">` — Netlify handles everything.
- **Formspree** (any host): sign up, create a form, replace `your-form-id` in `registration.html` and `contact.html`.
- **mailto fallback**: change `action` to `mailto:dancing3032@gmail.com`.

### 3. Logo
Replace the circular "3032" brand mark in the header with the real chapter logo. Edit the `HEADER` template in `build.py` and re-run `python3 build.py`.

### 4. Photos
Placeholder boxes are clearly labeled throughout. Drop images into `images/` and swap the `<div class="img-placeholder">` markup for `<img src="images/...">`. The CSS handles responsive sizing.

Priority shots:
- Group lesson in progress
- Social dance evening
- Workshop session
- A few members/instructors (with permission)
- 8–12 photos for the gallery page

### 5. Pricing confirmation
Lesson prices are marked `TBD` on `lessons.html`. The $15 promo / $35 standard membership pricing is already in place. Confirm with the board before launch.

### 6. Domain
Planning doc options: `usadanceerie3032.org`, `erieballroomdance.org`, or `usadanceerie.org`. Register and point DNS.

## Editing

### Small text changes
Edit the relevant `.html` file directly. Save. Deploy.

### Changes affecting multiple pages (header, nav, footer)
Everything shared lives in `build.py` — edit the `HEADER` or `FOOTER` templates there, then:
```bash
python3 build.py
```
All 14 pages regenerate instantly.

### Styling changes
Design tokens (colors, spacing, typography) are in the `:root` block at the top of `css/styles.css`. Change those to update the whole site's look in one place.

## Links to the old site / national org

This site is deliberately standalone. The only outbound link to usadance.org is a single "Join or Renew at USA Dance" button on the membership page, where it's functionally required (USA Dance processes all memberships through their national portal). There are zero links or references to the previous usadanceerie.com site.

## Tech notes

- No build step required beyond the optional `build.py`. Pages are self-contained static HTML.
- No external JS frameworks. One small `main.js` for the mobile menu and mega-menu toggle.
- Fonts loaded from Google Fonts (Inter + Playfair Display).
- Fully responsive: tested down to 375px mobile width.
- Accessible: semantic HTML, ARIA labels, keyboard-navigable nav.
- SEO basics: meta description and keywords on every page.
