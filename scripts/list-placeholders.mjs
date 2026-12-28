// Lists every "To confirm" placeholder left in the site, so nothing ships by accident.
// Run: npm run check:placeholders   (exits with an error if any remain)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const patterns = [
  { re: /<span class="todo">/, label: 'todo note' },
  { re: /\btodo\(['`]/, label: 'todo note' },
  { re: /^confirm: /, label: 'todo note' },
  { re: /<Todo\b/, label: 'Todo component' },
  { re: /^\s*(todo|googleReviewTodo):/, label: 'site.ts value to confirm' },
  { re: /YOUR-WEB3FORMS-ACCESS-KEY/, label: 'Web3Forms key' },
  { re: /googleReviewUrl: ''/, label: 'Google review link' },
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

let count = 0;
for (const file of walk(join(root, 'src'))) {
  // Files that only define how placeholders look, not placeholders themselves.
  if (/(Todo|Header|FaqList)\.astro$|guides\.ts$/.test(file)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('const todo =')) return;
    const hit = patterns.find((p) => p.re.test(line));
    if (hit) {
      count++;
      console.log(`${relative(root, file)}:${i + 1}  [${hit.label}]  ${line.trim().slice(0, 140)}`);
    }
  });
}
console.log(`\n${count} placeholder line(s) found.`);
process.exit(count ? 1 : 0);
