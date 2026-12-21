import files from './files.js';
import { default_apps } from './apps.js';

let create = (owner, content)=>({ type: (content instanceof Blob?'file':'folder'), created: Date.now(), edited: Date.now(), owner, content });

export class fs {
  constructor() {
    files.bin.content.apps.content = default_apps;
    this.tree = files;
  }
  async _nav(path, action='', secondary='') {
    let file = this.tree;
    let seg = this.abs(path).split('/');
    seg.shift();
    let parent, k = null;
    seg.forEach((seg,i)=>{
      if (typeof file[seg]==='undefined') {
        if (action==='set') {
          file[seg] = create('user', (seg.includes('.')&&seg.length-1===i)?new Blob(['']):{});
        } else {
          throw new Error(`Missing directory/file: ${seg} from ${path}`);
        }
      }
      parent = file;
      k = seg;
      file = file[seg].content;
    });
    if (typeof parent[k]==='undefined') throw new Error(`Missing directory/file: ${seg.slice(-1)[0]} from ${path}`);
    if (action==='set') {
      parent[k].content = secondary;
      parent[k].edited = Date.now();
      return;
    } else if (action==='del') {
      delete parent[k];
      return;
    }
    let j = structuredClone(parent[k]);
    if (j.type==='folder') {
      j.content = Object.fromEntries(Object.entries(j).map(node=>{ delete node.content; return node }))
      return j;
    }
    if (secondary!=='raw') j.content = await j.content[secondary]()
    return j;
  }
  abs(path) {
    return path
      .replace(/^@\//,'/config/').replace(/^~\//,'/home/').replace(/^#\//,'/bin/')
      .replace(/\/$/, '')
      .replaceAll(' ','_');
  }
  async get(path, type='arrayBuffer') {
    return await this._nav(path, 'get', type);
  }
  async set(path, content) {
    await this._nav(path, 'set', content);
  }
  async delete(path) {
    await this._nav(path, 'del');
  }
}
