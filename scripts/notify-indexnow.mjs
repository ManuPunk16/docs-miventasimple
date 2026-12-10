import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'docs.miventasimple.com';
const KEY = '8f3c9a1e4b7d2056c8e1f4a9b3d7025e';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = resolve('dist', 'sitemap-0.xml');

const sitemapXml = readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No URLs found in dist/sitemap-0.xml. Run npm run build first.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

if (!response.ok) {
  const body = await response.text();
  console.error(`IndexNow error ${response.status}: ${body}`);
  process.exit(1);
}

console.log(`IndexNow notified successfully (${response.status}) for ${urlList.length} URLs.`);
