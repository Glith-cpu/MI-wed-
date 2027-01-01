/* Empaqueta juego/img como data URI para abrir index.html con doble clic (file://). */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'juego', 'img');
const out = path.join(root, 'imagenes-bundle.js');
const mime = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml' };

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (mime[path.extname(name).toLowerCase()]) acc.push(full);
  }
  return acc;
}

const files = walk(root).sort();
const entries = files.map(full => {
  const rel = 'img/' + path.relative(root, full).split(path.sep).join('/');
  const type = mime[path.extname(full).toLowerCase()];
  const data = fs.readFileSync(full).toString('base64');
  return JSON.stringify(rel) + ':' + JSON.stringify('data:' + type + ';base64,' + data);
});
fs.writeFileSync(out, 'window.ZCI={' + entries.join(',') + '};\n');
console.log('imagenes-bundle.js', files.length, 'imagenes');
