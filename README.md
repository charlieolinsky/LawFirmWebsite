# Olinsky Law Firm website

The website for Olinsky Law Firm, P.C. at https://olinskylawfirm.com.

Version 2 is a static site built with [Astro](https://astro.build) and Tailwind CSS. It has no server and no database: every page is plain HTML built ahead of time and served free by GitHub Pages. The consultation form is delivered by email through Web3Forms.

**Where to change things:** see [UPDATING.md](UPDATING.md). It covers phone numbers, guides, FAQs, the form and going live.

## Run it locally

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev                 # http://localhost:4321, reloads as you edit
npm run build               # builds the site into dist/
npm run preview             # serves dist/ to check the build
npm run check:placeholders  # lists every "To confirm" note still in the site
```

## Layout

| Path | What it is |
| --- | --- |
| `src/config/site.ts` | Phone, text and email, address, hours, social links, form key, review link. One place for every repeated fact. |
| `src/content/guides/*.md` | The 8 practice-area pages and 3 in-depth guides, each with its own FAQ in the front matter. |
| `src/pages/` | Home, hub pages, About, FAQ, Contact, `/card`, `/review`, disclaimer and privacy. The file path is the URL. |
| `src/components/` | Header, footer, mobile call/text bar, FAQ list, cards, closing timeline. |
| `src/styles/global.css` | Colors, fonts and shared styles. |
| `public/` | Files copied as is: images, logos, favicons, robots.txt. |
| `BACKLOG.md` | Feature ideas for later. |
| `brand-assets/` | Full-size transparent logo files (monogram and full logo, dark and light) made from the firm's sticker artwork. |
| `.github/workflows/deploy.yml` | Builds every push and publishes `main` to GitHub Pages. |

The old single-page site (`index.html`, `css/`, `fonts/`, `images/`, `js/`) is left in place so the live site keeps working until the switch described in UPDATING.md. Delete those files after launch.
