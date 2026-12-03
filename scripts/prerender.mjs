import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { render } from '../node_modules/.cache/minibar-ssr/prerender.js';

const path = 'dist/index.html';
const template = await readFile(path, 'utf8');
const content = render();
assert.equal((content.match(/<h1>/g) ?? []).length, 1);
assert.ok(content.includes('Чем отличаются LIGHT и HARD?'));
assert.ok(template.includes('<div id="root"></div>'));
await writeFile(
  path,
  template.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'),
);
