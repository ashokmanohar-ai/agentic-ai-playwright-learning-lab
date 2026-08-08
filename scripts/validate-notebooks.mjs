import { readdir, readFile } from 'node:fs/promises';

const files = (await readdir('notebooks')).filter(file => file.endsWith('.ipynb'));
if (files.length === 0) throw new Error('No notebooks found.');
for (const file of files) {
  const notebook = JSON.parse(await readFile(`notebooks/${file}`, 'utf8'));
  if (notebook.nbformat !== 4 || !Array.isArray(notebook.cells) || notebook.cells.length < 2) throw new Error(`${file} is not a valid learning notebook.`);
  for (const cell of notebook.cells) {
    if (!['markdown', 'code', 'raw'].includes(cell.cell_type)) throw new Error(`${file} contains an invalid cell type.`);
  }
}
console.log(`Validated ${files.length} Jupyter notebook(s).`);
