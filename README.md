# Sree Rajkumar Nursery Gardens website

## Put it on GitHub Pages (once)

1. Sign in at github.com and create a new **public** repository, for example `Rajkumar-nurserey`. Tick "Add a README file".
2. In the repository choose **Add file, Upload files**. Drag in everything from this folder: `index.html`, `admin.html`, `style.css`, `site.js`, `catalogue.js` and the whole `images` folder. Choose **Commit changes**. All files must sit at the top level of the repository, not inside another folder.
3. Open **Settings, Pages**. Under "Branch" choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is at `https://rohitkalyan.github.io/Rajkumar-nurserey/`.

## Make your access key

1. On GitHub open your profile picture, **Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token**.
2. Repository access: **Only select repositories**, and pick the website.
3. Permissions, Repository permissions: **Contents: Read and write**. Nothing else is needed.
4. Generate it and keep it in your password manager. It expires on the date you choose; make a new one then.

Anyone with this key can change the website files, so never share it or put it in a file. If it leaks, delete it on the same GitHub page.

## Add or remove photos (any time)

1. Open `https://rohitkalyan.github.io/Rajkumar-nurserey/admin.html` on your phone or computer.
2. Paste the access key and choose **Connect**.
3. Choose a plant. Add, remove, reorder or caption photos, and choose which appear in the gallery and on the opening screen. You can also add whole plants.
4. Choose **Save to website**. The site updates in a minute or two. Browsers may keep the old version for up to ten minutes; refreshing helps.

Removed photos stay in the repository's history on GitHub, so a mistake can be undone there.

## Other hosting

Netlify, Cloudflare Pages and Vercel can publish from the same GitHub repository. `admin.html` works there too: type your GitHub username and repository name when connecting. On hosting that is not linked to GitHub, the website works but `admin.html` cannot save to it.
