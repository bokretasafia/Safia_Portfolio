# Safia Bokreta — Portfolio

A static site (plain HTML, CSS and JS), so it needs no build step.
Everything you see is generated from **`js/data.js`**.

## Add a new project
1. Open `js/data.js`, find `projects: [`.
2. Copy the commented block at the bottom of the list, paste it before the closing `]`, remove the comment marks, and fill it in.
3. Optional: put a screenshot in `assets/projects/` and set `image: "assets/projects/name.jpg"`.

The filter buttons update automatically from each project's `category`.
Set `featured: true` on one project to show it as the big card.

## Add your research
Fill the `research: []` list in `js/data.js` (a template is in the comment).
The "Research" section and its menu link appear automatically once the list has an entry.

## Add a certificate
1. Save the image in `assets/certs/`.
2. Add a line to `certificates` in `js/data.js`.
3. To link it from a journey entry, give the certificate an `id` and use the same text as `cert:` in `experience`.

## Add an experience
Add an object at the top of `experience` (newest first).

## Change your photo
Save your profile picture as `assets/me.jpg` (or change `profile.avatar` in `js/data.js`). It appears in the arch frame; until then a gold SB monogram is shown.

## Publish on GitHub Pages
Create a repo, upload all files in this folder (keep the structure), then
Settings → Pages → Deploy from branch → `main` / root.

## Preview locally
Open `index.html` in a browser.

## Change the colours
Open `css/night.css` and edit the variables at the top (`--blue`, `--violet`, `--gold`, `--rose`...). The whole site follows.
