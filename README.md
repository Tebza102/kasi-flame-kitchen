# Kasi Flame Kitchen Demo

Mobile-first one-page website demo for a township fast-food mobile kitchen. The site uses static content, local imagery, and working configurable WhatsApp/call links.

## Live client demo

https://kasi-flame-kitchen-demo.vercel.app

## Local setup

```powershell
npm install
npm run dev
```

`npm run dev` builds and serves the local demo at `http://127.0.0.1:5173`. This project uses preview mode for local development because the standard Vite HMR dependency optimizer cannot read package-adjacent files in the current restricted Windows workspace.

Production check:

```powershell
npm run lint
npm run build
npm run preview
```

For HMR-capable environments, `npm run dev:hmr` remains available.

## Deploy

The generated `dist` folder is compatible with Vercel, Netlify, Firebase Hosting, or any static host. For Vercel, import the repository and use:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Publishing is intentionally excluded from this demo build.

## Client customisation

Update all business information in `src/data/business.ts`:

- Replace the demo `phoneDisplay` and `phoneRaw` values.
- Replace the WhatsApp message, service area, address, map query, trading hours, menu items, prices, and social links.
- Replace testimonials with approved real customer reviews.

Brand and content:

- Replace the code-native temporary logo in `src/App.tsx` when a final logo is supplied.
- Replace local images in `public/images` while keeping the same names, or update their paths in the data/component files.
- Adjust colours and layout rules in `src/index.css`.
- Confirm all claims, pricing, hours, and location details before publishing.

## Client presentation checklist

- Confirm real phone/WhatsApp number.
- Confirm menu and special pricing.
- Confirm collection location and service area.
- Confirm trading hours.
- Supply approved logo, brand name, and social links.
- Supply or approve final food photography.
- Obtain permission to publish customer testimonials.
