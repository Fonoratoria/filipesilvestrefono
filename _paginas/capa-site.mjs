// Capa 1200x630 que aparece quando alguém manda o link do site no WhatsApp: node _paginas/capa-site.mjs
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../_blog-fonte/site.mjs';
const puppeteer = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('puppeteer-core');
const nav = await puppeteer.launch({ headless: 'new', executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await nav.newPage();
await p.setViewport({ width: 1200, height: 630 });
await p.setContent(site.capaHtml({ titulo: 'Voz rouca, engasgo ou fala difícil? Fono em Anápolis' }), { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: fileURLToPath(new URL('../capa-site.jpg', import.meta.url)), type: 'jpeg', quality: 86 });
await nav.close();
