# 501–511 Laguna Street — Property Website

Marketing site for 501–503 & 505–511 Laguna Street, a 100% occupied mixed-use
investment in Hayes Valley, San Francisco, offered by Kane Corporation.

Plain HTML, CSS and JavaScript: no build step and no frameworks. It runs on any web host.

## Pages
| URL | File | What's on it |
|---|---|---|
| `/` | `index.html` | Hero film, offering summary, key data, tenants, thesis, OM request form |
| `/gallery/` | `gallery/index.html` | Filterable photo gallery with full-screen viewer |
| `/neighborhood/` | `neighborhood/index.html` | Hayes Valley: transit, dining, parks, schools, market context |
| `/faq/` | `faq/index.html` | Buyer FAQ |
| `/contact/` | `contact/index.html` | Broker details, inquiry form, OM release process |

## Folders
```
assets/css/site.css   All styling. Colors and fonts are set at the top (:root)
assets/js/site.js     Menu, scroll effects, gallery viewer, form sending
assets/img/           Photos (full size); assets/img/thumbs/ holds smaller copies
assets/video/         hero.* = looping background, tour.mp4 = property film
assets/fonts/         Cormorant Garamond + Manrope (open-source, self-hosted)
```

## Editing text
Open the page's `.html` file, find the sentence, change it, then commit and push.
The header and footer are repeated on every page, so update all five files if you change them.

## Preview on your computer
Run `python3 -m http.server 8080` in this folder, then open http://localhost:8080

## Forms
The inquiry forms use **Netlify Forms**: submissions show up in the Netlify dashboard
and can be emailed to you. On a host other than Netlify, the forms need another form service.
