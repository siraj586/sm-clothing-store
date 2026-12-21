# SM Clothing

A demo fashion store for men and women, built with React as a front-end portfolio project. It covers the full shopping flow, from browsing and search to a validated multi-step checkout, and works on phones and desktops in light and dark mode.

> This is a demo. Products, reviews and stats are samples, sign-in is simulated, and no orders or payments are processed.

![SM Clothing home page](docs/screenshots/home.png)

## Features

- **Browsing:** separate men's and women's collections, category filters, and sorting by price
- **Search:** suggestions that tolerate typos, plus recent and trending searches
- **Product pages:** image gallery with zoom, style options, and size selection
- **Cart and favorites:** saved in the browser, so they survive a page reload
- **Checkout:** four steps with field validation, discount codes, and free shipping over $50
- **Dark mode:** applied before the first paint, so the page doesn't flash white
- **Performance:** pages load on demand and product images load lazily
- **Scroll animation:** a pinned horizontal gallery, a parallax hero image and scroll-linked section titles with GSAP ScrollTrigger and SplitText
- **Interface animation:** page transitions, hover effects and the letter-by-letter headline with Framer Motion
- **Respectful motion:** scroll effects turn off for people who ask their device to reduce motion, and the gallery becomes a normal swipe on phones

## Screenshots

![Pinned Spring and Summer gallery moving sideways on scroll](docs/screenshots/gallery.png)

| Products | Product details |
|---|---|
| ![Product list with filters](docs/screenshots/products.png) | ![Product details page](docs/screenshots/product.png) |

| Checkout validation | Dark mode | Phone |
|---|---|---|
| ![Checkout showing field errors](docs/screenshots/checkout.png) | ![Product list in dark mode](docs/screenshots/dark.png) | ![Men's collection on a phone](docs/screenshots/mobile.png) |

## Colours

The site follows a 60-30-10 rule, set up in `tailwind.config.js`:

| Role | Light mode | Dark mode |
|---|---|---|
| Background (60%) | White `#ffffff` | Deep navy `#161a2e` |
| Text, navbar, cards (30%) | Navy `#292f52` | Navy `#292f52` with white text |
| Accent (10%) | Camel `#c8a165` | Camel `#c8a165` |

Camel is only for things people click or should notice: the main buttons, sale badges, cart counts, favourites and ratings. Buttons in camel keep navy text in both modes. Pink stays as a small touch in the women's section.

## Tech stack

- React 19 with Vite
- React Router
- Tailwind CSS
- GSAP and Framer Motion
- Vitest and ESLint

## Run it locally

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build in `dist` |
| `npm run preview` | Serves the production build locally |
| `npm test` | Runs the unit tests |
| `npm run lint` | Checks the code with ESLint |

## Try the demo

- **Discount codes:** `SM10`, `SAVE15`, `SM20`
- **Test card:** `4242 4242 4242 4242`, expiry `12/30`, CVV `123`
- **Sign-in:** any email and password work, so please don't use a real password

## Project structure

```text
src/
├── components/   Shared UI such as the navbar, hero and footer
├── context/      Cart, favorites and sign-in state
├── hooks/        Reusable scroll animation for section titles
├── lib/          GSAP setup and plugin registration
├── pages/        One file per route, loaded on demand
├── utils/        Checkout and category logic, with tests
└── assets/       Product photos and logos
```

Product pages build their catalog from the image folders in `src/assets`, so adding a WebP photo to a category folder adds it to the store. Prices, descriptions and categories live in one file, `src/utils/catalog.js`, which every page reads from.

## Deployment

The site is a static build that can be hosted on Netlify. `public/_redirects` sends every path to `index.html`, so opening or refreshing a page like `/men` works.

## Credits

Designed and developed by Siraj Masoud. Product photos are used for demonstration only, and several come from [Unsplash](https://unsplash.com).
