// A tiny lint: GitHub annotations for loose equality (error), stray
// console.log (warning) and TODOs (notice).
import { readFileSync, readdirSync } from 'node:fs';

let failed = false;
const files = readdirSync('src').filter((name) => /\.(js|jsx)$/.test(name));
console.log('::group::Files checked');
console.log(files.join('\n'));
console.log('::endgroup::');
for (const name of files) {
  const path = `src/${name}`;
  readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
    const at = `file=${path},line=${i + 1}`;
    if (/[^=!]==[^=]/.test(line)) {
      console.log(`::error ${at},title=Loose equality::Use === instead of ==`);
      failed = true;
    }
    if (line.includes('console.log')) {
      console.log(`::warning ${at},title=Stray log::Remove console.log before merging`);
    }
    if (line.includes('TODO')) {
      console.log(`::notice ${at}::${line.trim()}`);
    }
  });
}
console.log(failed ? 'Lint found errors' : 'Lint is clean');
process.exit(failed ? 1 : 0);
