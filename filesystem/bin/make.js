if (!args[0]) {
  window.consoleOut('Must pass path', true);
} else {
  try {
    window.FS.set(args[0], new Blob(['']));
    window.consoleOut('created '+args[0]);
  } catch(err) {
    window.consoleOut(err, true);
  }
}