# Cash Home Buyer Landing Page

A fast, conversion-focused landing page for a real estate investment company that buys houses directly from homeowners. Built for **Richardson Home Buyers** (Georgia) with plain HTML, CSS and JavaScript: no frameworks, no build step, no dependencies.

**[Live demo](https://getdealtwith.github.io/richardson-landing-page/)**

![Desktop screenshot](docs/screenshot.jpg)

## Why it exists

Seller leads for a wholesaling business come from ads, mailers and search. Every one of those channels ends on a landing page, and that page decides whether a motivated seller fills out a form or bounces. The page is built around that one job: turning a visit into a qualified lead with as little friction as possible.

## Features

- **Multi-step offer form.** The form has three short steps (property → situation → contact) with a progress bar and validation on each step. Asking for the address first and contact details last lifts completion rates compared with one long form.
- **Animated stat counters.** Numbers count up when they scroll into view, using `IntersectionObserver` and `requestAnimationFrame`.
- **Testimonial carousel.** Slides advance on their own, and you can also use the dot buttons; autoplay resets after a manual click.
- **Comparison table.** Selling direct and listing with an agent are set side by side, covering fees, timeline, repairs and certainty.
- **Accordion FAQ** that answers the common seller objections.
- **Scroll-reveal animations** and a sticky header that changes style once you scroll.
- **Responsive** from 320px phones to wide desktops. Click-to-call buttons appear on mobile.
- **Lightweight.** The site is about 900 lines across three files and loads instantly with no external JS.

## Tech

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS (custom properties, grid, flexbox, `clamp()` type scale) |
| Behavior | Vanilla JavaScript (ES6+) |
| Hosting | GitHub Pages |

## Run locally

```bash
git clone https://github.com/getdealtwith/richardson-landing-page.git
cd richardson-landing-page
open index.html   # or: python3 -m http.server
```

## Project structure

```
index.html   page markup and content
style.css    design system and layout
script.js    form steps, counters, carousel, FAQ, scroll effects
docs/        screenshots
```

## Roadmap

- Send form submissions to the CRM (Airtable) through a webhook, so leads trigger an instant text and call task
- Add LocalBusiness / RealEstateAgent schema markup for local SEO
- Add city-specific landing page variants for paid ad campaigns

## Note

The phone number, stats and testimonials on the page are placeholder content for the template.

---

Built by Stephen, owner of Richardson Home Buyers LLC.
