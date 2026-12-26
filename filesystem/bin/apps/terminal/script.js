window.consoleOut=(text, error)=>{
  document.querySelector('span').innerHTML += '<span'+(error?' class="err">':'>')+text.toString().replaceAll('<','&lt;')+'</span>';
  document.querySelector('span').scrollTop = document.querySelector('span').scrollHeight;
}
window.consoleClear=()=>{
  Array.from(document.querySelectorAll('span span:not(.e)')).forEach(e=>e.remove());
}
let io = document.querySelector('input');
document.body.onclick=()=>{io.focus()};
let last = '';
io.onkeyup=(evt)=>{
  if (evt.key === 'Enter') {
    io.value = io.value.trim();
    window.consoleOut('> '+io.value, false);
    if (io.value==='') return;
    window.runCommand(io.value);
    last = io.value;
    io.value = '';
  } else if (evt.key === 'ArrowUp') {
    if (io.value === '') io.value = last;
  }
}