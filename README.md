# Quantum Correlations Lab — website

A plain HTML/CSS/JS website for the group. No build step, no framework, no dark mode.

```
.
├── index.html          Home: logo, intro, research themes, selected publications
├── research.html       Research themes and sub-topics (anchor links)
├── publications.html   Full list with area / type filters and search
├── teaching.html       Courses and student projects (hidden: not linked for now)
├── team.html           PI, postdocs, students, alumni, open positions
├── contact.html        Address, map, info for prospective members
├── assets/
│   ├── css/style.css   All styles (colours and fonts at the top)
│   ├── js/main.js      Nav highlighting, mobile menu
│   ├── js/publications.js   ← publication data lives here
│   └── img/            favicon, group photo, team/ portraits
└── .nojekyll           Tells GitHub Pages to serve files as-is
```

## Editing content

Everything in `[square brackets]` is a placeholder. Search for `[` to find them all.

- **Publications:** edit the `PUBLICATIONS` array in `assets/js/publications.js`.
  Set `selected: true` to also show a paper on the Home page. Add members' names to
  `GROUP_MEMBERS` so they appear in bold.
- **Research areas:** the keys in `AREAS` (`entanglement`, `communication`, `computing`) must match
  the `id`s on `research.html` and the `?area=` links.
- **Team photos:** put square images in `assets/img/team/` and replace the initials inside
  `<div class="avatar">` with `<img src="assets/img/team/name.jpg" alt="Name">`.
- **Group photo:** add `assets/img/group.jpg` and replace the placeholder `<div>` in `index.html`.
- **Map:** on openstreetmap.org, find the building → Share → HTML, and paste the iframe into
  `contact.html` (replace the placeholder `<div class="map ...">`, keep `class="map"`).
- **Header & footer** are repeated in each of the six pages; if you change them, change all six
  (search-and-replace across files works well).
- **Colours:** `--bg` (cream), `--accent` (brick, rgb 169 73 47) and `--accent-soft` (sand, rgb 228 214 195) at the top of `style.css`.
- **Logo:** `assets/img/logo.png` (transparent background) sits at the top of the Home page. Change its size with
  `.hero-logo img { width: … }` in `style.css` (one value for desktop, one for phones).
- **Teaching page:** hidden for now. To show it again, remove the comment marks around the Teaching
  link in the `<nav>` of all six pages, and delete the `noindex` line in `teaching.html`.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

```bash
git init
git add .
git commit -m "Initial lab website"
git branch -M main
git remote add origin https://github.com/<your-org>/<repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
The site appears at `https://<your-org>.github.io/<repo>/`. To use a custom domain, add it in the
same Pages settings (GitHub creates a `CNAME` file for you).
