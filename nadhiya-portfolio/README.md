# Nadhiya S — Portfolio (React.js + Vite)

## Run it on your computer
1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open the link it prints (usually http://localhost:5173).

## Edit your content
- **All text** (skills, experience, projects, learning, education): `src/data.js`
- **LeetCode link**: in `src/data.js`, replace `YOUR_LEETCODE_USERNAME`
- **Photo**: replace `public/photo.jpg`
- **Resume**: replace `public/resume.pdf`
- **Colours and layout**: `src/styles.css`

## Publish free on GitHub Pages
1. Create a public GitHub repository named **Nadhiya-sekar.github.io**.
2. Upload everything in this folder (including the hidden `.github` folder), but not `node_modules` or `dist`.
3. In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
   Check progress in the **Actions** tab.
5. Your site will be live at **https://nadhiya-sekar.github.io**.

If you use a different repository name (for example `portfolio`), set `base: '/portfolio/'` in `vite.config.js`.
