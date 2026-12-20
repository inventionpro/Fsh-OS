import files from './files.js';
import { default_apps } from './apps.js';

let create = (owner, content)=>({ type: (content instanceof Blob?'file':'folder'), created: Date.now(), edited: Date.now(), owner, content });

export class fs {
  constructor() {
    files.bin.content.apps.content = default_apps;
    this.tree = files;
  }
  async _nav(path, secondary='', content='') {
    let file = this.tree;
    let seg = this.abs(path).split('/');
    seg.shift();
    let parent, k = null;
    seg.forEach((s,i)=>{
      if (typeof file[s]==='undefined') {
        if (secondary==='set') {
          file[s] = create('user', (s.includes('.')&&seg.length-1===i)?new Blob(['']):{});
        } else {
          throw new Error('Missing directory/file: '+s+' from '+path);
        }
      }
      parent = file;
      k = s;
      file = file[s].content;
    });
    if (typeof file==='undefined') throw new Error('Missing directory/file: '+seg.slice(-1)[0]+' from '+path);
    if (secondary==='set') {
      parent[k].content = content;
      return;
    } else if (secondary==='del') {
      delete parent[k];
      return;
    }
    let j = structuredClone(parent[k]);
    if (j.type==='folder') {
      j.content = Object.fromEntries(Object.entries(j).map(node=>{ delete node.content; return node }))
      return j;
    }
    j.content = await j.content.[j.content.type.startsWith('text/')?'text':'arrayBuffer']()
    return j;
  }
  abs(path) {
    return path
      .replace(/^@\//,'/config/').replace(/^~\//,'/home/').replace(/^#\//,'/bin/')
      .replace(/\/$/, '')
      .replaceAll(' ','_');
  }
  async get(path) {
    return await this._nav(path);
  }
  async set(path, content) {
    await this._nav(path, 'set', content);
  }
  async delete(path) {
    await this._nav(path, 'del');
  }
}
