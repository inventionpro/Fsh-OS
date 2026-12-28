import files from './files.js';

let create = (owner, content)=>{
  let type = (content instanceof Blob?'file':'folder');
  let obj = { type, owner, content }
  if (type==='file') {
    obj.created = Date.now();
    obj.edited = Date.now();
  }
  return obj;
};

export class fs {
  constructor() {
    this.tree = files;
  }
  async _nav(path, action='', secondary='') {
    let file = this.tree;
    let segments = this.abs(path).split('/');
    segments.shift();
    // Special case for root
    if (segments.length===1&&segments[0]==='') {
      if (action==='set') throw new Error('Cannot set a folder');
      if (action==='delete') {
        this.tree = {};
        return;
      }
      return create('system', Object.fromEntries(Object.entries(file).map(node=>{ delete node.content; return node })));
    }
    let parent, k = null;
    segments.forEach((seg,i)=>{
      if (typeof file[seg]==='undefined') {
        if (action==='set') {
          file[seg] = create('user', (seg.includes('.')&&segments.length-1===i)?new Blob(['']):{});
        } else {
          throw new Error(`Missing directory/file: ${seg} from ${path}`);
        }
      }
      parent = file;
      k = seg;
      file = file[seg].content;
    });
    if (typeof parent[k]==='undefined') throw new Error(`Missing directory/file: ${segments.slice(-1)[0]} from ${path}`);
    if (action==='set') {
      if (parent[k].type==='folder') throw new Error('Cannot set a folder');
      parent[k].content = secondary;
      parent[k].edited = Date.now();
      return;
    } else if (action==='del') {
      delete parent[k];
      return;
    }
    let j = structuredClone(parent[k]);
    if (j.type==='folder') {
      j.content = Object.fromEntries(Object.entries(j.content).map(node=>{ delete node.content; return node }));
      return j;
    }
    if (secondary!=='raw') j.content = await j.content[secondary]();
    return j;
  }
  abs(path) {
    return path
      .replace(/^@\//,'/config/').replace(/^~\//,'/home/').replace(/^#\//,'/bin/')
      .replace(/(?<!^)\/$/, '');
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
