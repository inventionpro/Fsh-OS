if (!args[0] || !args[1]) {
  window.consoleOut('Missing two paths', true);
  return [2];
}

let one;
let two;
try {
  one = await window.FS.get(args[0], 'raw');
  if (one.type==='folder') {
    window.consoleOut('Uhhh, moving folders unfinished :D');
    return [-1];
  }
} catch(err) {
  window.consoleOut('Could not find source file');
  return [1];
}
try {
  two = await window.FS.get(args[1], 'raw');
  two = two.type==='file'?args[1]:args[1]+'/'+args[0].split('/').slice(-1)[0];
} catch(err) {
  two = args[1]
}
await window.FS.set(two, one.content)
await window.FS.delete(args[0])
window.consoleOut('Moved');
return [0];