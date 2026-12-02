import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const html=readFileSync('dist/index.html','utf8');
const script=html.match(/<script\b[^>]*src="([^"]*\/assets\/[^\"]+)"/);
assert.ok(script,'Built module URL missing');
const base=script[1].slice(0,script[1].indexOf('/assets/')+1);
assert.ok(base.startsWith('/') && base.endsWith('/'));
for(const match of html.matchAll(/(?:src|href)="([^\"]+)"/g)){
 const url=match[1].split('?')[0];
 if(!url.startsWith('/'))continue;
 assert.ok(url.startsWith(base),'Asset escaped deployment base: '+url);
 assert.ok(existsSync('dist/'+url.slice(base.length)),'Missing built asset '+url);
}
for(const route of ['hizmetler','hizmetler/ppf','urunler','iletisim','teklif','araclar/cam-filmi-simulatoru','araclar/renkli-ppf-konfigurator','araclar/ppf-paket-secici','rehber']){
 assert.equal(readFileSync('dist/'+route+'/index.html','utf8'),html,'Route shell '+route);
}
assert.equal(readFileSync('dist/404.html','utf8'),html);
assert.ok(existsSync('dist/.nojekyll'));
const css=readFileSync('dist/fonts/poppins.css','utf8');
for(const match of css.matchAll(/url\(([^)]+)\)/g)){
 const url=match[1];
 assert.ok(!url.startsWith('/'),'Root-only font URL');
 assert.ok(existsSync(resolve('dist/fonts',url)),'Missing relative font '+url);
}
function walk(path){return readdirSync(path).flatMap(name=>{const p=path+'/'+name;return statSync(p).isDirectory()?walk(p):[p];});}
assert.ok(!walk('dist').some(p=>/\.map$|(?:^|\/)\.env(?:\.|$)|(?:^|\/)yedekler\//.test(p)),'Private/debug artifact');
console.log('PASS: Pages base '+base+', HTML assets, nested route entry files, fonts, 404 shell and artifact exclusions.');
