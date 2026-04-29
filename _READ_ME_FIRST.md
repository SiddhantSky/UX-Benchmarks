# READ ME FIRST

You're looking at a flat dump of the UX Research Platform v0.2 codebase.
Folders couldn't be uploaded, so every file's original path is encoded
in its filename using `__` as the separator. For example:

  server__src__routes__api.ts   →   server/src/routes/api.ts
  _DOT_env.example              →   .env.example

## To reconstruct the proper structure

Run this once, in this folder:

    node unflatten.js

That's it. The script will:
  1. Move every file into its proper subfolder
  2. Restore the leading dots on .env.example and .gitignore
  3. Create the empty server/data/screenshots and server/data/reports dirs
  4. Delete itself's-not-relevant flat copies

After that, run the standard setup:

    npm install
    npx playwright install chromium
    cp .env.example .env          # then edit to add ANTHROPIC_API_KEY (optional)
    npm run dev

Open http://localhost:3000 — or in Codespaces, use the auto-forwarded
port URL from the Ports tab. The full README.md (also in this dump) has
architecture, API reference, and honest scope notes.
