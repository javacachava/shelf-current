import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const origin=process.env.SHELF_ORIGIN||'http://127.0.0.1:4328';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
try{for(const width of [390,1440]){const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'}),page=await context.newPage();await page.goto(origin+'/es/admin');for(const name of ['Resumen','Productos','Colecciones','Promociones','Multimedia','Inventario','Pedidos','Reportes']){await page.getByRole('button',{name,exact:true}).click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name}: horizontal overflow`);const result=await new AxeBuilder({page}).analyze();assert.deepEqual(result.violations.map(v=>`${v.id}: ${v.nodes.map(n=>n.target.join(' ')).join(',')}`),[],`${name}: accessibility`)}await context.close();console.log(`Admin ${width}: eight sections, responsive layout and axe`)} }finally{await browser.close()}
