import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
const origin=process.env.SHELF_ORIGIN||'http://127.0.0.1:4328';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined),args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}),page=await context.newPage();const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(origin+'/es');
 await page.getByRole('button',{name:'Guardar en favoritos: Still Vessel'}).click();
 await page.getByRole('button',{name:'Guardar en favoritos: Field Lamp'}).click();
 assert.deepEqual(await page.locator('.mood-item>a span').allTextContents(),['Still Vessel','Field Lamp']);
 await page.getByRole('button',{name:'Mover antes: Field Lamp'}).click();
 assert.deepEqual(await page.locator('.mood-item>a span').allTextContents(),['Field Lamp','Still Vessel']);
 await page.reload();await page.locator('.mood-item>a span').first().waitFor();assert.deepEqual(await page.locator('.mood-item>a span').allTextContents(),['Field Lamp','Still Vessel']);
 await page.getByRole('button',{name:'Explorar el florero de la fotografía'}).click();assert.equal(await page.locator('.room-selection h3').innerText(),'Still Vessel');
 await page.getByRole('button',{name:'Explorar la jarra de la fotografía'}).click();assert.equal(await page.locator('.room-selection h3').innerText(),'Morning Carafe');
 await page.locator('.room-selection').getByRole('link',{name:/Ver objeto/}).click();await page.waitForURL('**/object/carafe?variant=Clear');assert.equal(await page.locator('h1').innerText(),'Morning Carafe.');
 await page.getByRole('button',{name:'Detalle · recorte'}).click();assert.match(await page.locator('.photo-zoom-trigger > img').getAttribute('src'),/carafe-detail\.webp/);await page.getByRole('button',{name:/Ampliar fotografía/}).click();const lightbox=page.locator('.photo-lightbox[open]');assert.equal(await lightbox.count(),1);await page.getByRole('button',{name:'Aumentar zoom'}).click();assert.match(await lightbox.innerText(),/150%/);await page.getByRole('button',{name:'Reducir zoom'}).click();assert.match(await lightbox.innerText(),/100%/);await page.keyboard.press('Escape');assert.equal(await page.locator('.photo-lightbox[open]').count(),0);await page.goto(origin+'/es/object/tray');assert.equal(await page.locator('.gallery-thumbnails button').count(),5);await page.getByRole('button',{name:'En uso · otra toma'}).click();assert.match(await page.locator('.photo-zoom-trigger > img').getAttribute('src'),/tray-shot-2\.webp/);assert.match(await page.locator('.photo-attribution a').getAttribute('href'),/6633452/);
 await page.goto(origin+'/es/object/vessel');await page.getByRole('button',{name:'360°'}).click();await page.locator('.model-view').waitFor();
 await page.waitForFunction(()=>document.querySelector('.model-controls')||document.querySelector('.model-status')?.textContent?.includes('no está disponible'),null,{timeout:30000});
 if(await page.locator('.model-controls').count()){await page.getByRole('button',{name:'Girar a la derecha'}).click();await page.getByLabel('Elige una variante').selectOption('Ink');await page.waitForFunction(()=>document.querySelector('.model-controls')||document.querySelector('.model-status')?.textContent?.includes('no está disponible'),null,{timeout:30000})}
 await page.getByRole('button',{name:'Vista general',exact:true}).click();assert.match(await page.locator('.photo-zoom-trigger > img').getAttribute('src'),/vessel\.webp/);
 assert.deepEqual(errors,[]);await context.close();console.log('Moodboard persistence and ordering, room hotspots, product crops and optional 3D: ok');
}finally{await browser.close()}
