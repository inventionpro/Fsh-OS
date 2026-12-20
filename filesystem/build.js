import fs from 'node:fs';
import path from 'node:path';

let root = import.meta.dirname;

let owners = fs.readFileSync(path.join(root, 'owners.json'), { encoding: 'utf8' });
let content = 'let make=base64=>new Blob([Uint8Array.from(atob(base64),c=>c.charCodeAt(0))]);export default ';
async function managedir(dir) {
  let result = [];
  let entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (let entry of entries) {
    if (entry.name==='.gitkeep') continue;
    if (!entry.isDirectory()&&!entry.isFile()) continue;
    let full = path.join(dir, entry.name);
    if (dir===root&&entry.isFile()) continue;
    let relative = path.relative(root, full);

    result.push(`${JSON.stringify(entry.name)}:{type:'${entry.isDirectory()?'folder':'file'}',owner:'${owners[relative]??'user'}',created:Date.now(),edited:Date.now(),content:${entry.isDirectory()?
      (await managedir(full)):
      `make(${JSON.stringify((await fs.promises.readFile(full)).toString('base64'))})`}}`);
  }
  return `{${result.join(',')}}`;
}

content += (await managedir(root));

fs.writeFileSync(path.join(root, '../media/files.js'), content);