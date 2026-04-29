Place optimized .woff2 font files here for self-hosting.

Expected filenames used by the site:
- Inter.woff2
- PlayfairDisplay.woff2
- stocky.woff2

Optimization tips:
- Subset fonts to only used glyphs (use google-webfonts-helper or fonttools).
- Generate WOFF2 for best compression and browser support.
- Use `font-display: swap` (already enabled) to avoid FOIT.
- Serve fonts with proper `Cache-Control` headers (long max-age, immutable) from your server or CDN.

Tools:
- google-webfonts-helper: https://google-webfonts-helper.herokuapp.com/fonts (download subsets)
- fonttools (pyftsubset): `pyftsubset Inter.ttf --output-file=Inter.woff2 --flavor=woff2 --unicodes=U+000-5FF` (adjust unicodes as needed)

After placing fonts, ensure the `fonts/` directory is uploaded alongside your HTML and CSS.

If you added `stocky.woff2`, it's already preloaded in the HTML heads and declared in `style.css` as the primary heading font. Consider subsetting Stocky if it's large.
