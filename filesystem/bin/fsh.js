async function runCommand(input) {
  input = input.trim();
  // Tokenize
  let tokens = [];
  let current = '';
  let flags = 0;
  for (let i=0; i<input.length; i++) {
    if ([' ',';','\n'].includes(input[i])&&flags===0) {
      tokens.push(current);
      if (input[i]!==' ') tokens.push(input[i]);
      current = '';
      continue;
    }
    current += input[i];
    if (input[i]==='"'&&((flags&2)!==2)) flags ^= 1;
    if (input[i]==="'"&&((flags&1)!==1)) flags ^= 2;
  }
  if (flags!==0) {
    window.consoleOut('Unclosed quotes at '+current, true);
    return [2];
  }
  if (current) tokens.push(current);
  tokens = tokens.filter(l=>l.length);

  // Separate commands
  let lists = [];
  flags = 'n';
  current = [];
  for (let i=0; i<tokens.length; i++) {
    if ([';','|','||','&&'].includes(tokens[i])) {
      lists.push({
        type: flags,
        command: current[0],
        args: current.slice(1)
      });
      flags = ({ ';': 'n', '|': 'p', '||': 'f', '&&': 's' })[tokens[i]];
      current = [];
      continue;
    }
    current.push(tokens[i]);
  }
  if (current.length) lists.push({
      type: flags,
      command: current[0],
      args: current.slice(1)
    });

  // Run
  flags = 0;
  current = [];
  let asyncFunction = Object.getPrototypeOf(async()=>{}).constructor;
  for (let i=0; i<lists.length; i++) {
    if (lists[i].type==='f'&&flags===0) continue;
    if (lists[i].type==='s'&&flags!==0) continue;
    let code;
    try {
      code = (await FS.get(`#/${lists[i].command}.js`, 'text')).content;
    } catch(err) {
      window.consoleOut('Could not find command '+lists[i].command, true);
      return [1];
    }
    let args = lists[i].args;
    if (lists[i].type==='p') args = args.concat(current.slice(1));
    current = await asyncFunction('args', code)(args);
    flags = current[0];
  }
  return current;
}

if (args.length) {
  let command;
  if (['"',"'"].includes(args[0][0])) {
    command = args[0].slice(1, -1);
  } else {
    try {
      command = (await FS.get(args[0])).content;
    } catch(err) {
      window.consoleOut('Could not find file', true);
      return [1];
    }
  }
  return await runCommand(command);
} else {
  window.consoleInput = async(cmd)=>{
    return await runCommand(cmd);
  }
  window.consoleOut('Set shell to fsh');
  return [0];
}