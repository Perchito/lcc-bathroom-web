# LCC Bathrooms website: rules for agents

React + Vite, prerendered. `README.md` has the layout, `PHOTOS.md` which photo goes where.

- Check with `npm run lint && npm run build`. Pushing `main` publishes: Cloudflare builds it in a few minutes. No netlify.toml.
- The client edits `src/content/` through the CMS at /admin, so keep the shape of those files and `public/admin/config.yml` in step.
- A new page needs its title and description in `src/data/seo.js`.
- Bathrooms only: no council or housing work, no gas work. Electrics are done by a registered electrician. The guarantee is 1 year.
- No prices. No names or faces of the team (names inside customer reviews may stay). Areas named: Barnes, Richmond, Tooting, in their one section.
- Never invent business facts: reviews, ratings, accreditations. If one is missing, say so in the summary.
- Links between pages are plain `<a>`. British English, plain words.
