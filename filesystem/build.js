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
function encode(buffer) {
  let trail = 0;
  let num = 0n;
  let str = '';
  while (trail<buffer.length&&buffer[trail]===0) trail++;
  for (const byte of buffer) num = (num<<8n) | BigInt(byte);
  while (num > 0n) {
    str = dictionary[Number(num%94n)] + str;
    num /= 94n;
  }
  return dictionary[0].repeat(trail) + str;
}

let owners = fs.readFileSync(path.join(root, 'owners.json'), { encoding: 'utf8' });
let content = `let decode=(str)=>{
  let trail=0;let num=0n;let bytes=[];
  while(trail<str.length&&str[trail]===dictionary[0]) trail++;
  for(const char of str.slice(trail)) num=num*94n+BigInt(dictionary.indexOf(char));
  while(num>0n) { bytes.unshift(Number(num&255n)); num >>= 8n; }
  return Uint8Array.from([ ...Array.from({ length: trail }, _=>0), ...bytes ]);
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

    result.push(`${JSON.stringify(entry.name)}:{type:'${entry.isDirectory()?'folder':'file'}',owner:'${owners[relative]??'user'}',created:Date.now(),edited:Date.now(),content:${entry.isDirectory()?
      (await managedir(full)):
      `make(${JSON.stringify(encode(await fs.promises.readFile(full)))},'${inferType(entry.name)}')`}}`);
  }
  return `{${result.join(',')}}`;
}

content += (await managedir(root));

fs.writeFileSync(path.join(root, '../media/files.js'), content);