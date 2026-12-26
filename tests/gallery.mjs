import {chromium,firefox,webkit} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const origin=process.env.SHELF_ORIGIN||'http://127.0.0.1:4328';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined),args:['--no-sandbox']});
const ids=['vessel','carafe','mirror','lamp','bowl','tray','vase','pitcher','walllight','desk','serving','sconce'];
try{
 for(const width of [390,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const id of ids){
   const response=await page.goto(`${origin}/es/object/${id}`);assert(response?.ok(),`${id}: server returned ${response?.status()}`);await page.locator('.gallery-thumbnails').waitFor();const controls=page.locator('.gallery-thumbnails button:not(.gallery-3d)');const count=await controls.count();assert(count>=3&&count<=5,`${id}: gallery has ${count} views`);
   const sources=new Set();for(let i=0;i<count;i++){await controls.nth(i).click();sources.add(await page.locator('.photo-attribution a').getAttribute('href'));await page.locator('.photo-zoom-trigger img').evaluate(img=>img.decode());assert((await page.locator('.photo-zoom-trigger img').evaluate(img=>img.naturalWidth))>0);assert.equal(await controls.nth(i).getAttribute('aria-pressed'),'true')}
   assert(sources.size>=3,`${id}: expected three independently credited photographs, got ${sources.size}`);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${width}: ${id} overflow`);
  }
  await page.goto(`${origin}/es/object/vase`);const credits=await page.locator('.gallery-thumbnails button:not(.gallery-3d)').count();assert.equal(credits,5);await page.getByRole('button',{name:'Con ramas · otra toma'}).click();assert.match(await page.locator('.photo-attribution a').getAttribute('href'),/8251757/);
  await page.getByRole('button',{name:/Ampliar fotografía/}).click();const modal=page.locator('.photo-lightbox[open]');assert.equal(await modal.count(),1);const before=await modal.locator('.zoom-viewport img').evaluate(img=>img.getBoundingClientRect().width);await page.getByRole('button',{name:'Aumentar zoom'}).click();assert.match(await modal.innerText(),/150%/);const after=await modal.locator('.zoom-viewport img').evaluate(img=>img.getBoundingClientRect().width);assert(after>before*1.45,'zoom enlarges the photograph');assert(await modal.locator('.zoom-viewport').evaluate(el=>el.scrollWidth>el.clientWidth),'zoom permits horizontal panning');await page.keyboard.press('Escape');assert.equal(await modal.count(),0);assert.match(await page.evaluate(()=>document.activeElement?.getAttribute('aria-label')),/Ampliar fotografía/);
  const result=await new AxeBuilder({page}).analyze();assert.deepEqual(result.violations.map(v=>`${v.id}: ${v.nodes.map(n=>n.target.join(' ')).join(',')}`),[]);
  await page.getByRole('button',{name:/Ampliar fotografía/}).click();const modalAxe=await new AxeBuilder({page}).analyze();assert.deepEqual(modalAxe.violations.map(v=>`${v.id}: ${v.nodes.map(n=>n.target.join(' ')).join(',')}`),[]);
  assert.deepEqual(errors,[]);await context.close();console.log(`Gallery ${width}: twelve products, decoded photos, controls, zoom, keyboard and axe`);
 }
}finally{await browser.close()}

const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>!/^(SNAP|GTK_|GDK_|GIO_|LD_)/.test(key)));
for(const [name,type,options] of [['Firefox',firefox,{}],['WebKit',webkit,process.env.WEBKIT_EXECUTABLE_PATH?{executablePath:process.env.WEBKIT_EXECUTABLE_PATH,env}:{}]]){
 const b=await type.launch(options);try{const context=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),page=await context.newPage();await page.goto(origin+'/es/object/tray');await page.getByRole('button',{name:'En uso · otra toma'}).click();assert.match(await page.locator('.photo-zoom-trigger > img').getAttribute('src'),/tray-shot-2\.webp/);await page.getByRole('button',{name:/Ampliar fotografía/}).click();await page.getByRole('button',{name:'Aumentar zoom'}).click();assert.match(await page.locator('.photo-lightbox[open]').innerText(),/150%/);await page.keyboard.press('Escape');assert.equal(await page.locator('.photo-lightbox[open]').count(),0);await context.close();console.log(`${name}: mobile gallery, photo zoom and Escape`)}finally{await b.close()}
}
