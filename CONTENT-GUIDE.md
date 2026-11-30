# Content guide

Every word on the site comes from three files. Nothing else in the code holds facts about the person.

| File | Drives | Format |
|------|--------|--------|
| `src/content/site-content.json` | the site and the résumé page | JSON |
| `public/persona/knowledge.md` | what the chat knows and what it admits it does not | Markdown |
| `public/persona/faq.json` | the offline answers | JSON |

Keep the three consistent: the same projects, the same numbers and the same limits. The chat only speaks from `knowledge.md`.

## What the facts rest on

Every project card states only what the project's own README and reports show, including which data is real and which was generated. The education, society roles and school facts come from the original résumé. Where the résumé gives a figure that has no file behind it (the 40% Instagram engagement and the three times the interactions), the chat notes say it is her own figure.

## Contact details

The email, the LinkedIn address and the phone number are in `site-content.json` (`contact`), in `index.html` (the no-script message) and in the chat files (`src/chat/faq.js`, `src/chat/persona.js`, `src/chat/chat.js`) and `src/ui/cmdk.js` (the copy-email command). Change all of them together.

The GitHub account is `github.com/fatimamohsin04`. It is in `contact.links`; each of the ten newer projects has a `repo` field that the project card links to, and the grouped résumé projects have `repos`. The same addresses are in `knowledge.md` and `faq.json`. The capstone, Serenity Now and CodeKids have no repository and carry no link. No personal website is linked yet; when one exists, add it to `contact.links`, `knowledge.md` and `faq.json` next to the links that are already there, and remove nothing.

## The photo

`#offscreen` has a styled empty portrait frame labeled "photo · coming soon". To add a photo, put `public/portrait.jpg` in place and in `src/dom.js` replace the `.portrait-frame` inner spans with an `<img src="${import.meta.env.BASE_URL}portrait.jpg" alt="…" style="width:100%;height:100%;object-fit:cover">`. The project cards show decorative gradient panels, not screenshots.

## The share card

`public/og.jpg` is the image that link previews show. It is a picture of the hero, so it has to be regenerated whenever the hero text changes.

## The chat's honesty anchors

Keep two sections in `knowledge.md`:

1. **Things I have NOT done:** each one is a limit the project reports state, or an absence the notes say plainly.
2. **Transferable bridges:** for each gap, the closest real evidence.

If a listed gap is closed, move it out of the list.

## After editing

Commit to `main`. GitHub Actions rebuilds and redeploys the site in about 90 seconds. `knowledge.md`, `faq.json` and `config.json` are fetched at runtime, so changing only those needs no code edit.
