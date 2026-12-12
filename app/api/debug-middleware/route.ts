import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function sanitize(text: string) {
  return text
    .replace(/[A-Za-z0-9_-]{32,}/g, '[redacted]')
    .replace(/[A-Za-z0-9+/=]{32,}/g, '[redacted]');
}

export function GET() {
  const root = process.cwd();
  let content = '';
  let readError = '';
  try {
    content = readFileSync(join(root, 'middleware.js'), 'utf8');
  } catch (error) {
    readError = String(error);
  }

  let packageType = '';
  try {
    packageType = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).type || 'commonjs';
  } catch {}

  let rootEntries: string[] = [];
  try { rootEntries = readdirSync(root).filter((name) => /middleware|package\.json|launcher/.test(name)).slice(0, 50); } catch {}

  return Response.json({
    cwd: root,
    rootEntries,
    packageType,
    readError: sanitize(readError),
    bodyLength: content.length,
    hasDefaultExport: /\bexport\s+default\b/.test(content),
    hasModuleExports: /\bmodule\.exports\b/.test(content),
    hasNamedExports: /\bexport\s*\{/.test(content) || /\bexport\s+(?:async\s+)?function\b/.test(content),
    hasImports: /\bimport\s/.test(content),
    hasRequires: /\brequire\s*\(/.test(content),
    content: sanitize(content.slice(0, 20000)),
  });
}
