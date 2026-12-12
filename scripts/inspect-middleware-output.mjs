import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const root = '.next';
const found = [];

function walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const entry of entries) {
    const path = join(dir, entry);
    let stat;
    try { stat = statSync(path); } catch { continue; }
    if (stat.isDirectory()) walk(path);
    else if (/^middleware\.(?:js|cjs|mjs)$/.test(basename(entry))) found.push(path);
  }
}

walk(root);
console.log('MIDDLEWARE_OUTPUT_FILES', JSON.stringify(found));
for (const path of found) {
  const text = readFileSync(path, 'utf8');
  console.log('MIDDLEWARE_OUTPUT_PATH', path, 'LENGTH', text.length);
  console.log('MIDDLEWARE_OUTPUT_START', text.slice(0, 10000));
  console.log('MIDDLEWARE_OUTPUT_ALIAS_LINES', text.split('\n').filter((line) => line.includes('@/') || line.includes('@\\')).slice(0, 50).join('\n'));
}
