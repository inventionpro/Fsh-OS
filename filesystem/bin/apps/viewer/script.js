if (window.startAttributes&&window.startAttributes.file) {
  document.querySelector('p').style.display = 'none';
  window.FS.get(window.startAttributes.file).then(data=>{
    let supertype = data?.type?.split('/')[0];
    if (!data.type||!['image','video'].includes(supertype)) {
      document.querySelector('span').style.display = '';
      return;
    }
    let url = URL.createObjectURL(data);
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