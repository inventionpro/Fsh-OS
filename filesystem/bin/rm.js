if (!args[0]) {
  window.consoleOut('Missing a path', true);
  return [2];
}

try {
  await window.FS.delete(args[0]);
  window.consoleOut('Deleted');
  return [0];
} catch(err) {
  window.consoleOut('Could not delete file');
  return [1];
}