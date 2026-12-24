if (!args[0]) {
  window.consoleOut('Missing a path', true);
  return [3];
}

let file;
try {
  file = (await window.FS.get(args[0], 'text'));
  if (file.type==='folder') {
    window.consoleOut('Cannot cat folder');
    return [2];
  }
} catch(err) {
  window.consoleOut('Could not get file');
  return [1];
}
window.consoleOut(file.content);
return [0, file.content];