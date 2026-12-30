# reliant

Homepage redesign for Reliant Finishing Systems. Plain HTML, CSS and JavaScript with no build step: open `index.html`.

- `css/style.css`: all styles. Slide duration is `--slide-time`, matched by `DELAY` in `js/main.js`.
- `js/main.js`: hero slider, navigation, reviews, forms.
- `assets/`: photos, logos, icons and the Archivo font (SIL Open Font License).
- Images load from Uploadcare (`4f3cfgcd9g.ucarecd.net`). The files in `assets/img`, `assets/logos` and `assets/icons` are the originals. Editing one does not change the page: upload the new version to Uploadcare and swap its link in `index.html` or `css/style.css`. The font is still served from `assets/fonts`.

Before launch:

- Forms open a pre-filled email. Connect them to the site's form handler.
- Links point at `staging2.reliantfinishingsystems.com`. Swap in the live domain.
