# reliant

Website redesign for Reliant Finishing Systems. Plain HTML, CSS and JavaScript with no build step: open `index.html`.

- `css/style.css`: all styles. Slide duration is `--slide-time`, matched by `DELAY` in `js/main.js`.
- `js/main.js`: hero slider, navigation, reviews, forms.
- `assets/`: photos, logos, icons and the Archivo font (SIL Open Font License).
- Images load from Uploadcare (`4f3cfgcd9g.ucarecd.net`). The files in `assets/img`, `assets/logos` and `assets/icons` are the originals. Editing one does not change the page: upload the new version to Uploadcare and swap its link in `index.html` or `css/style.css`. The font is still served from `assets/fonts`.
- Every other page is `<its live URL path>/index.html`, for example `powder-coating-ovens/index.html`. Links are relative, so serve the folder with any web server (`python3 -m http.server`) to click through.
- `css/pages.css`, `js/pages.js`: inner-page layouts, article lists, search and the savings calculator.
- `js/search-index.js`: the data behind the search page. Add an entry when you add a page.
- Tips & news on the homepage is written by hand in `index.html`. When you add an article, put it there as well as at the top of `blog/`, `news/` and its category page.
- `size-your-system/`, `js/sizer.js`, `css/sizer.css`: the oven and booth selector. Its sizing rules are in `RULES` at the top of `js/sizer.js`; the ones marked ESTIMATE need Reliant's sign-off. Standard sizes are in `js/sizer-data.js`.
- `js/calculators.js`, `css/calculators.css`: the budget calculators on `automated-finishing-systems/`, `powder-coating-systems/`, `powder-coating-ovens/` and `custom-coating-equipment/`. Starting values are in `DEFAULTS` and `RULES` at the top of the script, each with its source; the ones marked ESTIMATE need Reliant's sign-off.
- `assets/site/`: photos used by the inner pages. `assets/docs/`: maintenance PDFs.
- `tools/articles.mjs`: the author, 60-second takeaways and equipment card for each article, the author bios, and the three engineering guides on each equipment page. After editing it, run `node tools/link-articles.mjs` to update the pages. It rewrites only the parts between its own `<!-- takeaways -->`, `<!-- gear -->` and similar comments, plus the ids on section headings.
- New article: add it to `ARTICLES` in `tools/articles.mjs` once its page exists, then run the tool.
- "Last reviewed" badge: hidden until someone has checked the article. Add `reviewed: { date: 'YYYY-MM-DD', by: 'bruce' }` to its entry, using the day it was checked and the person who checked it.
- `tools/sync-shell.mjs`: after changing the header or footer in `index.html`, run `node tools/sync-shell.mjs` to copy it to every page.

Not carried over: the 190 equipment models, shop, cart, checkout and account pages, plus test, empty and "Coming soon" pages. Links to them now go to the matching equipment page.

Before launch:

- Forms open a pre-filled email. Connect them to the site's form handler.
- Redirect the old equipment model, shop and category URLs to the matching equipment pages (sized oven and booth models can go to `size-your-system/`).
- Canonical links and `sitemap.xml` use `https://reliantfinishingsystems.com`.
