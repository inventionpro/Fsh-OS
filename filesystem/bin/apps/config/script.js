document.querySelectorAll('button[data-tab]').forEach(btn=>{
  btn.onclick = ()=>{
    document.querySelectorAll('div[data-tab]').forEach(page=>page.style.display='none');
    document.querySelector(`div[data-tab="${btn.getAttribute('data-tab')}"]`).style.display = '';
  };
});
// Style
let rows = document.getElementById('rows');
let cols = document.getElementById('cols');
let type = document.getElementById('bg-type');
let val = document.getElementById('bg-val');
let barPosition = document.getElementById('bar-position');
let barDetached = document.getElementById('bar-detached');
let barBattery = document.getElementById('bar-battery');
let showTime = document.getElementById('show-time');
let time = document.getElementById('time');
FS.get('@/desktop.json', 'text').then(data=>{
  data = JSON.parse(data.content);
  rows.value = data.desktop.rows;
  cols.value = data.desktop.columns;
  type.value = data.background.type;
  val.setAttribute('type', type.value==='color'?'color':'text');
  val.value = data.background.value;
  barPosition.value = data.bar.top?'top':'bottom';
  barDetached.checked = data.bar.detached;
  barBattery.checked = data.bar.battery;
  showTime.checked = data.bar.time;
  time.value = data.bar.timeString.replaceAll('\\n','\\\\n');
  let debounce;
  function update() {
    if (debounce) clearTimeout(debounce);
    debounce = setTimeout(()=>{
      debounce = null;
      FS.set('@/desktop.json', new Blob([JSON.stringify(data)], { type: 'application/json' }));
    }, 200);
  }
  rows.onchange = cols.onchange = ()=>{
    data.desktop.rows = rows.value;
    data.desktop.columns = cols.value;
    update();
  };
  type.onchange = ()=>{
    val.setAttribute('type', type.value==='color'?'color':'text');
  };
  val.onchange = val.oninput = ()=>{
    data.background.type = type.value;
    data.background.value = val.value;
    update();
  };
  barPosition.onchange = ()=>{
    data.bar.top = barPosition.value==='top';
    update();
  };
  barDetached.onchange = ()=>{
    data.bar.detached = barDetached.checked;
    update();
  };
  barBattery.onchange = ()=>{
    data.bar.battery = barBattery.checked;
    update();
  };
  showTime.onchange = ()=>{
    data.bar.time = showTime.checked;
    update();
  };
  time.onchange = ()=>{
    data.bar.timeString = time.value.replaceAll('\\\\n','\\n');
    update();
  };
});
// Openers
window.removeOpener = (type, app)=>{
  FS.get('@/openers.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    data[type] = data[type].filter(ap=>ap!==app);
    if (data[type].length<1&&type!=='@') delete data[type];
    FS.set('@/openers.json', new Blob([JSON.stringify(data)], { type: 'application/json' })).then(window.showOpener);
  });
};
window.addOpener = (type)=>{
  let op = prompt('App id');
  if (!op) return;
  FS.get('@/openers.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    data[type].push(op);
    FS.set('@/openers.json', new Blob([JSON.stringify(data)], { type: 'application/json' })).then(window.showOpener);
  });
};
window.showOpener = ()=>{
  FS.get('@/openers.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    document.querySelector('div[data-tab="openers"]').innerHTML = Object.entries(data)
      .map(open=>`<details><summary>${open[0]==='@'?'Default':open[0]}<button class="add" onclick="window.addOpener('${open[0]}')">+</button></summary>${open[1].map(app=>`<button onclick="window.removeOpener('${open[0]}','${app}')">${app}</button>`).join('')}</details>`)
      .join('');
  });
};
window.showOpener();
// Perms
window.removePerm = (type, app)=>{
  FS.get('@/permissions.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    data[type] = data[type].filter(ap=>ap!==app);
    FS.set('@/permissions.json', new Blob([JSON.stringify(data)], { type: 'application/json' })).then(window.showPerm);
  });
};
window.addPerm = (type)=>{
  FS.get('@/permissions.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    let val;
    if (type==='protected') {
      val = FS.abs(prompt('Path'));
    } else {
      val = prompt('App id');
    }
    if (!val) return;
    data[type].push(val);
    FS.set('@/permissions.json', new Blob([JSON.stringify(data)], { type: 'application/json' })).then(window.showPerm);
  });
};
window.showPerm = ()=>{
  FS.get('@/permissions.json', 'text').then(data=>{
    data = JSON.parse(data.content);
    document.querySelector('div[data-tab="perms"]').innerHTML = Object.entries(data)
      .map(perm=>`<details><summary>${perm[0]}<button class="add" onclick="window.addPerm('${perm[0]}')">+</button></summary>${perm[1].map(app=>`<button onclick="window.removePerm('${perm[0]}','${app}')">${app}</button>`).join('')}</details>`)
      .join('');
  });
};
window.showPerm();