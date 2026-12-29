# M. SULLIVAN

Art portfolio. Plain HTML, CSS and JavaScript with no build step, so GitHub Pages can serve it as is.

## Adding artwork

1. Put the image in `images/series-01/` (or another series folder). JPGs about 2000px on the long side work well.
2. In `js/artwork.js`, edit or add a line with its title, dimensions and image path. Works appear in the order listed.

To add a series, copy a whole `{ id, name, works }` block in the same file. The menu updates itself. The first series listed is the home page.

## Other edits

- About text: `about.html`
- Colors, margins, columns: `css/style.css`
