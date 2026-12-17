# Unequal by Law

Israeli laws and military orders that treat Palestinians differently: what each one does and to
whom, how Israel justifies it, its court history and its sources, with analysis of how the laws
work together. Served at https://mco.dev/laws/.

Plain HTML, CSS and JavaScript with no dependencies. The page is built ahead of time, so it
works without JavaScript; `app.js` adds filters, copy buttons and settings.

## Editing

- `data/laws.mjs`: one entry per law. The comment at the top explains the fields and the three
  kinds of discrimination (`text`, `design`, `effect`). Every factual claim should trace to a
  link in `sources`. Update `checked` after reviewing the list.
- `build/analysis.mjs`: the patterns, worked cases, comparison tables and apartheid section.
- `build/build.mjs`: the page template.

Then rebuild `index.html`, which is committed:

    node build/build.mjs

The build fails if an entry is incomplete or a link points to a law that doesn't exist. Counts on
the page are worked out from the data. Bump `VERSION` in `sw.js` when files change.

`og.png` is the link-preview image: `bash build/og/render.sh`.

## Laws to recheck

These have dates or court cases that will change the page:

- Death Penalty for Terrorists Law: Supreme Court hearing on 17 January 2027
- Prison emergency extension: expires early 2027
- Family unification ban: expires 14 March 2027
- Administrative detention for settlers: whether the December 2026 announcement took effect
- Emergency regulations for the West Bank: expire 15 February 2028

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Unequal by Law](https://github.com/mco-gh/laws) by Marc Cohen.*
Statutes, translations and reports quoted or linked here belong to their own authors.
