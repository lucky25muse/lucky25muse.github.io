# lucky25muse.github.io

Personal portfolio site for [lucky25muse](https://github.com/lucky25muse), built during
**MLH Global Hack Week: Open Source Week** (December 4–10, 2026) and hosted on GitHub Pages.

**Live site:** https://lucky25muse.github.io/

## What's here

- `index.html` — portfolio home page (about, projects, blog)
- `styles.css` — dark, GitHub-inspired styling, no framework
- `script.js` — loads the project list live from the public
  [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
- `blog/open-source-week-2026.html` — blog post: "My first Open Source Week"

## Run locally

Any static file server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

GitHub Pages serves the `main` branch of this repository
(`lucky25muse/lucky25muse.github.io`) at https://lucky25muse.github.io/ automatically.

## License

MIT — see the blog post for the story behind this site.
