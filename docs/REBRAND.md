# Logo and colours

The logo is final (Brett, 28 December 2026). The site uses navy and green, taken from the logo (Brett's preference, 28 December 2026). The earlier copper palette is kept as an alternative while the group gives its view.

## 1. Logo files: `src/assets/img/brand/`

- `spi-logo.svg`: the full logo, used in the header, footer and share card
- `spi-emblem.svg` and `.png`: the emblem on its own, used for favicons and search engines
- `spi-emblem-bw.svg` and `.png`: the black and white emblem, used in the ballot illustration on Home

The SVGs were traced from the final PNG artwork. If the designer supplies original vector files, replace these with files **of the same names**. The logo is dark, so on dark backgrounds it always sits on a white panel.

## 2. Colours

| Palette | File in `src/assets/img/brand/` | Build with |
|---|---|---|
| Navy and green, from the logo (default) | `palette-navy-green.css` | nothing extra |
| Copper | `spf-brand-tokens.css` | `BRAND_PALETTE=copper npm run build:preview` |

To go back to copper, change the default from `"navy-green"` to `"copper"` in `lib/tokens.js`. The colour roles (buttons, bands, rules) are in `src/assets/css/tokens.css`.

## 3. Check

Open a pull request. The checks will:

- rebuild the share card and favicons from the new logo and colours,
- **fail clearly** if any text or border colour pair falls below WCAG contrast (4.5:1 for text, 3:1 for borders and focus), naming the pair,
- re-run the accessibility tests on every page.

The interim rule was: no blue, red, orange or yellow, emerald green, turquoise or teal as main colours (they read as national parties). The navy and green palette is an exception to that rule, which Brett chose. Still applies: no Shinfield Parish Council greens (#2F4235, #BCCE62) as backgrounds, headings or buttons.

If the tagline changes, edit `tagline` in `src/_data/site.json`. Fonts live in `src/assets/fonts/` with `src/assets/css/fonts.css`.
