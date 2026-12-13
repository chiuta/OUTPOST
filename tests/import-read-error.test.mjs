// node tests/import-read-error.test.mjs (needs playwright)
import {chromium} from 'playwright';
import {fileURLToPath} from 'url';import {dirname,join} from 'path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+root+'/index.html');
await p.evaluate(()=>{FileReader.prototype.readAsText=function(){const s=this;setTimeout(()=>s.onerror&&s.onerror(new Event('error')),0)}});
await p.setInputFiles('#importFile',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{}')});
await p.waitForFunction(()=>/could not be read|nu a putut/.test(document.body.innerText),null,{timeout:5000});
console.log('ok',errs);
if(errs.length)process.exit(1);
await b.close();
