# Dr Waqar Ahmad personal website

This is a lightweight, multi-page static website. It has no framework, database or paid service dependency.

## Pages

- `index.html` - home and professional summary
- `about.html` - profile, education and core skills
- `research.html` - research programmes and laboratory methods
- `publications.html` - selected publications and patent
- `experience.html` - appointments, teaching and technical skills
- `achievements.html` - impact, recognition and supporting visuals
- `contact.html` - collaboration and profile links

## Before publishing

1. Check the publication list, dates, author order and links against the final versions of the papers.
2. Add your direct ORCID URL in `contact.html`.
3. Replace the method cards in `research.html` with personal laboratory or equipment photographs if desired.
4. Keep the site free of private street addresses and personal phone numbers unless you intentionally want them public.

## Recommended free hosting

### GitHub Pages - best fit for this custom site

1. Create a public GitHub repository named `yourusername.github.io`.
2. Upload everything inside this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main`, choose `/ (root)`, and save.
5. Your site will be available at `https://yourusername.github.io`.

GitHub Pages is free for public repositories. It also supports a custom domain later, but the domain itself is normally a paid registration.

### Cloudflare Pages - good alternative

Create a Pages project, connect the repository, and use the repository root as the build output directory. For a plain HTML site, no build command is required. Cloudflare provides a `pages.dev` address and global delivery.

### Google Sites - easiest editor, but not ideal for this design

Google Sites is free and publishes a public multi-page site, but it does not directly host this folder as a custom HTML website. You would need to recreate the pages inside the Google Sites editor, which gives less control over layout, typography, research cards and custom interactions. Use Google Sites if you want no-code editing; use GitHub Pages or Cloudflare Pages for this exact design.

## Long-term safety

Keep this folder as your master backup and keep a copy of the repository. The website is made from ordinary HTML, CSS, JavaScript and PNG files, so it can be moved to another static host at any time.
