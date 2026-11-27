# Deepak Bhardwaj | Advocate

A React and Vite demonstration of an advocate and chambers website. It includes a public-facing information architecture, fictional professional profiles and matters, educational articles, and a browser-only enquiry simulation.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

The development server prints the local preview URL. Run `npm run build` to create `dist/`, then `npm run preview` to serve that production build locally.

## Pages and features

- Home, About, Practice Areas, Legal Experience, Legal Insights, FAQs, Contact, three policy pages, and a branded 404.
- Eight practice areas, nine fictional matters, and six articles have detail URLs. The matter directory filters by practice area, court and year. Insights supports search, categories and pagination. FAQs supports search and categories.
- Contact includes telephone and demo email links, office details and a map placeholder. The enquiry form validates input and simulates a one-second request. Enquiry data stays in browser memory during form use. The service sends and persists nothing.
- The first-visit legal notice uses a native dialog. Acceptance lasts for the current tab session. Declining keeps the content inaccessible behind the notice.
- React Router handles routes. Framer Motion drives lightweight transitions, Lucide supplies icons, React Hook Form validates enquiries, React Hot Toast delivers feedback, and Swiper presents the home-page article preview.

## Files and content editing

| Location | Purpose |
| --- | --- |
| `src/data/` | Editable advocate details, navigation, practice areas, cases, articles, FAQ content, timeline, site copy, and policies |
| `src/components/` | Reusable JSX components with colocated CSS |
| `src/pages/` | Routable views with colocated CSS |
| `src/layouts/` | Shared header, footer and main content layout |
| `src/styles/` | Color, spacing and type tokens, reset, shared styles and responsive utilities |
| `src/routes/AppRoutes.jsx` | Lazy-loaded page entries |
| `src/config/siteConfig.js` | Demo mode and canonical URL configuration |
| `src/services/enquiryService.js` | Integration point for a future backend |
| `src/assets/images/` | Optimized local WebP images. All portraits and editorial photographs were generated for the demo. |

Update `advocateData.js` to change the chambers’ contact details. Replace demo portraits with approved images and update their captions and alternative text. Keep slugs unique within each content collection. If a published slug changes, add a redirect from the original URL.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Canonical site origin, used for canonical URLs, social metadata and sitemap generation |
| `VITE_DEMO_MODE` | Defaults to `true`. Set to `false` to hide fictional credentials, profiles, statistics, matter pages and outcomes, demo office details, and the simulated enquiry form. |
| `VITE_API_BASE_URL` | Reserved for a future backend. The current simulation has no network dependency. |

Vite bundles `VITE_` values into client-side code. Store any future credentials on the server.

## Netlify

The checked-in `netlify.toml` uses `npm run build`, serves `dist`, and rewrites client-side routes to `index.html`. Direct visits to unknown URLs show the branded in-app 404 through the Netlify SPA rewrite. Demo indexing is blocked in the HTML, Netlify headers and `robots.txt`. Set the actual site origin before running `npm run sitemap` to generate `public/sitemap.xml`. The sitemap excludes fictional matter URLs.

Before publication, replace the illustrative material with verified and approved content, review the site against applicable Bar Council of India requirements, and review the draft privacy policy, terms and disclaimer. Enable indexing and add structured data only once the published information has been reviewed and verified.
