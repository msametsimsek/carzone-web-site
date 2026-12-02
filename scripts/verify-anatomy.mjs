import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
const vite = await createServer({server:{middlewareMode:true},appType:'custom'});
try {
 const {default:Anatomy}=await vite.ssrLoadModule('/src/components/product-anatomy/ProductAnatomy.tsx');
 const {AnatomyQuoteSummary}=await vite.ssrLoadModule('/src/components/product-anatomy/AnatomyQuoteSummary.tsx');
 for (const [mode,count] of [['ppf',4],['multimedia',5]]) {
  const html=renderToString(createElement(MemoryRouter,null,createElement(Anatomy,{initialMode:mode})));
  assert.equal((html.match(/class="ca-layer /g)||[]).length,count);
  assert.ok(html.includes('role="tablist"'));
  if (mode === 'multimedia') { assert.ok(html.includes(`anatomy=${mode}`)); assert.ok(html.includes('katman=')); }
  else { assert.ok(html.includes('/araclar/ppf-paket-secici?')); assert.equal(html.includes('ca-cover-car'),false); }
  assert.equal(html.includes('NaN'),false);
  assert.equal(html.includes('src="undefined"'),false);
 }
 const renderSummary=url=>renderToString(createElement(MemoryRouter,{initialEntries:[url]},createElement(AnatomyQuoteSummary)));
 const quote=renderSummary('/iletisim?anatomy=ppf&katman=tpu&paket=hood&paket=bumper');
 assert.ok(quote.includes('Ön Kaput, Ön Tampon'));
 assert.ok(quote.includes('Darbe emici TPU'));
 assert.equal(renderSummary('/iletisim?anatomy=unknown&katman=unknown'),'');
 const invalid=renderSummary('/iletisim?anatomy=ppf&katman=unknown&paket=unknown');
 assert.equal(invalid.includes('unknown'),false);
 const media=renderSummary('/iletisim?anatomy=multimedia&katman=mainboard&paket=hood');
 assert.ok(media.includes('İşlemci / DSP'));
 assert.equal(media.includes('Ön Kaput'),false);
 console.log('Anatomy SSR: both modes, 4/5 layers, quote context, invalid input and mode isolation passed.');
 console.log('These checks do not replace real-browser interaction or physical-device tests.');
} finally {await vite.close()}
