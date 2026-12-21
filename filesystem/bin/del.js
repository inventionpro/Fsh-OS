if (!args[0]) {
  window.consoleOut('Must pass path', true);
} else {
  try {
    window.FS.delete(args[0]);
    window.consoleOut('deleted '+args[0]);
  } catch(err) {
    window.consoleOut(err, true);
  }
}