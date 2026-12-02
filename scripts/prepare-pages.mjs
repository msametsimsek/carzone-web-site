import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

// Static route entry files keep direct links and refresh working on GitHub Pages.
// They contain the built HTML shell, not server-rendered page content.
const vite = await createServer({ server: { middlewareMode: true, warmup: { clientFiles: [] } }, appType: 'custom' });
try {
  const { services } = await vite.ssrLoadModule('/src/data/services.ts');
  const { articles } = await vite.ssrLoadModule('/src/data/articles.ts');
  const routes = [
    'hakkimizda', 'hizmetler', 'araclar', 'urunler', 'teklif', 'uygulamalar', 'iletisim', 'rehber',
    'araclar/ppf-paket-secici', 'araclar/cam-filmi-simulatoru',
    'araclar/renkli-ppf-konfigurator', 'araclar/cam-filmi-gecirgenlik-hesaplayici',
    ...services.map(item => 'hizmetler/' + item.id),
    ...articles.map(item => 'rehber/' + item.slug),
    'ppf-paket-secici', 'price', 'blog', 'about', 'models', 'prices', 'featured', 'contact',
  ];
  const html = await readFile('dist/index.html', 'utf8');
  for (const route of new Set(routes)) {
    if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(route)) throw new Error('Invalid route: ' + route);
    const directory = resolve('dist', route);
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), html);
  }
  await writeFile('dist/404.html', html);
  await writeFile('dist/.nojekyll', '');
  console.log('GitHub Pages: ' + new Set(routes).size + ' route entry files and 404 shell prepared.');
} finally {
  await vite.close();
}
