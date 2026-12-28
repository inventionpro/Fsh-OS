import fs from 'node:fs';
import path from 'node:path';
let root = import.meta.dirname;

const typing = {
  txt: 'text/plain',
  html: 'text/html',
  css: 'text/css',
  js: 'text/javascript',
  json: 'application/json',
  png: 'image/png',
  jpg: 'image/jpeg',
  svg: 'image/svg+xml'
};
function inferType(name) {
  if (!name.includes('.')) return 'application/octet-stream';
  return typing[name.split('.').slice(-1)[0]] || 'application/octet-stream';
}

let owners = JSON.parse(fs.readFileSync(path.join(root, 'owners.json'), { encoding: 'utf8' }));
let content = 'let m=(i,type)=>new Blob([type.startsWith("text/")?i:Uint8Array.from(atob(i),c=>c.charCodeAt(0))],{type});export default ';
async function managedir(dir) {
  let result = [];
  let entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (let entry of entries) {
    if (entry.name==='.gitkeep') continue;
    if (!entry.isDirectory()&&!entry.isFile()) continue;
    let full = path.join(dir, entry.name);
    if (dir===root&&entry.isFile()) continue;
    let relative = path.relative(root, full);
    let type = inferType(entry.name);
    result.push(`${JSON.stringify(entry.name)}:{type:'${entry.isDirectory()?'folder':'file'}',owner:${JSON.stringify(owners[relative]??'user')},${entry.isDirectory()?'':'created:Date.now(),edited:Date.now(),'}content:${entry.isDirectory()?
      (await managedir(full)):
      `m(${JSON.stringify((await fs.promises.readFile(full, type.startsWith('text/')?{ encoding: 'utf8' }:{})).toString(type.startsWith('text/')?'':'base64'))},'${type}')`}}`);
  }
  return `{${result.join(',')}}`;
}

content += (await managedir(root));

fs.writeFileSync(path.join(root, '../media/files.js'), content.replaceAll('\\r\\n','\\n'));