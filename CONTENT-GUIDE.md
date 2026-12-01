# Content guide

Every word on the site comes from three files. Nothing else in the code holds facts about the person.

| File | Drives | Format |
|------|--------|--------|
| `src/content/site-content.json` | the site and the résumé page | JSON |
| `public/persona/knowledge.md` | what the chat knows | Markdown |
| `public/persona/faq.json` | the offline answers | JSON |

Keep the three consistent: the same projects and the same numbers. The chat only speaks from `knowledge.md`.

## What the facts rest on

Every project card states only what the project's own README and reports show, including which data is real and which was generated. The education, society roles and school facts come from the original résumé. Where the résumé gives a figure that has no file behind it (the 40% Instagram engagement and the three times the interactions), the chat notes say it is her own figure.

## Contact details

The email, the LinkedIn address and the phone number are in `site-content.json` (`contact`), in `index.html` (the no-script message) and in the chat files (`src/chat/faq.js`, `src/chat/persona.js`, `src/chat/chat.js`) and `src/ui/cmdk.js` (the copy-email command). Change all of them together.

The GitHub account is `github.com/fatimamohsin04`. It is in `contact.links`; each of the ten newer projects has a `repo` field that the project card links to, and the grouped résumé projects have `repos`. The same addresses are in `knowledge.md` and `faq.json`. The capstone, Serenity Now and CodeKids have no repository and carry no link. A personal website goes in `contact.links`, `knowledge.md` and `faq.json` next to the links that are already there; remove nothing.

## The photo

`#offscreen` shows text only. To add a photo, put `public/portrait.jpg` in place, add a `<div class="portrait-frame">` with an `<img src="${import.meta.env.BASE_URL}portrait.jpg" alt="…" style="width:100%;height:100%;object-fit:cover">` as the first child of `.off-grid` in `src/dom.js`, give `.portrait-frame` an aspect ratio and rounded corners in `src/styles/sections.css`, and set `.off-grid` back to two columns. The project cards show decorative gradient panels, not screenshots.

## The share card

`public/og.jpg` is the image that link previews show. It is a picture of the hero, so it has to be regenerated whenever the hero text changes.

## After editing

Commit to `main`. GitHub Actions rebuilds and redeploys the site in about 90 seconds. `knowledge.md`, `faq.json` and `config.json` are fetched at runtime, so changing only those needs no code edit.
