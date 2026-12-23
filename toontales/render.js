const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const mode=process.argv[2];
(async()=>{const s=http.createServer((q,r)=>{const f=path.join(__dirname,q.url=='/'?'index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html'});r.end(fs.readFileSync(f))}).listen(0);const port=s.address().port;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));await p.goto('http://localhost:'+port);await p.waitForFunction('window.ready',{timeout:60000});return p};
const save=async(p,t,f)=>{const d=await p.evaluate(t=>window.frame(t),t);fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'))};
if(mode=='still'){const p=await open();console.log(JSON.stringify(await p.evaluate('window.EV')));fs.mkdirSync('st',{recursive:true});let a=Date.now();for(const t of process.argv.slice(3))await save(p,+t,`st/${(+t).toFixed(2).padStart(5,'0')}.jpg`);console.log('ms/frame',(Date.now()-a)/(process.argv.length-3))}
else{fs.mkdirSync('fr',{recursive:true});const p=await open();const N=Math.round((await p.evaluate('window.EV')).END*30);for(let k=+process.argv[3];k<N;k+=4)await save(p,k/30,`fr/${String(k).padStart(4,'0')}.jpg`)}
await b.close();s.close()})();
