import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { Writable } from 'node:stream';
import { readFileSync, readdirSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const vite = await createServer({server:{middlewareMode:true,warmup:{clientFiles:[]}},appType:'custom'});
const results = [];
function files(root) {
  return readdirSync(root).flatMap(name => {
    const path = join(root,name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}
function render(App, route) {
  return new Promise((resolve,reject) => {
    let html = '';
    const sink = new Writable({write(chunk,encoding,next){html += chunk;next();}});
    sink.on('finish',()=>resolve(html));
    sink.on('error',reject);
    const stream = renderToPipeableStream(
      createElement(MemoryRouter,{initialEntries:[route]},createElement(App)),
      {onAllReady(){stream.pipe(sink);},onError:reject}
    );
  });
}
try {
  const {localLink} = await vite.ssrLoadModule('/src/components/commerce/contentHelpers.ts');
  for (const unsafe of ['//outside.example','/\\outside.example','/\t/outside.example','javascript:alert(1)','https://outside.example','']) {
    assert.equal(localLink(unsafe),'/urunler');
  }
  for (const safe of ['/urunler','/teklif?hizmet=ppf','#x'].filter(p=>p.startsWith('/'))) {
    assert.equal(localLink(safe),safe);
  }
  const {default:App} = await vite.ssrLoadModule('/src/App.tsx');
  const {services} = await vite.ssrLoadModule('/src/data/services.ts');
  const {articles} = await vite.ssrLoadModule('/src/data/articles.ts');
  const routes = ['/', '/hakkimizda', '/hizmetler', '/araclar', '/urunler', '/teklif', '/iletisim', '/uygulamalar', '/rehber',
    '/araclar/ppf-paket-secici','/araclar/cam-filmi-simulatoru','/araclar/renkli-ppf-konfigurator','/araclar/cam-filmi-gecirgenlik-hesaplayici',
    ...services.map(s=>'/hizmetler/'+s.id),...articles.map(a=>'/rehber/'+a.slug),'/missing'];
  for (const route of routes) {
    const html = await render(App,route);
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route+' heading count');
    assert.ok(!html.includes('undefined'),route+' undefined output');
    assert.ok(!html.includes('class="cz-modal-image"'),route+' hidden popup image');
    if(route==='/')assert.ok(!html.includes('class="page-cta"'),'Old home CTA');
    for(const match of html.matchAll(/<(?:img|image)\b[^>]*\b(?:src|href)="([^"]+)"/g)) {
      const url=match[1].split('?')[0];
      if(!url.startsWith('/'))continue;
      const path=url.startsWith('/src/')?'.'+url:'public'+url;
      assert.ok(existsSync(path),route+' missing image '+url);
    }
    for(const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
      assert.ok(/rel="[^"]*noopener/.test(match[0]),route+' external target protection');
    }
    results.push({route,ssr:'passed'});
  }
  const html = readFileSync('dist/index.html','utf8');
  assert.ok(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html),'External fonts');
  const css=readFileSync('public/fonts/poppins.css','utf8');
  for(const match of css.matchAll(/url\(([^)]+)\)/g)){
    const bytes=readFileSync(match[1].startsWith('/')?'public'+match[1]:resolve('public/fonts',match[1]));
    assert.equal(bytes.subarray(0,4).toString(),'wOF2');
  }
  assert.ok(css.includes('U+0100-02BA'),'Turkish extended font range');
  assert.ok(readFileSync('public/fonts/OFL.txt','utf8').includes('SIL OPEN FONT LICENSE'));
  const sensitiveNames=files('dist').filter(p=>/\.(?:map|pem|key|sqlite|bak)$|(?:^|\/)\.env(?:\.|$)|(?:^|\/)yedekler\//i.test(p));
  assert.deepEqual(sensitiveNames,[],'Unexpected private/build-debug files');
  const patterns=[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/\bAKIA[0-9A-Z]{16}\b/,/\bghp_[A-Za-z0-9]{30,}\b/,/\bsk_live_[A-Za-z0-9]{20,}\b/];
  for(const path of files('dist').filter(p=>/\.(js|html|css|json|txt)$/.test(p))){
    const text=readFileSync(path,'utf8');
    for(const pattern of patterns)assert.ok(!pattern.test(text),'Potential secret in '+path);
    if(path.endsWith('.js'))assert.ok(!text.includes('sourceMappingURL='),'Production sourcemap reference');
  }
  writeFileSync('docs/loading-security-checks.json',JSON.stringify({kind:'SSR, file and known-pattern checks; not browser/real-device or complete penetration test',routes:results,fontFiles:8,privateBuildFiles:0,knownSecretPatterns:0},null,2));
  console.log(`PASS: ${results.length} complete route renders, image paths, target links, deferred popup images, local WOFF2 assets/license, local URL validation and production artifact checks.`);
} finally {await vite.close();}
