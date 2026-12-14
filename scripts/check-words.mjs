// Rule number one: the restricted words may appear only inside the required disclaimer.
// Scans the source and the built site. Exit code 1 on any hit.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const WORDS = /\b(legal\w*|law\w*|paralegal\w*|attorney\w*|lawyer\w*|notario\w*)\b/gi;
const DISCLAIMER = 'Harvey Alternatives LLC is not a law firm. Cory Harvey is not an attorney and does not give legal advice or represent clients in court.';
const EXT = new Set(['.astro', '.ts', '.js', '.mjs', '.css', '.html', '.md', '.json', '.xml', '.svg', '.txt', '.toml']);
const SKIP = new Set(['node_modules', '.git', '.astro', '.impeccable', '.claude', 'shots', '.playwright-mcp', 'scripts', '.taste-skill']);
const SKIP_FILES = new Set(['CLAUDE.md', 'package-lock.json', 'PRODUCT.md', 'DESIGN.md']);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || SKIP_FILES.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (EXT.has(extname(name))) yield p;
  }
}

let hits = 0, files = 0;
for (const root of ['src', 'public', 'dist', '.'].filter(existsSync)) {
  for (const file of root === '.' ? readdirSync('.').filter((f) => EXT.has(extname(f)) && !SKIP_FILES.has(f)) : walk(root)) {
    files++;
    if (WORDS.test(file.replace(/\\/g, '/'))) { console.log(`PATH  ${file}`); hits++; }
    WORDS.lastIndex = 0;
    const text = readFileSync(file, 'utf8').split(DISCLAIMER).join('');
    text.split('\n').forEach((line, i) => {
      const m = line.match(WORDS);
      if (m) { hits += m.length; console.log(`${file}:${i + 1}  [${m.join(', ')}]  ${line.trim().slice(0, 140)}`); }
    });
  }
}
console.log(`\nScanned ${files} files. ${hits ? hits + ' restricted word(s) found outside the disclaimer.' : 'No restricted words outside the disclaimer.'}`);
process.exit(hits ? 1 : 0);
