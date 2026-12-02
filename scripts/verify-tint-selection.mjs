import assert from 'node:assert/strict';
import {createServer} from 'vite';
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
try {
 const s=await vite.ssrLoadModule('/src/components/simulators/tintSelection.ts');
 const m=await vite.ssrLoadModule('/src/components/simulators/model.ts');
 assert.deepEqual(s.toggleWindow(['on'],'arka'),['on','arka']);
 assert.deepEqual(s.toggleWindow(['on','arka'],'on'),['arka']);
 assert.deepEqual(s.toggleWindow(['arka'],'arka'),[]);
 const original=new URLSearchParams('on=v35&arka=v15&oncam=v80&cam=80&marka=VW');
 const edited=s.applyTone(original,['on','arka'],s.toneFromDarkness(63));
 assert.equal(edited.get('on'),'v37');assert.equal(edited.get('arka'),'v37');
 assert.equal(edited.get('oncam'),'v80');assert.equal(edited.get('cam'),'80');assert.equal(edited.get('marka'),'VW');assert.equal(original.get('on'),'v35');
 assert.equal(m.readTint(edited).tones.on,'v37');
 assert.equal(s.tintOpacity('v37',true),0);
 let previous=-1;
 for(let value=0;value<=95;value++) {const tone=s.toneFromDarkness(value);assert.equal(s.darknessFromTone(tone),value);assert.ok(s.tintOpacity(tone)>previous);previous=s.tintOpacity(tone);}
 assert.equal(s.toneFromDarkness(NaN),'yok');assert.equal(s.toneFromDarkness(200),'v5');
 assert.equal(m.readTint(new URLSearchParams('on=v101&arka=v0')).tones.on,'yok');
 assert.equal(s.applyTone(original,[],'v20').toString(),original.toString());
 console.log('PASS: multi-select toggles, batch tone edit, untouched windows/context, all 96 bar positions, URL parsing and increasing visual opacity.');
} finally {await vite.close();}
