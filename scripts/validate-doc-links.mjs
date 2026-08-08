import { access, readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

async function markdownFiles(directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['node_modules', 'reports', 'test-results', 'generated', '.playwright-browsers', '.git'].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) output.push(...await markdownFiles(path));
    else if (entry.name.endsWith('.md')) output.push(path);
  }
  return output;
}

const failures = [];
const files = await markdownFiles(resolve('.'));
for (const file of files) {
  const content = await readFile(file, 'utf8');
  const links = [...content.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]?.trim()).filter(Boolean);
  for (const link of links) {
    if (!link || /^(https?:|mailto:|#)/.test(link)) continue;
    const target = link.split('#')[0];
    if (!target) continue;
    try { await access(resolve(dirname(file), target)); }
    catch { failures.push(`${file}: missing ${link}`); }
  }
}
if (failures.length > 0) throw new Error(`Broken internal documentation links:\n${failures.join('\n')}`);
console.log(`Validated internal links across ${files.length} Markdown file(s).`);
