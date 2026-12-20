if (args.length) {
  try {
    window.fshrunhook(FS.get(args[0]));
  } catch(err) {
    window.consoleprint('Error executing fsh file\n'+err, true);
  }
} else {
  window.fshrunhook=(c)=>{
    let args = c.split(' ');
    let cmd = args.shift();
    try {
      eval(FS.get(`#/${cmd}.js`));
    } catch(err) {
      window.consoleprint('Error executing fsh:\n'+err, true);
    }
  }
  window.consoleprint('Sarted fsh interpreter');
}