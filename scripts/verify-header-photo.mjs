import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {MemoryRouter} from 'react-router';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
try {
 const {default:Header}=await vite.ssrLoadModule('/src/components/layout/Header.tsx');
 const html=renderToString(createElement(MemoryRouter,{initialEntries:['/araclar/cam-filmi-simulatoru']},createElement(Header)));
 for(const group of ['services','tools'])assert.match(html,new RegExp('id="cz-subnav-'+group+'"[^>]*hidden'));
 for(const id of ['multimedya','ambiyans','ppf','cam-filmi','facelift','paket-donusumu'])assert.ok(html.includes('href="/hizmetler/'+id+'"'));
 const {toolLinks}=await vite.ssrLoadModule('/src/components/simulators/model.ts');
 for(const tool of toolLinks)assert.ok(html.includes('href="'+tool.to+'"'));
 assert.ok(html.includes('aria-controls="cz-subnav-tools"'));
 const {default:Car}=await vite.ssrLoadModule('/src/components/simulators/TintCar.tsx');
 const props={values:{oncam:'v80',on:'v35',arka:'v15',arkacam:'v15'},glass:80,selected:['on','arka'],onSelect:()=>{},original:false,night:false};
 const car=renderToString(createElement(Car,props));
 assert.ok(car.includes('/images/simulators/car-side.webp'));assert.ok(car.includes('viewBox="0 0 1600 893"'));
 assert.equal((car.match(/class="cz-window"/g)||[]).length,2);
 assert.equal((car.match(/Bu açıdan görünmez/g)||[]).length,2);
 const source=renderToString(createElement(Car,{...props,original:true}));
 assert.equal((source.match(/fill-opacity="0"/g)||[]).length,2);
 const {sideArtwork}=await vite.ssrLoadModule('/src/components/simulators/vehicleArtwork.ts');
 assert.ok(createHash('sha256').update(readFileSync('public'+sideArtwork.image)).digest('hex') === 'b5f8cf6e8cd2613f1a87ac57615cca62daf8339e3baca15f697c62d3ae21cfe7');
 console.log('PASS: dropdown destinations and disclosure markup, side photo bytes, two glass masks, hidden-glass controls, original-photo comparison. Browser gestures not verified.');
} finally {await vite.close();}
