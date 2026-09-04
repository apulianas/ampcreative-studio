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
saved at quality 80 with all EXIF (including GPS) stripped. The gallery is grouped into `.shot-row` blocks. Images inside a row always stay
together at every screen size, and each row's widths grow in proportion to
`--ar` (the image's aspect ratio), so heights match across the row without any
cropping. Below 620px a row stacks vertically, keeping its images adjacent.

```html
<div class="shot-row">
  <figure class="shot" style="--ar: 1.5">
    <img src="assets/photos/my-photo.jpg" alt="Short description" loading="lazy"
         width="1800" height="1200">
  </figure>
</div>
```

Set `--ar` to width divided by height (1.5 for 3:2 landscape, .667 for 3:2
portrait). Set `width` and `height` to the file's real pixel dimensions to
prevent layout shift while it loads.

## Adding video

Replace or add a tile in the `#reel` block:

```html
<figure class="video-item">
  <div class="video-tile">
    <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
            title="Project name" loading="lazy" allowfullscreen
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
  </div>
  <figcaption>Caption</figcaption>
</figure>
```

Tiles are `16 / 9`. The `youtube-nocookie.com` host avoids setting tracking
cookies until a visitor actually plays the video.

## Local preview

```bash
python3 -m http.server 8787
```

Then open <http://localhost:8787>.

## Deploying

Pushing to `main` publishes automatically via GitHub Pages.
