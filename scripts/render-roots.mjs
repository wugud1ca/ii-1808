// After npm run build, run with playwright-core installed on the build host:
// CHROME=/path/to/chrome node --import tsx scripts/render-roots.mjs [optional routes]
// Publish prerendered/*.root.html with the same build. No network or user cookies.
import fs from 'node:fs/promises';
import {chromium} from 'playwright-core';
import {SEO_ROUTES, SITE_URL} from '../src/seo/routes.ts';
const paths = process.argv.slice(2);
const browser = await chromium.launch({executablePath:process.env.CHROME});
await fs.mkdir('prerendered',{recursive:true});
const done=[];
try {
  for(const path of paths.length ? paths : Object.keys(SEO_ROUTES)) {
    if (!Object.hasOwn(SEO_ROUTES,path) || !/^\/[\w-]*$/.test(path)) throw Error(path);
    console.log(path);
    const page=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
    const file = ['/tnved','/tnved3'].includes(path) ? path.slice(1) : 'index';
    await page.route('**/*',async r=>{
      const u=new URL(r.request().url());
      if (u.origin===SITE_URL && u.pathname===path && r.request().resourceType()==='document')
        return r.fulfill({path:`dist/${file}.html`});
      if (u.origin===SITE_URL && /^\/assets\/[\w.-]+\.(js|css)$/.test(u.pathname))
        return r.fulfill({path:'dist'+u.pathname});
      return r.abort();
    });
    await page.goto(SITE_URL+path,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#root h1',{timeout:5000,state:'attached'});
    await page.waitForTimeout(300);
    const body=await page.locator('#root').evaluate(root=>{
      const copy=root.cloneNode(true);
      copy.querySelectorAll('script,iframe,object,embed').forEach(el=>el.remove());
      if(copy.querySelectorAll('h1').length!==1 || !copy.querySelector('a[href]')) throw Error(location.pathname);
      return copy.innerHTML;
    });
    if(new URL(page.url()).pathname!==path) throw Error(`Unexpected redirect: ${path}`);
    await fs.writeFile(`prerendered/${path.slice(1)||'index'}.root.html`,body);
    done.push(path);
    await page.close();
  }
} finally { await browser.close(); console.log('Rendered',done.length,'routes'); }
