if (!args[0]) {
  window.consoleprint('Must pass path', true);
} else {
  try {
    window.FS.delete(args[0]);
    window.consoleprint('deleted '+args[0]);
  } catch(err) {
    window.consoleprint(err, true);
  }
}