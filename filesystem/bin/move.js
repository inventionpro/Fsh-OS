if (!args[0] || !args[1]) {
  window.consoleprint('Must pass two paths', true);
} else {
  try {
    let one = window.FS.get(args[0]);
    let two = window.FS.get(args[1]);
    if (!Array.isArray(two)) window.consoleprint('Destination must be a folder', true);
    if (Array.isArray(one)) {
      window.consoleprint('Uhhh, moving folders unfinished :D');
    } else {
      window.FS.create(args[1]+'/'+args[0].split('/').slice(-1)[0]);
      window.FS.set(args[1]+'/'+args[0].split('/').slice(-1)[0], one);
      window.FS.delete(args[0]);
      window.consoleprint('Moved '+args[0]+' to '+args[1]);
    }
  } catch(err) {
    window.consoleprint(err, true);
  }
}