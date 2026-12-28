let current = '/home';
let main = document.getElementById('main');

let formatDate = date=>new Date(date).toLocaleString(navigator, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function showTop() {
  document.getElementById('path').innerText = (current.length?'':'/') + current;
}
showTop();

async function traverse(path) {
  let data = (await FS.get(path)).content;
  let inner = Object.entries(data)
    .filter(node=>node[1].type==='folder');
  let n = path.split('/').slice(-1)[0];
  let content = `<button onclick="current='${path}';showTop();showContents();">${n.length?n:'/'}</button>`;
  if (inner.length<1) {
    return content;
  } else {
    inner = await Promise.all(inner.map(node=>traverse(path+(path==='/'?'':'/')+node[0])));
    return `<details><summary>${content}</summary>${inner.join('')}</details>`;
  }
}
traverse('/').then(content=>{ document.getElementById('folders').innerHTML = content });

function entryClick(f) {
  if (f.includes('.')) {
    window.openFile(current+(current==='/'?'':'/')+f);
  } else {
    current += (current==='/'?'':'/')+f;
    showTop();
    showContents();
  }
}
function showContents() {
  FS.get(current).then(data=>{
    main.innerHTML = '<div><span>Name</span><span>Edited</span><span>Created</span></div>'+Object.entries(data.content)
      .toSorted((a,b)=>b[1].type.localeCompare(a[1].type)||a[0].localeCompare(b[0]))
      .map(file=>`<button onclick="entryClick('${file[0]}')">${file[1].type==='folder'?'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256"><path d="M0 39C0 27.9543 8.95431 19 20 19H98.4851C103.925 19 109.131 21.2163 112.902 25.1378L126.098 38.8622C129.869 42.7837 135.075 45 140.515 45H236C247.046 45 256 53.9543 256 65V217C256 228.046 247.046 237 236 237H20C8.95431 237 0 228.046 0 217V39Z"/></svg> ':''}<span>${file[0]}</span>${file[1].type==='file'?`<span>${formatDate(file[1].edited)}</span><span>${formatDate(file[1].created)}</span>`:''}</button>`)
      .join('');
  });
}
showContents();

function showCreateInput(val) {
  main.insertAdjacentHTML('afterbegin', '<input>');
  let input = main.querySelector('input');
  input.value = val?.name??'newfile.txt';
  input.focus();
  input.setSelectionRange(0, input.value.indexOf('.'));
  let createFile = async()=>{
    let path = current+(current==='/'?'':'/')+input.value;
    if (val&&path.includes('.')) {
      let con = await val[val.type.startsWith('text/')?'text':'arrayBuffer']();
      await FS.set(path, new Blob([con], { type: val.type }));
    }
    showContents();
  };
  input.onkeyup = (evt)=>{
    if (evt.key==='Enter') createFile();
  };
  input.onblur = createFile;
}
document.getElementById('create').onclick = ()=>{
  showCreateInput();
};
document.getElementById('upload-in').onchange = (evt)=>{
  let file = evt.target.files[0];
  evt.target.value = '';
  if (!file) return;
  showCreateInput(file);
};