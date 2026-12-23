import fs from 'node:fs';
import path from 'node:path';
let root = import.meta.dirname;

// General type, not exact
function inferType(name) {
  if ((/\.(txt|js|json)$/i).test(name)) return 'text/plain';
  if ((/\.(png|jpg|jpeg|webp|gif|avif)$/i).test(name)) return 'image/png';
  return 'application/octet-stream';
}
const dictionary = " !#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~";
const base = BigInt(dictionary.length);
function encode(buffer) {
  let trail = 0;
  let num = 0n;
  let str = '';
  while (trail<buffer.length&&buffer[trail]===0) trail++;
  for (const byte of buffer) num = (num<<8n) | BigInt(byte);
  while (num > 0n) {
    str = dictionary[Number(num%base)] + str;
    num /= base;
  }
  return dictionary[0].repeat(trail) + str;
}

let owners = JSON.parse(fs.readFileSync(path.join(root, 'owners.json'), { encoding: 'utf8' }));
let content = `const dictionary = ${JSON.stringify(dictionary)};
const base = ${base}n;
let decode=(str)=>{
  let trail=0;let num=0n;let bytes=[];
  while(trail<str.length&&str[trail]===dictionary[0]) trail++;
  for(const char of str.slice(trail)) num=num*base+BigInt(dictionary.indexOf(char));
  while(num>0n) { bytes.unshift(Number(num&255n)); num >>= 8n; }
  while(trail>0) { bytes.unshift(0); trail--; }
  return Uint8Array.from(bytes);
}
let make=(str,type)=>new Blob([decode(str)],{type});
export default `;
async function managedir(dir) {
  let result = [];
  let entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (let entry of entries) {
    if (entry.name==='.gitkeep') continue;
    if (!entry.isDirectory()&&!entry.isFile()) continue;
    let full = path.join(dir, entry.name);
    if (dir===root&&entry.isFile()) continue;
    let relative = path.relative(root, full);

    result.push(`${JSON.stringify(entry.name)}:{type:'${entry.isDirectory()?'folder':'file'}',owner:${JSON.stringify(owners[relative]??'user')},created:Date.now(),edited:Date.now(),content:${entry.isDirectory()?
      (await managedir(full)):
      `make(${JSON.stringify(encode(await fs.promises.readFile(full)))},'${inferType(entry.name)}')`}}`);
  }
  return `{${result.join(',')}}`;
}

content += (await managedir(root));

fs.writeFileSync(path.join(root, '../media/files.js'), content);