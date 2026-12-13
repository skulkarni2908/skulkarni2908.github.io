# Sanket Kulkarni — personal website

A small static site built with [Eleventy](https://www.11ty.dev/). Pages: Home, About, Case studies, Finance & Business, Technology, Fiction & Poetry, Reading, Contact. Each of the three writing tabs has its own blog.

## Where things live

| To change… | Edit |
|---|---|
| Name, headline, email, LinkedIn, Abhedya Capital link | `src/_data/site.json` |
| Case study cards | `src/_data/projects.json` |
| Books | `src/_data/books.json` |
| Blog categories (and which tab each belongs to), articles published elsewhere | `src/_data/writing.json` |
| "What I'm reading" links | Shared with Abhedya Capital. Save new links as .txt files in your Snippets folder, then run `npm run abhedya`. Sort them into themes in `Abhedya Capital/Site/redesign/content/reading.json`. Links only for this site go in `src/_data/reading.json`. |
| Abhedya Capital articles on the Finance & Business tab | Edit `Abhedya Capital/Site/redesign/content/articles.json` (`"published": true`), then run `npm run abhedya` |
| Blog posts | `src/posts/*.md` — see **WRITING.md** |
| Page text | `src/index.njk`, `src/about.njk`, `src/case-studies.njk`, `src/contact.njk` |
| Colours and fonts | top of `src/assets/css/site.css` |
| Headshot | `src/assets/img/headshot-480.jpg` and `headshot-800.jpg` |

Your resumes and the original headshot stay in this folder but are **not** part of the website, and `.gitignore` keeps them out of GitHub.

## Preview on your computer

Needs [Node.js](https://nodejs.org/) 18 or newer (20 LTS recommended).

```powershell
npm install
npm start
```

Then open http://localhost:8080. The page reloads as you save changes. `npm run build` produces the final site in `_site/` (drafts excluded).

## Put it online with GitHub Pages (free)

1. Create a free account at github.com.
2. Create a **public** repository named `<your-username>.github.io` (your site will be `https://<your-username>.github.io`).
   Any other name works too; then set `PATH_PREFIX` in `.github/workflows/deploy.yml` to `/<repository-name>/`.
3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. From this folder, push the code:

   ```powershell
   git init -b main
   git add .
   git commit -m "First version of my website"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

5. Watch the **Actions** tab; when it turns green the site is live.
6. Update `url` in `src/_data/site.json` to your real address (used for link previews).

After that, every push (for example a new blog post) republishes the site automatically.

## A note about Google Drive

This folder is inside Google Drive, so `node_modules/` (thousands of small files) syncs too. If syncing gets slow, move the project to a normal folder such as `C:\Projects\website` — nothing in the site depends on its location.
