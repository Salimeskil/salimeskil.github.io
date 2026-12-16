// Turns the preview build (build.format: 'file') into a folder that works when
// served from any sub-path, e.g. as a private Claude artifact:
// every root-relative link becomes a relative link to a real .html file.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const root = process.argv[2] || 'dist-preview';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(root);

function target(p) {
  const [path, hash = ''] = p.split('#');
  const h = hash ? '#' + hash : '';
  let clean = path.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, '');
  if (posix.extname(clean)) return clean.slice(1) + h; // asset or feed
  if (clean === '') return 'index.html' + h;
  for (const c of [clean + '.html', clean + '/index.html']) if (existsSync(join(root, c))) return c.slice(1) + h;
  return clean.slice(1) + '.html' + h;
}

let n = 0;
for (const f of files) {
  if (f.endsWith('.html')) {
    const up = relative(dirname(f), root).split('\\').join('/');
    const pre = up ? up + '/' : '';
    let s = readFileSync(f, 'utf8');
    s = s.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, a, p) => (n++, `${a}="${pre}${target(p)}"`));
    s = s.replace(/url\((['"]?)\/(?!\/)/g, `url($1${pre}`);
    writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    let s = readFileSync(f, 'utf8');
    s = s.replace(/url\((['"]?)\/(?:_astro|assets)\//g, 'url($1./');
    writeFileSync(f, s);
  }
}
console.log(`relativized ${n} links in ${root}`);
