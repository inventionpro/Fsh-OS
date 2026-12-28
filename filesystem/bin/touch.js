if (!args[0]) {
  window.consoleOut('Missing a path', true);
  return [2];
}

try {
  await window.FS.set(args[0], new Blob([''], { type: 'text/plain' }));
  window.consoleOut('Created');
  return [0];
} catch(err) {
  window.consoleOut('Could not create file');
  return [1];
}