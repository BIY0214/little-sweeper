const {spawnSync}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const files=fs.readdirSync(__dirname).filter(x=>x.endsWith('.cjs')&&x!=='run.cjs').sort();
if(files.length!==14)throw Error(`Expected 14 suites, found ${files.length}`);
for(const file of files){
  process.stdout.write(`\n--- ${file} ---\n`);
  const result=spawnSync(process.execPath,[path.join(__dirname,file)],{cwd:root,stdio:'inherit',timeout:60000});
  if(result.error)throw result.error;
  if(result.status!==0)process.exit(result.status||1);
}
console.log(`\nPASS: ${files.length} logic suites.`);
