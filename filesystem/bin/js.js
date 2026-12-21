if (!args[0]) {
  window.consoleOut('Missing a path or string', true);
  return [1];
}
if (['"',"'"].includes(args[0][0])) {
  eval(args[0].slice(1,-1));
  return [0];
} else {
  try {
    let file = await window.FS.get(args[0], 'text');
    if (file.type==='folder') {
      window.consoleOut('Cannot execute folder', true);
      return [2];
    }
    eval(file.content);
    return [0];
  } catch(err) {
    window.consoleOut('Error while executing js: '+err, true);
    return [3];
  }
}