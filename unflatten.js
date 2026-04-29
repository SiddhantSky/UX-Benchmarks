#!/usr/bin/env node
/**
 * Reconstructs the proper folder structure from flat-named files.
 *
 * Usage:
 *   1. Put this script in the same folder as all the flat-named files.
 *   2. Run: node unflatten.js
 *   3. Files get moved into their proper subfolders. The flat-named copies are deleted.
 *
 * Naming convention:
 *   - "__" in the filename becomes "/"
 *   - "_DOT_" prefix becomes "."
 *   - "unflatten.js" itself is left alone
 */

const fs = require('fs');
const path = require('path');

const here = __dirname;
const entries = fs.readdirSync(here);
let moved = 0;

for (const name of entries) {
  if (name === 'unflatten.js') continue;

  const full = path.join(here, name);
  if (!fs.statSync(full).isFile()) continue;

  // Skip if it doesn't look like a flat-encoded name (no __ and no _DOT_ prefix)
  if (!name.includes('__') && !name.startsWith('_DOT_')) {
    // Files like README.md, package.json, tsconfig.json are already at root — leave them
    continue;
  }

  // Decode: _DOT_ at the start → leading dot, __ → path separator
  let decoded = name;
  if (decoded.startsWith('_DOT_')) {
    decoded = '.' + decoded.slice(5);
  }
  decoded = decoded.split('__').join(path.sep);

  const targetPath = path.join(here, decoded);
  const targetDir = path.dirname(targetPath);

  fs.mkdirSync(targetDir, { recursive: true });
  fs.renameSync(full, targetPath);
  console.log(`  ${name}  →  ${decoded}`);
  moved++;
}

// Create the empty data directories that the server expects
const dataDirs = ['server/data/screenshots', 'server/data/reports'];
for (const d of dataDirs) {
  const full = path.join(here, d);
  fs.mkdirSync(full, { recursive: true });
  // Add a .gitkeep so the directory survives git operations
  const keep = path.join(full, '.gitkeep');
  if (!fs.existsSync(keep)) fs.writeFileSync(keep, '');
}

console.log(`\nDone. Moved ${moved} file(s) into place.`);
console.log('You can now run:');
console.log('  npm install');
console.log('  npx playwright install chromium');
console.log('  cp .env.example .env       (edit to add ANTHROPIC_API_KEY)');
console.log('  npm run dev');
