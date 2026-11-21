# Dr. Ghazia Bushra — Gynaecology & Obstetrics

Landing page built with Next.js 15, React 19, Tailwind CSS 3, GSAP 3 (ScrollTrigger + SplitText) and Lenis smooth scrolling.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Editing content

Almost everything is in **`src/config/site.ts`**:

- `whatsappNumber` — WhatsApp number used by every booking button and the appointment form (international format, digits only, e.g. `923282138111`)
- `phoneDisplay` / `phoneHref` — phone number shown and used for call links
- `email`, `address`, `hours`
- `locations` — Sahiwal / Islamabad practice locations shown on the map
- `socials` — Instagram, YouTube and Facebook profile URLs (replace with the exact profile links)
- `showTestimonialsInProduction` — the reviews in `src/components/Testimonials.tsx` are samples; replace them with genuine, consented reviews before setting this to `true`

Services are listed in `src/config/services.ts`.
