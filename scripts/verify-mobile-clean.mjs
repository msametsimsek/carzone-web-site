import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
const vite=await createServer({server:{middlewareMode:true,warmup:{clientFiles:[]}},appType:'custom'});
const render=(Component,url='/')=>renderToString(createElement(MemoryRouter,{initialEntries:[url]},createElement(Component)));
try {
 const {default:Home}=await vite.ssrLoadModule('/src/pages/HomePage.tsx');
 const {default:Mobile}=await vite.ssrLoadModule('/src/components/layout/MobileTabBar.tsx');
 const {default:Products}=await vite.ssrLoadModule('/src/pages/ProductsPage.tsx');
 const {default:Hero}=await vite.ssrLoadModule('/src/components/sections/Hero.tsx');
 const {services}=await vite.ssrLoadModule('/src/data/services.ts');
 const {toolLinks}=await vite.ssrLoadModule('/src/components/simulators/model.ts');
 const home=render(Home),menu=render(Mobile),products=render(Products),hero=render(Hero);
 assert.ok(home.includes('class="cz-home-page"'));
 assert.equal((home.match(/<h1[ >]/g)||[]).length,1);
 assert.equal((home.match(/cz-product-card cz-product-preview/g)||[]).length,3);
 assert.equal((home.match(/class="cz-product-mobile-link"/g)||[]).length,3);
 assert.equal((products.match(/class="cz-product-order-toggle"/g)||[]).length,3);
 assert.ok(!products.includes('cz-product-preview'));
 assert.ok(products.includes('https://wa.me/905528527619?text='));
 assert.ok(products.includes('target="_blank"'));
 assert.ok(products.includes('Adet / talep sayısı'));
 assert.ok(products.includes('Marka / model / yıl'));
 assert.ok(hero.indexOf('class="cz-hs-copy"')<hero.indexOf('class="cz-hs-visual"'));
 assert.ok(hero.indexOf('class="cz-hs-visual"')<hero.indexOf('class="cz-hs-actions"'));
 assert.ok(hero.includes('type="range"'));
 assert.ok(hero.includes('aria-valuetext="PPF örneği yüzde 50'));
 assert.equal((menu.split('</nav>')[0].match(/class="mobile-tab(?: |")/g)||[]).length,5);
 assert.equal((menu.match(/role="tab"/g)||[]).length,3);
 assert.equal((menu.match(/role="tabpanel"/g)||[]).length,3);
 assert.equal((menu.match(/aria-selected="true"/g)||[]).length,1);
 assert.equal((menu.match(/ hidden=""/g)||[]).length,2);
 assert.ok(menu.includes('aria-haspopup="dialog"'));
 assert.ok(menu.includes('aria-label="Hızlı menüyü kapat"'));
 assert.ok(!menu.includes('Nereye gitmek istersiniz?'));
 for(const service of services)assert.ok(menu.includes('href="/hizmetler/'+service.id+'"'));
 for(const tool of toolLinks)assert.ok(menu.includes('href="'+tool.to+'"'));
 for(const html of [home,menu,products,hero]){
  assert.ok(!html.includes('↗'),'Platform-dependent decorative arrow');
  assert.ok(html.includes('class="cz-direction-icon"'));
  for(const icon of html.matchAll(/<svg class="cz-direction-icon"[^>]+>/g))assert.ok(icon[0].includes('aria-hidden="true"'));
 }
 console.log('PASS: mobile menu/category disclosures, all destinations, compact home previews, full product purchase fields, hero reading order/slider and decorative SVG icons. SSR checks do not measure responsive layout or Safari behavior.');
} finally {await vite.close();}
