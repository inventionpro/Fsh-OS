let file, type;
if (window.startAttributes&&window.startAttributes.file) {
  FS.get(window.startAttributes.file, 'raw').then(data=>{
    if (data.type!=='file') return;
    type = data.content.type;
    file = window.startAttributes.file;
    document.querySelector('span').innerText = file;
    data.content.text().then(text=>{
      document.querySelector('textarea').value = text;
    });
  });
}
document.querySelector('button').onclick = ()=>{
  if (!file) {
    file = prompt('File path');
    if (!file) return;
    document.querySelector('span').innerText = file;
  }
  FS.set(file, new Blob([document.querySelector('textarea').value], { type: type||'text/plain' }));
};