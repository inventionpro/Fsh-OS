if (!args[0]) {
  window.consoleprint('Select option, save/load', true);
} else {
  if (args[0]==='save') {
    let a = document.createElement('a');
    a.href = 'data:application/json,'+encodeURIComponent(JSON.stringify(FS.tree));
    a.download = 'fshos-'+Date.now()+'.json';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  } else if (args[0]==='load') {
    let file = document.createElement('input');
    file.type = 'file';
    file.accept = 'application/json';
    file.style.display = 'none';
    document.body.appendChild(file);
    file.onchange = ()=>{
      const reader = new FileReader();
      reader.onload = ()=>{
        window.FS.tree = JSON.parse(reader.result);
        file.remove();
      };
      reader.readAsText(file.files[0], 'UTF-8');
    };
    file.click();
  } else {
    window.consoleprint('Unknown option, save/load', true);
  }
}