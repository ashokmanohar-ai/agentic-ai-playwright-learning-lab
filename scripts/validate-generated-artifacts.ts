import { access, readdir, readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import ts from 'typescript';

const root = resolve('generated');
await access(root);
const directories = ['agent-runs', 'plans', 'healing-proposals'];
let checked = 0;
for (const directory of directories) {
  const path = resolve(root, directory);
  if (!path.startsWith(`${root}${sep}`)) throw new Error('Generated directory escaped the approved root.');
  for (const file of await readdir(path)) {
    if (!file.endsWith('.json')) continue;
    JSON.parse(await readFile(resolve(path, file), 'utf8')) as unknown;
    checked += 1;
  }
}
console.log(`Validated ${checked} generated JSON artifact(s) inside ${root}.`);

const specsPath = resolve(root, 'specs');
for (const file of await readdir(specsPath)) {
  if (!file.endsWith('.ts')) continue;
  const source = await readFile(resolve(specsPath, file), 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }, reportDiagnostics: true });
  const errors = result.diagnostics?.filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error) ?? [];
  if (errors.length > 0) throw new Error(`${file} contains ${errors.length} TypeScript syntax error(s).`);
  checked += 1;
}
console.log(`Validated ${checked} total generated artifact(s) inside ${root}.`);
