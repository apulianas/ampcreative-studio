# ampcreative.studio

Single-page static site for **AMP Creative Studios**: podcast editing,
photography, and videography. Hosted on GitHub Pages at
[ampcreative.studio](https://ampcreative.studio).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | All page content |
| `style.css` | Styles and light/dark theme tokens |
| `main.js` | Footer year |
| `CNAME` | Custom domain for GitHub Pages |
| `assets/logo-black.png` | Logo, black ink on transparency (used site-wide) |
| `assets/logo-white.png` | White variant, for dark backgrounds elsewhere |
| `assets/icon-512.png` | Favicon |
| `assets/apple-touch-icon.png` | iOS home-screen icon |

## Theming

Light is the default. Dark applies automatically from the reader's browser or OS
setting via `prefers-color-scheme`. There is no manual toggle. The logo is a
transparent black PNG flipped to white in dark mode via
`filter: invert(var(--logo-flip))`, so only one image is needed.

## Adding photos

Web copies live in `assets/photos/`, resized to 1800px on the long edge and
saved at quality 80 with all EXIF (including GPS) stripped. Add a tile to the
`#gallery` block in `index.html`:

```html
<figure class="shot">
  <img src="assets/photos/my-photo.jpg" alt="Short description" loading="lazy"
       width="1800" height="1200">
</figure>
```

The gallery is a CSS-column masonry layout, so images are never cropped. Set
`width` and `height` to the file's real pixel dimensions to prevent layout
shift while it loads.

## Adding video

Replace a placeholder tile in the `#reel` block with an embed:

```html
<div class="video-tile">
  <iframe src="https://player.vimeo.com/video/VIDEO_ID"
          title="Project name" loading="lazy"
          allow="fullscreen; picture-in-picture" allowfullscreen></iframe>
</div>
```

YouTube works the same way with `https://www.youtube.com/embed/VIDEO_ID`.
Tiles are `16 / 9`.

## Local preview

```bash
python3 -m http.server 8787
```

Then open <http://localhost:8787>.

## Deploying

Pushing to `main` publishes automatically via GitHub Pages.
