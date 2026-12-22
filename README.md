# Creator Size Toolkit

Static free-tool website for creators who need quick image resizing and aspect ratio calculations.

## What it includes

- Browser-based resize and crop calculator
- Image size guide pages
- Guides to choosing image tools
- Printable cheat sheet
- Affiliate disclosure and privacy pages
- Internal links between related tool pages
- `robots.txt` and `sitemap.xml`
- GitHub Pages workflow

## Site structure

- `index.html` - homepage and main calculator
- `pages/export-sizes.html` - quick export dimensions cheat sheet
- `pages/instagram-size-calculator.html` - Instagram sizing guide
- `pages/youtube-thumbnail-size.html` - YouTube thumbnail sizing guide
- `pages/best-image-resizer-tools.html` - guide to choosing a tool
- `pages/best-thumbnail-tools.html` - guide to choosing a tool
- `pages/best-image-compression-tools.html` - guide to choosing a tool
- `pages/affiliate-disclosure.html` - disclosure page
- `pages/privacy.html` - privacy policy
- `pages/creator-cheat-sheet.html` - printable cheat sheet
- more guides for common image sizes

## Local preview

Open `index.html` in a browser.

## Tests

Run `node --test tests/*.test.mjs`. No packages needed.

## GitHub Pages deployment

1. Create a new public repository named `creator-size-toolkit` under `raiderj77`.
2. Upload these files to the repository root.
3. Push to `main`.
4. In GitHub, go to `Settings -> Pages`.
5. Under `Build and deployment`, set `Source` to `GitHub Actions`.
6. The included workflow will publish the site automatically.
