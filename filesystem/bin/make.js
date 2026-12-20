if (!args[0]) {
  window.consoleprint('Must pass path', true);
} else {
  try {
    window.FS.create(args[0]);
    window.consoleprint('created '+args[0]);
  } catch(err) {
    window.consoleprint(err, true);
  }
}