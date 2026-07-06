# Fempire Mindset — website

Marketing site for Fempire Mindset (Laura Zhang): wealth strategy & financial
education for high-income founders, executives, and investors.

Static site — plain HTML, CSS, and a little vanilla JavaScript. No build step,
no dependencies.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The homepage (all sections). |
| `styles.css` | All styling. Colors & fonts are CSS variables at the top. |
| `script.js` | Theme toggle, footer year, and the free-guide form handler. |
| `favicon.svg` | Browser-tab icon (the crown mark). |

## Run it locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Any static host works — **Vercel, Netlify, Cloudflare Pages, or GitHub Pages**.

### Vercel (this repo is set up for it)

`vercel.json` is included (clean URLs + long-lived caching for assets). Because
there's no build step, Vercel serves the files as-is.

1. In Vercel, click **Add New… → Project** and import this GitHub repo.
2. Framework Preset: **Other** (no build command, no output dir — leave the
   defaults). Vercel will detect the static site automatically.
3. Click **Deploy**.
4. Under **Settings → Git**, make sure the **Production Branch** is `main`.
   Every push/merge to `main` then redeploys production automatically; other
   branches get preview URLs.
5. Add your custom domain under **Settings → Domains**.

## Customizing

### Colors & fonts
Everything lives in the `:root` block at the top of `styles.css`. The brand
green is `--green` (`#4C9E5B`), anchored by `--forest` (`#20402B`). Both light
and dark themes are defined there. The headline face uses a system serif stack;
to use a licensed display font, add an `@font-face` and swap `--font-display`.

### Things to fill in (search the code for `TODO`)
- **Booking link** — every "Book a strategy call" button and the nav "Book a
  call" link currently point to `#book`. Replace with your real scheduler
  (e.g. your Calendly URL).
- **Free-guide signup** — `script.js` only shows a confirmation right now.
  Connect the form to your email provider (Mailchimp / ConvertKit / Formspree)
  so subscribers are captured and the PDF is delivered.
- **Photos** — the hero and About sections have placeholder panels. Drop images
  into an `images/` folder and swap in the commented `<img>` tags.
- **Testimonials** — replace the placeholder quotes with real, approved client
  words (see compliance note below).
- **Social links** — add your real Instagram / RED (小红书) / LinkedIn / contact
  URLs in the footer.
- **Firm name** — the footer disclaimer has a `{firm name}` placeholder.

## ⚖️ Compliance note (please read)

Positioning and disclaimers on this site were written to be conservative, but
**final wording should be reviewed by your firm's compliance team / counsel.**

Key points baked into the current copy:
- The site does **not** lead with "Registered Investment Adviser" as a badge.
  Under the SEC Marketing Rule, stating registration in a way that implies a
  level of skill or an SEC endorsement is prohibited (and actively enforced).
  You are positioned by role: *founder / wealth strategist / financial
  educator*.
- No SEC logo, and no "approved by the SEC" language.
- The footer carries an educational-purposes-only disclaimer.
- If you choose to state your registration factually, add the standard line:
  *"Registration does not imply a certain level of skill or training, nor an
  endorsement by the SEC."*
- Testimonials are subject to the SEC Marketing Rule (disclosures, written
  agreements, etc.) — clear the real ones with compliance before publishing.

References: [SEC Investment Adviser Marketing guide](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/investment-adviser-marketing).
