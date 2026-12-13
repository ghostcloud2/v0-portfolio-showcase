# Robinson Kipkemboi

[Visit the portfolio](https://robinson-kipkemboi-portfolio.vercel.app/) · [Developer website](https://robinson-kipkemboi.vercel.app/) · [Source on GitHub](https://github.com/ghostcloud2/v0-portfolio-showcase/tree/main/portfolio) · [Vercel project](https://vercel.com/robinsonkip4-7991/robinson-kipkemboi-portfolio)

This is the editable source for a static website. The entire deployable site is in the `site` directory. It works without a package install, API key, account system, tracking script or database. The included CV, email address, phone number and social links are public.

## Preview the website

Open `site/index.html` in a modern browser. For a local server, run `python3 -m http.server 8080 --directory site` from this folder, then open [localhost](http://localhost:8080/).

## Update the portfolio

- Edit the introduction, education, skills, email, phone number and profile links in `site/index.html`. Update the social links in the Person metadata there too. If you change the email, search the site for the old address so the copy buttons and enquiry links stay in sync.
- Edit `projects` in `site/content.js` to change the archive. Use a unique lowercase ID. The ID is part of the shareable URL, such as [Wasel AI](https://robinson-kipkemboi-portfolio.vercel.app/#project/wasel). Use a kind of Apps, Websites or Games. A featured project needs a cover in `site/posters.js`.
- Replace `site/assets/Robinson-Kipkemboi-CV.pdf` with the same filename to update the download. The CV header links to this portfolio. The earlier developer website appears under Website Development.
- The portrait comes from your earlier portfolio. The cutout follows the photo in the SVG inside `site/index.html`. Adjust its path if you switch portraits. Colours and spacing are in `site/site.css`. The font licences are in `site/assets/type`.
- The Lighthouse scores describe one Wasel AI homepage test. The 20 apps figure comes from Google AI Studio's 2026 Builder Passport. The supporting captures live in `site/assets`.
- To change domains, update the absolute URLs in `site/index.html` and the default origin in `build-journal.cjs` before rebuilding the journal.

## Interactive background

The hero uses a local 2D canvas in `site/magnetic.js`. The background responds to scrolling, taps and pointer movement. The pause control saves a local preference. The site respects reduced motion and uses the original orange disc if canvas is unavailable. The Lighthouse sample in the work section belongs to the Wasel AI homepage.

## Publish an article

1. Duplicate an entry in the `journal` array in `site/content.js`. Set a unique ID with lowercase letters, digits or hyphens. Edit its title, category, reading time and paragraphs. Use the optional project ID for a link to a case study. Omit the art field for a text-only story.
2. For a custom social preview, add a 1200 × 630 JPEG named `site/assets/share-ID.jpg` using your article ID. Otherwise the portfolio preview is used.
3. Run `node build-journal.cjs` from the extracted folder using modern Node.js. This rewrites the individual article pages, sitemap and robots file. The generated pages are already included. If you remove an article, remove its corresponding generated HTML file too.
4. Update the optional text-only journal links in the noscript section of `site/index.html`. Preview and deploy the website. The blog is file-based. Instagram, LinkedIn, GitHub and Facebook are direct profile links.

## Update Vercel

The Vercel project is named `robinson-kipkemboi-portfolio`. It is separate from your earlier portfolio and GulfFlow. The configuration uses a static site with no build command.

From the extracted folder, run these commands with your Vercel account. Choose the existing project when linking.

```sh
cd site
npx vercel link --project robinson-kipkemboi-portfolio
npx vercel
```

Review the preview. To make your edits public, run `npx vercel --prod` from the same directory. The GitHub repository contains this source in the portfolio folder. The Next.js site deploys from the repository root. The static portfolio is deployed separately from portfolio/site. If you enable automatic deployments for the portfolio, select portfolio/site as its root directory and the Other framework preset. Run the journal generator locally before committing changes to your writing.
