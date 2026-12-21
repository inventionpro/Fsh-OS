if (!args[0]) {
  window.consoleOut('Must pass path', true);
} else {
  try {
    let file = window.FS.get(args[0]);
    if (Array.isArray(file)) throw new Error('Cannot be directory');
    eval(file);
  } catch(err) {
    window.consoleOut('Error executing js:\n'+err, true);
  }
}