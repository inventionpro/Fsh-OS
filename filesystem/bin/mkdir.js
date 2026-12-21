if (!args[0]) {
  window.consoleOut('Missing a path', true);
  return [2];
}

try {
  await window.FS.set(args[0]+'/.temp', '');
  await window.FS.delete(args[0]+'/.temp');
  window.consoleOut('Created');
  return [0];
} catch(err) {
  window.consoleOut('Could not create folder');
  return [1];
}