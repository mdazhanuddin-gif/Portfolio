// Rebuild Azhan-Portfolio.html from pages/*.html + assets/*. New files are appended after the original order.
const fs=require('fs'),path=require('path');
const dir=__dirname, shell=JSON.parse(fs.readFileSync(path.join(dir,'shell.json'),'utf8'));
const mime={'.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.pdf':'application/pdf','.js':'text/javascript'};
const pageNames=[...shell.pageOrder,...fs.readdirSync(path.join(dir,'pages')).filter(f=>f.endsWith('.html')).map(f=>f.replace(/\.html$/,'')).filter(n=>!shell.pageOrder.includes(n))];
const pages={};for(const n of pageNames)pages[n]=fs.readFileSync(path.join(dir,'pages',n+'.html'),'utf8');
const all=fs.readdirSync(path.join(dir,'assets')).map(f=>'assets/'+f);
const used=new Set();for(const v of Object.values(pages))for(const m of v.matchAll(/\{\{(assets\/[^}]+)\}\}/g))used.add(m[1]);
const missing=[...used].filter(k=>!all.includes(k));if(missing.length){console.error('MISSING ASSETS',missing);process.exit(1)}
const assetNames=[...shell.assetOrder.filter(k=>all.includes(k)),...all.filter(k=>!shell.assetOrder.includes(k))].filter(k=>used.has(k));
const res={};for(const k of assetNames)res[k]=`data:${mime[path.extname(k)]};base64,`+fs.readFileSync(path.join(dir,k)).toString('base64');
const enc=o=>JSON.stringify(o).replace(/</g,'\\u003c');
const out=shell.prefix+enc(pages)+';const resources='+enc(res)+shell.suffix;
fs.writeFileSync(process.argv[2]||path.join(dir,'..','Azhan-Portfolio.html'),out);
console.log('pages:',pageNames.join(', '),'| assets:',assetNames.length,'| unused dropped:',all.filter(k=>!used.has(k)).join(', ')||'none','|',(out.length/1048576).toFixed(2),'MB');
