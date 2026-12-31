# fivebirds.org

The website of [Five Birds](https://fivebirds.org), an independent research lab and open collective.
It is a static [Astro](https://astro.build) site. Studies and notes are Markdown files, and pages
ship no JavaScript.

## Run it locally

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:4321>. Before you send a change, run the full check:

```bash
npm run build     # types, content fields, build, internal links
npm run preview   # serve the built site
```

## Add a study

1. Copy `src/content/studies/_template.md` to the next free number, such as `003.md`. The file name
   is the study number.
2. Fill in the fields at the top. `area` and `status` accept only the values listed in the template.
3. Write under the headings. A heading with nothing under it is hidden on the site.
4. Put figures in `public/figures/` and add them with a caption:

   ```html
   <figure>
     <img src="/figures/003-latency.svg" alt="What the figure shows" width="600" height="300">
     <figcaption>Figure 1. What the reader should notice.</figcaption>
   </figure>
   ```

Update `date` whenever `status` changes. The build stops if a field is missing, misspelt or invalid.
Some fields become required as a study moves on:

| Status | Also required |
|---|---|
| Running | `outcome` |
| Published | `outcome`, `contributors`, `links`, and text under Method, Results, Limitations and AI tools used |

## Add a note

1. Copy `src/content/notes/_template.md` to a short name, such as `gpu-abort-basics.md`. The file
   name becomes the address.
2. Fill in the fields and write the note. Footnotes use `[^1]`.
3. Remove the `draft: true` line to publish. The note then appears on the site and in the RSS feed.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through
`.github/workflows/deploy.yml`. Pull requests are built and checked but not published.

In the repository settings, **Pages > Source** must be **GitHub Actions** and **Custom domain** must
be `fivebirds.org`. `public/CNAME` records the same domain.

## Where things are

| Path | Contents |
|---|---|
| `src/content/` | Studies and notes |
| `src/content.config.ts` | Field rules for studies and notes |
| `src/lib/vocab.ts` | Research areas, statuses and study headings |
| `src/pages/` | One file per page |
| `src/styles/report.css` | All styles |

## Licences

- Code: [Apache 2.0](LICENSE)
- Datasets: [CC0 1.0](LICENSES/CC0-1.0.txt)
- Notes and studies, in `src/content/`: [CC BY 4.0](LICENSES/CC-BY-4.0.txt)
- Fonts, in `public/fonts/`: SIL Open Font License 1.1, with a copy beside the fonts
