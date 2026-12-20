if (window.interval) clearInterval(window.interval);
document.getElementById('app').innerHTML = `<style>
body {
  cursor: text;
  width: 100dvw;
  height: 100dvh;
  margin: 0px;
  color: #fff;
  background: #000;
  overflow: hidden auto;
}
p {
  margin: 0px;
  white-space: break-spaces;
}
#app {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  padding: 5px;
  box-sizing: border-box;
}
code {
  display: block;
}
input {
  border: none;
  outline: none;
  background: transparent;
}
code, input {
  color: #fff;
  font-size: 14px;
  font-family: monospace;
  margin: 0px;
  padding: 0px;
}
p.err {
  color: #d66;
}
</style>
<code></code>
<input autocapitalize="off" name="command">`;
window.consoleprint=(text, error)=>{
  if(error){console.error(text)}else{console.log(text)};
  document.querySelector('code').innerHTML += '<p'+(error?' class="err">':'>')+text.toString().replaceAll('<','&lt;')+'</p>';
}
window.consoleclear=(text)=>{
  Array.from(document.querySelectorAll('code p:not(.e)')).forEach(e=>e.remove());
}
let io = document.querySelector('input');
document.body.onclick=()=>{io.focus()};
let last = '';
io.onkeyup=(evt)=>{
  if (evt.key === 'Enter') {
    io.value = io.value.trim();
    window.consoleprint('> '+io.value);
    if (io.value==='') return;
    window.fshrunhook(io.value);
    last = io.value;
    io.value = '';
  } else if (evt.key === 'ArrowUp') {
    if (io.value === '') io.value = last;
  }
}
consoleprint('Running tty mode');