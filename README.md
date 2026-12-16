# Travel frontend

The website of a small travel agency. Browse trips, hold seats for 15 minutes, then confirm them from the cart. Built with [Nuxt](https://nuxt.com) and [Tailwind CSS](https://tailwindcss.com).

**[travel-frontend-app.vercel.app](https://travel-frontend-app.vercel.app)**

![The home page, with the next trip to leave](docs/home.webp)

![A trip to Iceland with its booking form](docs/trip.webp)

![The cart, with two trips on hold](docs/cart.webp)

## Run it locally

Needs Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3100>.

## Where the trips come from

On its own, the website uses built-in demo trips and needs no backend. That is how the live site runs, so nothing there is really booked.

To use real data, start [travel-backend](https://github.com/Theofilos-Chamalis/travel-backend) and set its address:

```bash
cp .env.example .env   # NUXT_API_URL=http://localhost:3000
npm run dev
```

The browser only talks to this website, which passes requests on to the backend. The backend therefore needs no CORS setting for it, and its address stays private.

## Checks

```bash
npm run lint
npm run typecheck
npx playwright install chromium  # once
npm run test:e2e                 # with NUXT_API_URL set, runs against the backend
```

CI runs the browser tests twice: with the demo trips and with the real backend.

## Photos

The photos are from Wikimedia Commons, under Creative Commons licences. Authors and licences are listed on the [credits page](https://travel-frontend-app.vercel.app/credits).

## Licence

The code is under the [MIT licence](LICENSE). The photos keep their own Creative Commons licences, as listed on the credits page.
