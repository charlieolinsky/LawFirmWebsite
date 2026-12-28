# How to update the site

A short guide for Charlie and Erica. Staff at the firm never need to edit the site; when something changes they tell one of you, and it is usually a single file edit.

Every edit can be made directly on GitHub (open the file, click the pencil, commit). Each commit to `main` rebuilds and publishes the site in about a minute.

## Where things live

| To change... | Edit |
| --- | --- |
| Phone, text number, email, address, hours, after-hours wording, service area | `src/config/site.ts` |
| Social links, Google review link, Web3Forms key, analytics token | `src/config/site.ts` |
| A practice-area page or guide, or its FAQ | `src/content/guides/<name>.md` (FAQ is in the `faqs:` list at the top) |
| General FAQ (fees, service area, after hours) | `src/pages/faq.astro` |
| Michele's bio and team | `src/pages/about.astro` |
| Home page sections | `src/pages/index.astro` |
| Real estate and estate planning overview cards | `src/pages/real-estate/index.astro`, `src/pages/estate-planning/index.astro` |
| Consultation form fields | `src/pages/contact.astro`; "What can we help with?" options are `helpTopics` in `site.ts` |
| Tap card page | `src/pages/card.astro` (website, Instagram and Facebook links first, then contact buttons; links and the vCard come from `site.ts`) |
| Disclaimer and privacy note | `src/pages/disclaimer.astro`, `src/pages/privacy.astro` |
| Colors | `src/styles/global.css` (`--color-brand-*`, `--color-wine-*`, `--color-ink-*`. The palette comment there lists the firm's brand colors.) |

### Adding a new guide

Copy an existing file in `src/content/guides/`, rename it (the file name becomes the URL), and edit the front matter:

- `kind: practice` puts it at `/real-estate/<name>/` or `/estate-planning/<name>/` (set by `area`).
- `kind: in-depth` puts it at `/guides/<name>/`; `signed: true` adds Michele's byline.
- `topic` picks which option the consultation form pre-selects.

It appears automatically on the hub page, the Guides page and in the sitemap.

## Placeholders

Anything still waiting on the client shows as a yellow **To confirm** note while `DRAFT = true` in `site.ts`. `npm run check:placeholders` lists them all with file and line.

Two things must be done before the site can go live. The deploy stops with a clear message if either is missing (`npm run check:launch` runs the same check):

1. The Web3Forms key is set (see "The form" below).
2. `DRAFT = false` in `src/config/site.ts`, which removes the draft banner and every yellow note.

The rest can be answered before or after launch. Until then the live site shows safe wording instead of a gap: fee questions say the fee is explained before anyone hires the firm, and the team section and Google review links stay hidden. A practice page can carry a note for the client in its `confirm:` line; delete the line once it's settled.

## The form

The consultation form posts to Web3Forms (free tier: 250 submissions a month), which emails each request to one inbox.

1. Go to web3forms.com, enter the receiving address (Michele's for v1, `info@` once the shared mailbox exists), and copy the access key from the email.
2. Paste it into `form.web3formsKey` in `site.ts`. The key is meant to be public.
3. Submit a test request from the live site.

After sending, visitors land on `/thanks/`.

## Tap cards and the review link

- Program the NFC cards (and any QR code) with `https://olinskylawfirm.com/card/`. It only opens once the new site is live. The page is left out of the menu, the sitemap and search results.
- The card only stores that address, so links on the page can change later without reprogramming cards.
- Use `https://olinskylawfirm.com/review/` on the closing-table card and in the closing email. Once `googleReviewUrl` is set it forwards straight to Google's review box, so the printed link never needs to change.

## Going live

The live site is still the old `index.html`, served from the root of `main`. To switch:

1. On `dev`, add the client's answers, the Web3Forms key and `DRAFT = false`.
2. Merge the `dev` pull request into `main`. The old site keeps showing, and the **Build and deploy** run may show a failed deploy step at this point. That's expected.
3. In the repository, go to **Settings > Pages > Build and deployment** and change **Source** to **GitHub Actions**. Check that the custom domain on the same page still says `olinskylawfirm.com` (GitHub ignores the `CNAME` file from here on) and that **Enforce HTTPS** is ticked.
4. In the **Actions** tab, open the latest **Build and deploy** run on `main` and choose **Re-run all jobs**.
5. Check https://olinskylawfirm.com and `/card/` on a phone, and send a test request through the form. Look in the junk folder if it doesn't arrive.

**To roll back:** set the Pages source back to **Deploy from a branch** (`main`, root). The old site files are still there.

After a few weeks, delete `index.html`, `css/`, `fonts/`, `images/`, `js/` and `.nojekyll` from the repository root.
