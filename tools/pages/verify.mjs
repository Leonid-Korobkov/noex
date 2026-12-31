import fs from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';
const out=path.resolve(import.meta.dirname,'../../dist');
async function exists(p){try{return (await fs.stat(p)).isFile()}catch{return false}}
const pages=(await fs.readdir(out)).filter(p=>p.endsWith('.html'));
if(pages.length!==12||!pages.includes('index.html'))throw Error(`Expected 12 web pages, got ${pages.length}`);
const failed=[];
for(const page of pages){const s=await fs.readFile(path.join(out,page),'utf8'),$=cheerio.load(s);if(!$('meta[name=robots]').attr('content')?.includes('noindex'))failed.push(`${page}: missing noindex`);if(s.includes('@@include')||s.includes('@img')||s.includes('@@title'))failed.push(`${page}: incomplete template`);
 for(const el of $('*').toArray())for(const attr of ['src','href','data-src','data-img-src']){let u=$(el).attr(attr);if(!u||u.startsWith('#')||/^[a-z][a-z+.-]*:|^\/\//i.test(u))continue;let p=new URL(u,'https://archive.test/noex/');if(!p.pathname.startsWith('/noex/'))failed.push(`${page}: absolute path ${u}`);else if(!await exists(path.join(out,decodeURIComponent(p.pathname.slice(6)))))failed.push(`${page}: missing ${u}`);}
 if($('form button:not([disabled]),form input:not([disabled]),form textarea:not([disabled]),form select:not([disabled])').length)failed.push(`${page}: active form controls`);
}
const css=await fs.readFile(path.join(out,'css/style.min.css'),'utf8');for(const m of css.matchAll(/url\(["']?([^)'"\s]+)["']?\)/g)){const u=m[1];if(/^(data:|https?:|#)/.test(u))continue;const p=path.resolve(out,'css',u);if(!await exists(p))failed.push(`CSS: missing ${u}`);}
const js=await fs.readFile(path.join(out,'js/app.min.js'),'utf8');if(!js.length||js.includes('7EC452A9-0CFD441C-BD984C7C-17C8456E'))failed.push('JS: invalid bundle');
if(failed.length)throw Error(failed.join('\n'));console.log(`Verified ${pages.length} pages, local links, CSS assets and disabled form submissions.`);
