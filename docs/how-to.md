# How to

**Add a blog post:** create `src/content/blog/<section-id>/<slug>.md` with frontmatter
(title, description, date, author, section, tags, optional simulation, access). Commit and push.

**Add a section:** copy any file in `src/content/sections/`, change the fields. Done.

**Add an author:** copy `src/content/authors/owner.md`, rename, edit. Use the file name as `author:` in posts.
Guest bloggers can open pull requests; review and merge.

**Add a simulation:** ask Claude ("build a TCP slow-start simulation"). It creates
`src/content/sims/<id>.md` and `public/sims/free/<id>/index.html`. Link it from a post via `simulation: <id>`.
