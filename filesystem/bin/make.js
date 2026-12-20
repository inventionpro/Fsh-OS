if (!args[0]) {
  window.consoleprint('Must pass path', true);
} else {
  try {
    window.FS.set(args[0], new Blob(['']));
    window.consoleprint('created '+args[0]);
  } catch(err) {
    window.consoleprint(err, true);
  }
}