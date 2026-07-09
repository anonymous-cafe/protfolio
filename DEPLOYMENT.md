# GitHub + Vercel Deployment Guide

## 1. GitHub Upload

Create a new GitHub repository, then upload all files from this folder.

Recommended repository name:

```text
rayhan-portfolio-next
```

Do not upload these folders if they exist locally:

```text
node_modules
.next
```

## 2. Vercel Deploy

1. Go to Vercel.
2. Click **Add New Project**.
3. Import your GitHub repository.
4. Framework Preset: **Next.js**.
5. Build Command: `npm run build`.
6. Output Directory: keep default.
7. Click **Deploy**.

## 3. Update Personal Information

Open:

```text
src/data/site.js
```

Update:

```js
phone: '[YOUR PHONE]'
```

You can also update email, social links, services, skills, projects, and case studies from the same file.

## 4. Replace Profile Photo

Replace this file with your real photo:

```text
public/images/profile-photo.jpg
```

Keep the same filename to avoid code changes.

## 5. Replace CV

Replace this file with your real CV:

```text
public/cv/rayhan-biswas-cv.pdf
```

Keep the same filename to keep the download button working.

## 6. Update Domain After Deploy

After Vercel gives your live link, update the domain in:

```text
src/app/layout.jsx
public/robots.txt
public/sitemap.xml
```

Replace:

```text
https://rayhanbiswas.vercel.app
```

with your final domain.
