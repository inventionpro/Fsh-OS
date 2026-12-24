if (!args[0]) {
  window.consoleOut('Missing a duration', true);
  return [1];
}
let duration = Number(args[0]);
if (Number.isNaN(duration)||duration<0) {
  window.consoleOut('Invalid duration', true);
  return [2];
}

await new Promise(resolve=>setTimeout(resolve, duration*1000));
return [0];