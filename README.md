# M A SRINIVAS SQL Server Blog

A free, fast, professional blog for SQL Server content. Built with Hugo, hosted on GitHub Pages.

| Feature | How it works | Cost |
|---|---|---|
| Hosting + HTTPS | GitHub Pages | Free (public repo) |
| Query result grids | `resultgrid` shortcode (paste straight from SSMS) | Free |
| Images / execution plans | Drop files next to the post, click-to-zoom | Free |
| Code | T-SQL highlighting + Copy button, light/dark mode | Free |
| Comments | Giscus (GitHub Discussions) | Free |
| Reader feedback + contact form | Web3Forms, delivered to your email | Free tier |
| Email subscriptions | Buttondown | Free tier |
| Search, RSS, sitemap, topics | Built in | Free |

---

## 1. Put it online (about 10 minutes)

1. Create a free account at <https://github.com>.
2. Create a **public** repository named "masrinivas-sqlserver-blog"` (private repos need a paid plan for Pages).
3. Upload everything in this folder to the repository. Make sure the hidden `.github` folder is included (it contains the deploy workflow). Git or GitHub Desktop handles this most reliably:
   ```
   git init
   git add .
   git commit -m "Initial blog"
   git branch -M main
   git remote add origin https://github.com/masri999/masrinivas-sqlserver-blog.git
   git push -u origin main
   ```
4. In the repo, go to **Settings > Pages > Build and deployment > Source** and choose **GitHub Actions**.
5. Open the **Actions** tab. After 1-2 minutes the "Deploy blog to GitHub Pages" run turns green.
6. Your blog is live at `https://masri999.github.io/masrinivas-sqlserver-blog/`.

Every time you commit a change, the site rebuilds and redeploys automatically.

---

## 2. Switch on email, feedback and comments

All settings are in `hugo.toml` under `[params]`. Until they are filled in, those boxes stay hidden on the live site (your local preview shows "Setup needed" hints).

### Contact form and per-post feedback (Web3Forms)
1. Go to <https://web3forms.com>, enter the email where you want messages, and get your **Access Key**.
2. Paste it into `web3forms_key`.
3. Commit. Messages and feedback now arrive in your inbox. The key is designed to be public, so this is safe.

### Email subscriptions (Buttondown)
1. Create a free account at <https://buttondown.com> and note your username.
2. Put it in `buttondown_username`.
3. Write and send newsletters from the Buttondown dashboard whenever you publish.

### Comments (Giscus)
1. In your repo: **Settings > General > Features > Discussions** (turn on).
2. Install the Giscus app: <https://github.com/apps/giscus> (give it access to this repo).
3. Open <https://giscus.app>, enter `your-username/techecs-sql-blog`, choose the **Announcements** category, and copy the generated `data-repo-id` and `data-category-id`.
4. Fill in `repo`, `repo_id` and `category_id` in `hugo.toml`.

Readers sign in with GitHub to comment, which suits a technical audience and avoids spam.

---

## 3. Writing a post

**Easiest (no software):** on GitHub choose **Add file > Create new file** and name it, for example,
`content/posts/tempdb-contention/index.md`. Paste a post like this:

````markdown
---
title: "Diagnosing TempDB contention"
date: 2026-12-20T10:00:00+05:30
description: "How to spot and fix PAGELATCH waits on TempDB."
tags: ["sql-server", "tempdb", "performance"]
---

Intro text...

```sql
SELECT @@VERSION;
```

{{</* resultgrid caption="Server version" */>}}
version
Microsoft SQL Server 2022 (RTM) ...
{{</* /resultgrid */>}}

![Plan screenshot](plan.png "Caption shown under the image")
````

Upload your screenshot (`plan.png`) into the same folder as `index.md`.

### Result grids from SSMS
1. Run the query, then in the results grid choose **Select All > right-click > Copy with Headers**.
2. Paste between `{{</* resultgrid */>}}` and `{{</* /resultgrid */>}}`.
3. Columns must be separated by TABs (this is what SSMS produces). If your editor converts tabs to spaces, use another separator, e.g. `{{</* resultgrid sep="|" */>}}`.
4. `NULL` values are shown in grey italics and numbers are right-aligned automatically.

Plain Markdown tables also work and get the same grid styling.

### Other helpers
- Callout boxes: `{{</* callout type="tip" title="Tip" */>}}text{{</* /callout */>}}` (types: `tip`, `note`, `warning`).
- A post with `draft: true` is not published. A future `date` stays hidden until that date.
- Remove the sample post by deleting `content/posts/welcome/`.

> **Before you publish:** remove server names, client names, IPs, logins and any real data from screenshots and result grids.

---

## 4. Preview on your computer (optional)

Install Hugo (extended edition, v0.140 or newer) from <https://gohugo.io/installation/>, then:

```
hugo server -D
```

Open <http://localhost:1313>. `hugo new content posts/my-post/index.md` creates a post skeleton.

---

## 5. Custom domain (optional, e.g. techecs.com)

Buy the domain from any registrar, then in **Settings > Pages > Custom domain** enter it and follow GitHub's DNS instructions. HTTPS is enabled for you. The deploy workflow detects the new address automatically.

---

## Where things live

```
hugo.toml              site title, menu, form/comment settings
content/posts/         your articles (one folder per post)
content/about.md       About page (edit freely)
layouts/               page templates
layouts/shortcodes/    resultgrid and callout
assets/css/main.css    colours and styling (edit the variables at the top)
.github/workflows/     automatic deployment
```
