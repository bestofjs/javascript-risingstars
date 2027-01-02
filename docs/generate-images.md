# Generate the images of an edition

A recipe for agents (and humans) to create the images of an edition: one banner per year, and one social image per year and language.

| Image            | File                                          | Size       | Background  | Used for                                  |
| ---------------- | --------------------------------------------- | ---------- | ----------- | ----------------------------------------- |
| **Banner**       | `public/img/:year/banner.png`                 | 1200 × 240 | Transparent | Checkerboard behind the title (hero)      |
| **Social image** | `public/img/:year/:language/rising-stars.png` | 1280 × 640 | Gradient    | `og:image` and Twitter card, with a title |

Both are screenshots of elements in a hidden page: `/:year/:language/design`. The projects come from the "all" ranking of the year (completed with the other categories if it is too short, as in 2016), so **regenerate the images when the data or the project logos change**.

## Requirements

- The dev server: `pnpm run dev`
- A browser that can be automated and can capture an element with a transparent background (for example headless Chrome)
- Two CLI tools to optimize the PNG files:
  - [`pngquant`](https://pngquant.org/): reduces the image to a palette of 256 colors at most (lossy, does most of the work)
  - [`oxipng`](https://github.com/oxipng/oxipng): improves the compression (lossless)

```sh
brew install pngquant oxipng
```

## File system overview

`tree public/img/2025`

```
public/img/2025
├── banner.png
├── en
│   └── rising-stars.png
├── es
│   └── rising-stars.png
├── ja
│   └── rising-stars.png
└── zh
    └── rising-stars.png
```

- `:year/banner.png`: one per year, shared by all languages because it contains no text. It is transparent, and the page adds the gradient.
- `:year/:language/rising-stars.png`: one per language, because the title is part of the image.
- `public/img/guests` contains the photos of the guest writers, not covered here.

## Steps

The examples use `2025/en`. The banner is the same in every language, so capture it only once, from the `en` page.

### 1. Open the design page

Open `http://localhost:4321/2025/en/design` with:

- a viewport at least 1400px wide
- a device scale factor of **1**, otherwise the images are twice too big on a high-density screen

Before any capture:

- hide the Astro toolbar: `astro-dev-toolbar { display: none !important; }`
- wait for the fonts: `await document.fonts.ready`
- wait for the logos, and check that none is broken (`naturalWidth` is `0`). They are loaded from the network, and some are lazy-loaded.

### 2. Capture the social image

Capture the element `main > section` to `/tmp/rising-stars.png`.

### 3. Capture the banner

The design page shows the banner on the gradient, only as a preview. Remove every background first:

```css
html,
body,
.banner-preview {
  background: transparent !important;
}
```

Then capture the element `.background-banner` to `/tmp/banner.png`, **with a transparent page background**. In Chrome DevTools Protocol, call `Emulation.setDefaultBackgroundColorOverride` with `{ "color": { "r": 0, "g": 0, "b": 0, "a": 0 } }`. Playwright and Puppeteer have an `omitBackground` option.

### 4. Optimize

```sh
mkdir -p public/img/2025/en
pngquant --quality=65-90 --speed 1 --strip --force \
  --output public/img/2025/banner.png /tmp/banner.png
pngquant --quality=65-90 --speed 1 --strip --force \
  --output public/img/2025/en/rising-stars.png /tmp/rising-stars.png
oxipng -o max --strip safe public/img/2025/banner.png public/img/2025/en/rising-stars.png
```

Expected sizes, from the 2025 English edition:

| Image        | Capture | Optimized |
| ------------ | ------- | --------- |
| Banner       | 57 KB   | 14 KB     |
| Social image | 435 KB  | 70 KB     |

### 5. Check

- No code change is needed because the pages find the images from the year and the language
- `file public/img/2025/banner.png public/img/2025/en/*.png` shows the sizes of the first table
- Look at both images: no missing logo, readable title, no visible color banding
- The banner is transparent, with no orange or white rectangle in the hero of `http://localhost:4321/2025/en`, on desktop and mobile

## Adding a language

The title of the social image is written by hand for each language in `src/components/design/social-image.astro`. A language without a title gives an image with **no text**, which is the case for `ru` and `id`. Add the title there before capturing.

## Related files

- `src/pages/[year]/[language]/design.astro`: the hidden page
- `src/components/design/background-image.astro`: banner
- `src/components/design/social-image.astro`: social image
- `src/components/design/project-avatar-grid.astro`: checkerboard used by both
- `src/components/edition-hero.astro`: displays the banner
- `src/layouts/layout.astro`: `og:image` tags and the `--edition-gradient` color
