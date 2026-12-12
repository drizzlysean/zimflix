import { readFileSync } from 'node:fs';

const server = '.next/server';
for (const name of ['middleware-manifest.json', 'functions-config-manifest.json']) {
  const path = `${server}/${name}`;
  try {
    console.log(`MIDDLEWARE_INSPECT_${name}`, readFileSync(path, 'utf8').slice(0, 20000));
  } catch (error) {
    console.log(`MIDDLEWARE_INSPECT_${name}_ERROR`, String(error));
  }
}
try {
  const content = readFileSync(`${server}/middleware.js`, 'utf8');
  console.log('MIDDLEWARE_INSPECT_generated_js_start', content.slice(0, 12000));
  console.log('MIDDLEWARE_INSPECT_generated_js_alias_lines', content.split('\n').filter((line) => line.includes('@/')).slice(0, 50).join('\n'));
} catch (error) {
  console.log('MIDDLEWARE_INSPECT_generated_js_ERROR', String(error));
}
