const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p));
new vm.Script(read('game.js').toString('utf8'),{filename:'game.js'});
const html=read('index.html').toString('utf8');
for(const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)){
  const p=m[1].split(/[?#]/)[0];
  if(!p||/^(?:https?:|data:|mailto:)/.test(p))continue;
  assert(fs.existsSync(path.join(root,p)),`Missing HTML asset: ${p}`);
}
const audio=fs.readdirSync(path.join(root,'audio')).filter(p=>p.endsWith('.ogg'));
assert.equal(audio.length,18);
for(const p of audio)assert.equal(read('audio/'+p).subarray(0,4).toString(),'OggS',p);
const icons=fs.readdirSync(path.join(root,'icons')).filter(p=>p.endsWith('.svg'));
assert.equal(icons.length,7);
for(const p of icons)assert(read('icons/'+p).toString().includes('<svg'),p);
for(const p of ['THREE-LICENSE.txt','icons/LICENSE.txt','audio/ASSET-LICENSES.txt'])assert(read(p).length>0);
console.log('PASS: JavaScript syntax, HTML assets, 18 OGG files, 7 SVG files and license files.');
