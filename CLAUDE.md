# LearnWithSim: project rules for Claude

Static Astro site (Markdown blogs + static HTML simulations), deployed to a VPS via GitHub Actions.

## Hard rules
- Work ONLY inside this folder (E:\learnwithsim-claude-gemini). Never read/write elsewhere on the PC.
- Never read or print SSH keys, tokens or .env contents. Secrets go in GitHub Secrets via the website.
- Use absolute paths in commands; don't rely on `cd` persisting.

## Conventions
- Section = one file in `src/content/sections/<id>.md`. New section needs no code change.
- Author = one file in `src/content/authors/<id>.md`. Posts reference it with `author: <id>`.
- Blog post = `src/content/blog/<section-id>/<slug>.md` (frontmatter in `src/content.config.ts`).
- Simulation = metadata `src/content/sims/<id>.md` + a self-contained static page:
  free -> `public/sims/free/<id>/index.html`; pro -> `premium-sims/<id>/index.html` (never in public/).
  Simulations: vanilla HTML/CSS/JS, no external CDNs, responsive, work inside an iframe.
- Link a post to a sim with `simulation: <sim-id>` in its frontmatter.
- Paid gating: every post/sim has `access: free|pro`. All checks go through `src/lib/access.ts`.
- Check with `npm run build` before finishing.

See docs/ for step-by-step guides.
