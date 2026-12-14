// Unpack Azhan-Portfolio.html into pages/*.html + assets/* + shell.json
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(process.argv[2],'utf8'), out=__dirname;
const a=src.indexOf('const pages='), b=src.lastIndexOf(';const resources='), c=src.lastIndexOf(';const id=');
const pages=JSON.parse(src.slice(a+12,b)), res=JSON.parse(src.slice(b+17,c));
fs.writeFileSync(path.join(out,'shell.json'),JSON.stringify({prefix:src.slice(0,a+12),suffix:src.slice(c),pageOrder:Object.keys(pages),assetOrder:Object.keys(res)}));
fs.mkdirSync(path.join(out,'pages'),{recursive:true});
for(const [k,v] of Object.entries(pages)) fs.writeFileSync(path.join(out,'pages',k+'.html'),v);
for(const [k,v] of Object.entries(res)){const m=v.match(/^data:([^;]+);base64,(.*)$/s);const p=path.join(out,k);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,Buffer.from(m[2],'base64'));}
console.log(Object.keys(pages).length,'pages',Object.keys(res).length,'assets');
