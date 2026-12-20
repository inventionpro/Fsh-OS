if (args.length) {
  try {
    (async()=>{
      window.fshrunhook((await FS.get(args[0])).content);
    })();
  } catch(err) {
    window.consoleprint('Error executing fsh file\n'+err, true);
  }
} else {
  window.fshrunhook=async(c)=>{
    let args = c.split(' ');
    let cmd = args.shift();
    try {
      eval((await FS.get(`#/${cmd}.js`)).content);
    } catch(err) {
      window.consoleprint('Error executing fsh:\n'+err, true);
    }
  }
  window.consoleprint('Sarted fsh interpreter');
}