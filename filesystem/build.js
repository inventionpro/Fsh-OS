const fs = require('node:fs');
const path = require('node:path');

let owners = fs.readFileSync(path.join(__dirname, 'owners.json'), { encoding: 'utf8' });
let content = 'let make=base64=>new Blob([Uint8Array.from(atob(base64),c=>c.charCodeAt(0))]);export default ';
async function managedir(dir) {
  let result = [];
  let entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (let entry of entries) {
    if (entry.name==='.gitkeep') continue;
    if (!entry.isDirectory()&&!entry.isFile()) continue;
    let full = path.join(dir, entry.name);
    if (dir===__dirname&&entry.isFile()) continue;
    let relative = path.relative(__dirname, full);

    result.push(`${JSON.stringify(entry.name)}:{type:'${entry.isDirectory()?'folder':'file'}',owner:'${owners[relative]??'user'}',created:Date.now(),edited:Date.now(),content:make(${entry.isDirectory()?
      (await managedir(full)):
      JSON.stringify((await fs.promises.readFile(full)).toString('base64'))})}`);
  }
  return `{${result.join(',')}}`;
}

content += (await managedir(__dirname));

fs.writeFileSync(path.join(__dirname, '../media/files.js'), content);