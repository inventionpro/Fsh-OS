import files from 'files.js';
import { default_apps } from './apps.js';

let create = (owner, content)=>({ type: (content instanceof Blob?'file':'folder'), created: Date.now(), edited: Date.now(), owner, content });

export class fs {
  constructor() {
    files.bin.content.apps.content = default_apps;
    this.tree = files;
  }
  _nav(path, create, secondary='', content='') {
    let file = this.tree;
    let seg = this.abs(path).split('/');
    seg.shift();
    let parent, k = null;
    seg.forEach((s,i)=>{
      if (typeof file[s]==='undefined') {
        if (create) {
          file[s] = (s.includes('.')&&seg.length-1===i)?'':{};
        } else {
          throw new Error('Missing directory/file: '+s+' from '+path);
        }
      }
      parent = file;
      k = s;
      file = file[s];
    });
    if (typeof file==='undefined') throw new Error('Missing directory/file: '+seg.slice(-1)[0]+' from '+path);
    if (secondary==='set') {
      parent[k] = content;
      return;
    } else if (secondary==='del') {
      delete parent[k];
      return;
    }
    if (typeof file === 'object' && !Array.isArray(file) && !(file instanceof Blob || file.toString()==='[object Blob]')) return Object.keys(file);
    return file;
  }
  abs(path) {
    return path
      .replace(/^@\//,'/config/').replace(/^~\//,'/home/').replace(/^#\//,'/bin/')
      .replace(/\/$/, '')
      .replaceAll(' ','_');
  }
  get(path) {
    return this._nav(path, false);
  }
  set(path, content) {
    this._nav(path, false, 'set', content);
  }
  create(path) {
    this._nav(path, true);
  }
  delete(path) {
    this._nav(path, false, 'del');
  }
}
