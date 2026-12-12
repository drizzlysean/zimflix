import { readFileSync } from 'node:fs';

for (const file of ['.next/server/middleware.js', '.next/server/edge-runtime-webpack.js']) {
  try {
    const text = readFileSync(file, 'utf8');
    let index = text.indexOf('__dirname');
    let count = 0;
    while (index !== -1 && count < 20) {
      console.log(
        `MIDDLEWARE_DIRNAME ${file} ${index}`,
        text.slice(Math.max(0, index - 400), index + 400).replace(/\s+/g, ' ').slice(0, 900),
      );
      count += 1;
      index = text.indexOf('__dirname', index + 9);
    }
    console.log(`MIDDLEWARE_DIRNAME_COUNT ${file}`, count);
  } catch (error) {
    console.log('MIDDLEWARE_DIRNAME_ERROR', file, String(error));
  }
}
