# Jiacheng Zhang

[Bilingual academic homepage](https://brucezhang404.github.io/) hosted on GitHub Pages. The site uses plain HTML, CSS, and JavaScript with system fonts.

## Editing

- Edit English copy in `index.html` and the corresponding Chinese text in the same element’s `data-zh` attribute. Translated accessibility labels use `data-label-zh`.
- Adjust typography, spacing, and theme colors in `styles.css`.
- Language, theme, navigation, and the comparison slider are handled by `script.js`. The point cloud is drawn by `knot.js`.
- The publication teaser uses six WebP images in `assets/mattex-gs/`.

## Preview and deployment

Open `index.html` locally or run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root and visit [the local preview](http://127.0.0.1:8000/). GitHub Pages deploys the root directory of `main`.
