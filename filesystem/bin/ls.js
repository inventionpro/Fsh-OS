if (!args[0]) {
  window.consoleOut('Missing a path', true);
  return [3];
}

let file;
try {
  file = (await window.FS.get(args[0]));
  if (file.type==='folder') {
    window.consoleOut('Cannot ls file');
    return [2];
  }
} catch(err) {
  window.consoleOut('Could not get folder');
  return [1];
}
window.consoleOut(Object.keys(file.content).join(' '));
return [0];