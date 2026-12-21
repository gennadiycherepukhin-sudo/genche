import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { Script } from 'node:vm';

const source = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];

if (!/^<!doctype html>/i.test(source) || !/<\/html>\s*$/i.test(source)) {
  throw new Error('index.html must be a complete HTML document');
}

if (scripts.length !== 1) {
  throw new Error(`Expected one inline script, found ${scripts.length}`);
}

new Script(scripts[0][1], { filename: 'index.html <script>' });

await mkdir(new URL('../dist/', import.meta.url), { recursive: true });
await writeFile(new URL('../dist/index.html', import.meta.url), source);
console.log('Built dist/index.html; inline JavaScript syntax is valid.');
