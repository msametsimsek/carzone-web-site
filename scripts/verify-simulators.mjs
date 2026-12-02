import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToString,renderToPipeableStream} from 'react-dom/server';
import {Writable} from 'node:stream';
import {MemoryRouter} from 'react-router';
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const m=await vite.ssrLoadModule('/src/components/simulators/model.ts');
 assert.equal(m.transmission(80,50),40);assert.equal(m.transmission(0,100),0);assert.equal(m.transmission(100,100),100);
 assert.equal(m.requiredFilm(80,40),50);assert.equal(m.requiredFilm(0,40),null);assert.equal(m.requiredFilm(0,0),100);assert.ok(m.requiredFilm(40,80)>100);
 for(const raw of ['',null,'NaN','Infinity','-1','101'])assert.equal(m.validPercent(raw),false);
 assert.equal(m.validPercent('0'),true);assert.equal(m.percent('0',80),0);
 const tint=m.readTint(new URLSearchParams('cam=0&oncam=v80&on=evil&arka=v15&arkacam=yok'));
 assert.equal(tint.glass,0);assert.equal(tint.tones.on,'yok');assert.equal(tint.tones.arka,'v15');
 const color=m.readColor(new URLSearchParams('renk=evil&yuzey=evil&isik=evil'));
 assert.equal(color.color.id,'original');assert.equal(color.surface.id,'gloss');assert.equal(color.light.id,'studio');
 const q=await vite.ssrLoadModule('/src/components/quote/quote.ts');
 const tintParams=new URLSearchParams('hizmet=cam-filmi&simulator=cam-filmi&arka=v15&cam=80');
 assert.match(q.buildQuoteMessage(q.parseQuote(tintParams)),/Arka yan camlar: %15 VLT/);
 tintParams.set('hizmet','multimedya');assert.deepEqual(q.parseQuote(tintParams).simulator,[]);
 const colorParams=new URLSearchParams('hizmet=ppf&simulator=renkli-ppf&renk=blue&yuzey=matte&paket=hood');
 const msg=q.buildQuoteMessage(q.parseQuote(colorParams));assert.match(msg,/Okyanus mavisi \/ Mat/);assert.match(msg,/Ön Kaput/);
 const {articles}=await vite.ssrLoadModule('/src/data/articles.ts');assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
 const cases=[['ToolsPage','/araclar','Aracınız için keşif araçları'],['TintSimulatorPage','/araclar/cam-filmi-simulatoru?arka=v15&cam=80','Cam filmi simülatörü'],['ColorPpfPage','/araclar/renkli-ppf-konfigurator?renk=blue','Renkli PPF konfigüratörü'],['VltCalculatorPage','/araclar/cam-filmi-gecirgenlik-hesaplayici?cam=80&filmvlt=50','%40'],['GuidePage','/rehber?q=bulunmaz','Bu aramayla eşleşen rehber yok.']];
 for(const [file,url,expected] of cases){const {default:Page}=await vite.ssrLoadModule('/src/pages/'+file+'.tsx');const html=renderToString(createElement(MemoryRouter,{initialEntries:[url]},createElement(Page)));assert.ok(html.includes(expected),url);assert.equal((html.match(/<h1/g)||[]).length,1);}
 const {default:Calc}=await vite.ssrLoadModule('/src/pages/VltCalculatorPage.tsx');
 const invalid=renderToString(createElement(MemoryRouter,{initialEntries:['/?cam=-5&filmvlt=50']},createElement(Calc)));assert.ok(invalid.includes('<strong>—</strong>'));assert.ok(!invalid.includes('NaN'));
 const {default:App}=await vite.ssrLoadModule('/src/App.tsx');
 for(const url of ['/araclar','/araclar/cam-filmi-simulatoru','/araclar/renkli-ppf-konfigurator','/araclar/cam-filmi-gecirgenlik-hesaplayici','/rehber',...articles.map(a=>'/rehber/'+a.slug),'/iletisim?hizmet=ppf&simulator=renkli-ppf&renk=green']){
  const html=await new Promise((resolve,reject)=>{let output='';const sink=new Writable({write(chunk,encoding,next){output+=chunk;next();}});sink.on('finish',()=>resolve(output));const stream=renderToPipeableStream(createElement(MemoryRouter,{initialEntries:[url]},createElement(App)),{onAllReady(){stream.pipe(sink)},onError:reject});});
  assert.equal((html.match(/<h1/g)||[]).length,1,url);assert.ok(!html.includes('Sayfa Bulunamadı'),url);
 }
 console.log('PASS: VLT boundaries, invalid inputs, URL defaults, service isolation, quote context, five page renders, all new routes and six articles.');
}finally{await vite.close();}
