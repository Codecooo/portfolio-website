# Personal portfolio

A deliberately simple, dark-only, static React portfolio built with Vite. There is no backend, database, CMS, login, theme switch, or admin panel.

## Edit your content

Most content is managed from one file:

`src/data/portfolio.json`

- `profile`: name, role/headline, short introduction, location, email, avatar, résumé, social links, and skills.
- `projects`: project name, type, status, description, highlights, technologies, optional screenshot, and links.
- `achievements`: certifications, awards, publications, competitions, or other milestones.
- `experience`: internships, work, volunteering, or relevant experience.

### Add a project

Copy an object into the `projects` array:

```json
{
  "title": "Project name",
  "kind": "Backend application · Personal project",
  "status": "In development",
  "description": "What the project does and which problem it addresses.",
  "highlights": [
    "An important feature or technical decision.",
    "Another relevant contribution or result."
  ],
  "stack": ["C#", "ASP.NET Core", "PostgreSQL"],
  "cover": "/images/project-screenshot.png",
  "links": [
    { "label": "Source code", "url": "https://github.com/username/project" },
    { "label": "Live demo", "url": "https://example.com" }
  ]
}
```

The `highlights`, `cover`, `stack`, `status`, and `links` fields are optional. Keep descriptions factual and focus on your own role, technical decisions, features, and outcomes.

### Add an achievement

Add an object to the `achievements` array:

```json
{
  "title": "Achievement or certification",
  "date": "2026",
  "issuer": "Issuing organization",
  "description": "What you earned, completed, or were recognized for.",
  "url": "https://example.com/credential"
}
```

The `issuer`, `description`, and `url` fields are optional. Achievements are displayed as a compact list. When the array is empty, the site displays a small note instead of a decorative placeholder.

### Add images

Put files in `public/images/`, then use paths such as `/images/profile.jpg` or `/images/project-screenshot.png` in the JSON file. Images are optional; no placeholder artwork is displayed when an image is missing.

### Add a résumé and contact details

Set `profile.email` to your email address and `profile.resumeUrl` to a URL or a local path such as `/resume.pdf`. For a local PDF, put the file in `public/`.

## Run locally

You need Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Build the static website

```bash
npm run build
```

Vite creates the deployable static website in `dist/`. Deploy that directory to GitHub Pages, Netlify, Cloudflare Pages, or another static host.

## Notes

- The starter profile and project descriptions are based on details previously shared. Review them and adjust wording before publishing.
- Achievements start empty; add only awards, certifications, publications, or milestones you have actually earned.
- The site is dark-mode only and uses system fonts, so it does not need an external font service.
- Updating content means editing `portfolio.json`, rebuilding, and redeploying. There is no online editor.
