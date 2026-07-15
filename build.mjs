import { mkdirSync, writeFileSync, copyFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

mkdirSync('dist/server', { recursive: true });
mkdirSync('dist/.openai', { recursive: true });
copyFileSync('.openai/hosting.json', 'dist/.openai/hosting.json');

const files = {};
function collect(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (full.includes(`${join('dist', 'server')}`) || full.includes(`${join('dist', '.openai')}`)) continue;
    if (statSync(full).isDirectory()) collect(full);
    else files['/' + relative('dist', full).replaceAll('\\', '/')] = readFileSync(full).toString('base64');
  }
}
collect('dist');

writeFileSync('dist/server/index.js', `
const files = ${JSON.stringify(files)};
const types = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', ico: 'image/x-icon' };
export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path = url.pathname === '/' ? '/index.html' : url.pathname;
    if (!files[path] && !path.includes('.')) path = '/index.html';
    const encoded = files[path];
    if (!encoded) return new Response('Not Found', { status: 404 });
    const binary = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    const ext = path.split('.').pop().toLowerCase();
    return new Response(binary, { headers: { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': path === '/index.html' ? 'no-cache' : 'public, max-age=31536000, immutable' } });
  }
};\n`);
