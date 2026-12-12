# Polish Beauty Lounge

A static website for Polish Beauty Lounge, a ladies’ beauty lounge in Umm Al Quwain. Visitors can explore hair colour, nails and spa packages, find style inspiration and plan a visit.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services | `services.html` |
| Hair colour | `services/hair-colour.html` |
| Nails | `services/nails.html` |
| Spa packages | `services/spa-packages.html` |
| A visit, step by step | `a-visit-step-by-step.html` |
| Your lounge day | `your-lounge-day.html` |
| Style inspiration | `style-inspiration.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Static deployment on Vercel

Import the repository with **Other** as the framework preset. Use the repository root (`.`) for the project and its output. Leave both the install and build commands empty. Vercel serves the HTML, CSS, JavaScript, fonts and images directly. The QA scripts and documentation are excluded from deployment.

The current origin is `https://polish-beauty-lounge.vercel.app`. Home has the canonical path `/`. All other pages keep their `.html` paths. The custom `404.html` uses root-relative URLs at any depth. It has a `noindex` directive and is omitted from `sitemap.xml`.

### Changing the domain

From the repository root, run the following command with the new HTTP or HTTPS origin, then redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script reads the canonical URL in `index.html` and replaces the current origin in all root and service HTML files, including `404.html`, as well as `sitemap.xml`, `robots.txt` and this README. It preserves relative URLs and skips unchanged files.

## Mobile loading

Each photo has descriptive alt text, explicit `width` and `height`, and responsive WebP variants selected through `srcset` and `sizes`. Each hero image and its matching responsive preload use `fetchpriority="high"`. Images below the hero use `loading="lazy"` and `decoding="async"`.

The header and hero use Arapey Regular and Afacad Flux. Pages preload those two self-hosted WOFF2 files before `site.css`. Arapey Italic loads on demand for the step numerals and footer. All three faces use `font-display: swap`. The browser defers `site.js` until it has parsed the HTML.

## Before sharing

- The owner still needs to confirm **050 966 9393** for WhatsApp.
- Recheck the **4.6** rating on the live Google listing. It appears only in the closing section, without a review count.
- The images illustrate “Style inspiration”. They do not show the client’s work.
- Repeat the mobile Lighthouse checks on the live host.

## Local checks

Use Node.js, Chrome, Hallmark, the dependencies linked at `qa/node_modules`, and Python 3 with Pillow and NumPy. Run these commands from the repository root.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/lh.mjs
```

Each browser check starts and closes its own local server. Per-page mobile Lighthouse results go to `lighthouse/` with all 11 scores in `lighthouse-summary.md`. Generated reports and screenshots stay out of version control.
