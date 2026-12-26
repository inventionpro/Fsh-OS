if (window.startAttributes&&window.startAttributes.file) {
  document.querySelector('p').style.display = 'none';
  FS.get(window.startAttributes.file, 'raw').then(data=>{
    if (!data) return;
    let supertype = data.content.type.split('/')[0];
    if (data.type!=='file'||!['image','video'].includes(supertype)) {
      document.querySelector('span').style.display = '';
      return;
    }
    let url = URL.createObjectURL(data.content);
    switch(supertype) {
      case 'image':
        document.querySelector('img').style.display = '';
        document.querySelector('img').src = url;
        break;
      case 'video':
        document.querySelector('video').style.display = '';
        document.querySelector('video').src = url;
        break;
    }
  });
}