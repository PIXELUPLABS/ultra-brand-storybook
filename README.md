# Ultra.sh brand guidelines (V1)

The Ultra.sh brand guidelines as a static site, built by PIXELUP on the same shell as the Replay brand storybook.

Source: the **Brand direction** page of the Ultra.sh Figma file (`kJl0PIyLjbS1OLZd6T8baq`, node `2134:53`), with the
cover from `2194:2116` (01 Hero), plus copy and tokens from the Ultra.sh website build (`PIXELUPLABS/ultra-sh-website`).

## What's here

| Path | What it is |
|---|---|
| `index.html` | The page shell. |
| `css/site.css` | All styles. Dark (Black) by default, with a Light (Cream) theme and Auto. |
| `js/app.js` | Every chapter and page, the artboards, the rack-pattern generator, the landing-page benchmark and calculator (5.4), emails, signature, tokens, AI files and the ZIP downloads. One chapter shows at a time, routed by the URL hash. |
| `assets/ui/` | Fans, playhead and bracket icons from the Ultra.sh site, used by the 5.4 charts. |
| `js/brand-data.js` | The logo, mark, wordmark and the 20 glyphs as SVG strings. |
| `assets/hero-pattern.webp`, `assets/hero-sphere.svg` | The cover artwork from the Figma 01 Hero: the rack pattern and the geodesic node map. The title is live text. |
| `assets/fonts/` | Bounded, Geist and Geist Mono (all SIL Open Font License). |
| `assets/art/` | Exploded line art (10 parts, on Black and on White) and the Figma rack pattern. |
| `assets/glyphs/` | The 20 glyphs as Lime SVG files. |
| `assets/mockups/` | 15 applications: full PNG, `preview/` and `thumb/` WebP. |
| `assets/web/` | The homepage render for 7.3: the live site (https://pixeluplabs.github.io/ultra-sh-website/) at 1440 px wide. |
| `email/` | Images for the email templates and signature. |
| `og.jpg` | Link preview image (the cover). |

There is no build step.

## Run it locally

```bash
npx serve . -l 5173
```

Then open http://localhost:5173.

## Decisions made for V1

- **Typefaces: Bounded (primary), Geist (secondary), Geist Mono (tertiary), and no others.** Dazzed, used for the title in the Figma cover, is not part of the system: the cover is rebuilt full screen with the title set live in Bounded.
- **Logo: the mark in its tile + the "Ultra.sh" wordmark.** The wordmark is Neue Haas Grotesk Display Pro 65 Medium, outlined at -2% tracking from the Figma setting. ULTRA.SH in capitals is a headline treatment, not a logo.
- **Colour:** Lime `#D0EF0E`, Black, Cream `#ECEDE1`, Light `#F2F2F2`, plus Steel `#676767` and Olive `#A5BA21` from the site.

## Written for V1 (not in the Figma file)

Clearspace and construction rules, scalability, colourways, incorrect usage, colour proportion and contrast table,
the type ladder, headline treatments, fallback fonts, the rack-pattern generator, data-viz rules, imagery rules,
layout and grid, voice and vocabulary, three product email templates, the email signature, design tokens,
the AI brand brief, DESIGN.md and prompt starters. These are V1 drafts, pending review.

Benchmark, pricing and saving figures on the data-visualisation page are sample data.

## Deploying

Push to `main`. GitHub Pages publishes it at https://pixeluplabs.github.io/ultra-brand-storybook/ in a minute or two.

`vercel.json` is only used if the site moves to Vercel: it sets caching and `noindex` headers. Email templates and the signature expect their
images at `https://www.ultra.sh/images/email/`; upload the `email/` images there before sending anything.
