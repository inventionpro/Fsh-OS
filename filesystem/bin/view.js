let v = '/';
if (args[0]) v = args[0];
try {
  let ff = window.FS.get(v);
  if (Array.isArray(ff)) {
    ff = ff.map(f=>'| '+f).join('\n');
  }
  window.consoleOut(v);
  window.consoleOut(ff);
} catch(err) {
  window.consoleOut(err, true);
}