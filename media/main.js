// Iports and setup
import { fs } from './fs.js';

window.consoleOut = (t,e)=>{if(e){console.error(t)}else{console.log(t)}};
window.consoleClear = ()=>{};
window.consoleInput = ()=>{};

// Create fs and shell
window.consoleOut('Starting FS');
const FS = new fs();
window.FS = FS;
window.consoleOut('FS setup finished');
try {
  window.consoleOut('Starting shell');
  // Hack since we need itself to run itself
  await Object.getPrototypeOf(async()=>{}).constructor('args', (await FS.get('#/fsh.js')).content)([]);
  try {
    let result = await window.consoleInput('tty');
    if (result[0]!==0) throw new Error('Failed tty');
    try {
      result = await window.consoleInput('dt');
      if (result[0]!==0) throw new Error('Failed dt');
    } catch(err) {
      window.consoleOut('Could not load desktop', true);
    }
  } catch(err) {
    window.consoleOut('Fatal, cannot start tty', true);
  }
} catch(err) {
  window.consoleOut('Fatal, cannot start shell', true);
}