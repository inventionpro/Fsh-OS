if (!args[0]) {
  window.consoleOut('Missing command', true);
  return [1];
}

let time = Date.now();
await window.consoleInput(args.join(' '));
time = Date.now() - time;

window.consoleOut(`real ${Math.floor(time/60000)}m${(time/1000)%60}s`)
return [0, time];