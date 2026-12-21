if (!args[0] || !args[1]) {
  window.consoleOut('Must pass two paths', true);
} else {
  try {
    let one = window.FS.get(args[0]);
    let two = window.FS.get(args[1]);
    if (!Array.isArray(two)) window.consoleOut('Destination must be a folder', true);
    if (Array.isArray(one)) {
      window.consoleOut('Uhhh, moving folders unfinished :D');
    } else {
      window.FS.set(args[1]+'/'+args[0].split('/').slice(-1)[0], one);
      window.FS.delete(args[0]);
      window.consoleOut('Moved '+args[0]+' to '+args[1]);
    }
  } catch(err) {
    window.consoleOut(err, true);
  }
}