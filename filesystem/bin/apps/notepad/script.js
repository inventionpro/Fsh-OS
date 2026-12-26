let file;
if (window.startAttributes&&window.startAttributes.file) {
  file = window.startAttributes.file;
  document.querySelector('span').innerText = file;
  window.FS.get(file).then(data=>{
    document.querySelector('textarea').value = data;
  });
}
document.querySelector('button').onclick = ()=>{
  if (!file) {
    file = prompt('File path');
    document.querySelector('span').innerText = file;
  }
  window.FS.set(file, document.querySelector('textarea').value);
};