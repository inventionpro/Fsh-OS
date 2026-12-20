if (!args[0]) {
  window.consoleprint('Must pass path', true);
} else {
  let file = '';
  let run = true;
  try {
    file = window.FS.get(args[0]);
    if (Array.isArray(file)) throw new Error('Cannot be directory');
  } catch(err) {
    if (err.message.includes('Missing directory/file')) {
      window.FS.create(args[0]);
      file = '';
    } else {
      window.consoleprint(err.message, true);
      run = false;
    }
  }
  if (run) {
    let max = file.split('\n').length.toString().length;
    window.consoleprint(file.split('\n').map((f,i)=>`${(i+1).toString().padStart(max, ' ')} ${f}`).join('\n'));
    window.consoleprint('Uhhh unfinished :D');
  }
}