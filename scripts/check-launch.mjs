// Stops a deploy that would put an unfinished site in front of clients.
// Run: npm run check:launch   (exits with an error if the site isn't ready to publish)
import { readFileSync } from 'node:fs';

const config = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');
const problems = [];

if (!/export const DRAFT = false;/.test(config)) {
  problems.push('DRAFT is still true in src/config/site.ts, so every page would show the draft banner.');
}
if (/web3formsKey: '(YOUR-WEB3FORMS-ACCESS-KEY)?'/.test(config)) {
  problems.push('The Web3Forms access key is not set in src/config/site.ts, so the consultation form would not send.');
}

if (problems.length) {
  // "::error::" makes GitHub show the line on the workflow run's summary page.
  const prefix = process.env.GITHUB_ACTIONS ? '::error::' : '- ';
  problems.forEach((p) => console.log(prefix + p));
  process.exit(1);
}
console.log('Ready to publish.');
