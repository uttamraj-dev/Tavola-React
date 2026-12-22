# Tavola

Explore an Italian menu with prices and allergen information. Choose a date, time and party size to preview a table reservation.

![Tavola desktop preview](./preview.jpg)

**React 19 · Tailwind CSS 4 · Vite 7**

This is an interactive frontend demo. It does not send reservations, place orders or process payments.

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/uttamraj-dev/Tavola-React.git
cd Tavola-React
npm ci
npm run dev
```

## Customize

- [App.jsx](src/App.jsx) contains the layout and interaction logic.
- [data.js](src/data.js) holds the listings, prices and image references.
- [index.css](src/index.css) defines typography and responsive styles.
- [public](public/) contains the photos, DM Sans font and its license.

## Production build

Run `npm run build` and then `npm run preview` to test the output locally. For Netlify, the included configuration builds the site and publishes `dist/`.
