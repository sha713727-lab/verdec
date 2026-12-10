import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const URL=process.env.REFERENCE_URL || 'https://mkvision.studio/over-ons/';
const width=Number(process.env.WIDTH || 1440), height=Number(process.env.HEIGHT || 900);
const out=`qa/evidence-${width}`;
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:process.env.HEADED!=='1'});
try {
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 await page.goto(URL,{waitUntil:'domcontentloaded',timeout:60000});
 await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(2500);
 const heading=page.getByRole('heading').filter({hasText:/Werk waar we|Work we|stand behind/i}).first();
 if(!await heading.count()) throw Error('Heading not found. Inspect reference DOM and update heading selector.');
 await heading.scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
 const candidates=await heading.evaluate(h=>{let s=h.closest('section'); if(!s||s.querySelectorAll('a').length<4){s=h.parentElement;while(s.parentElement&&s.querySelectorAll('a').length<4)s=s.parentElement;}return [...s.querySelectorAll('a')].map(a=>({href:a.href,classes:a.className,outer:a.outerHTML.slice(0,1800),rect:a.getBoundingClientRect().toJSON()}));});
 await writeFile(`${out}/candidates.json`,JSON.stringify(candidates,null,2));
 await page.screenshot({path:`${out}/heading.png`});
 const sel=process.env.TILE_SELECTOR;
 if(!sel){console.log('Inspect candidates.json, then rerun with TILE_SELECTOR set to the exact portfolio link selector.');} else {
  const tiles=page.locator(sel); const n=await tiles.count(); if(!n)throw Error('No tiles matched TILE_SELECTOR');
  const snapshot=async loc=>loc.evaluate(el=>{const nodes=[el,...el.querySelectorAll('svg,path,img,span,div')].slice(0,80);return {t:performance.now(),scrollY,rect:el.getBoundingClientRect().toJSON(),nodes:nodes.map(n=>{const c=getComputedStyle(n);return {tag:n.tagName,cls:n.getAttribute('class'),rect:n.getBoundingClientRect().toJSON(),transform:c.transform,opacity:c.opacity,fill:c.fill,color:c.color,background:c.backgroundColor,transition:c.transition,animation:c.animation,clipPath:c.clipPath,filter:c.filter,src:n.currentSrc||n.getAttribute('src'),animations:n.getAnimations().map(a=>({currentTime:a.currentTime,timing:a.effect?.getTiming(),keyframes:a.effect?.getKeyframes()}))};})};});
  const rows=[];
  for(let i=0;i<n;i++){
   const loc=tiles.nth(i);await loc.scrollIntoViewIfNeeded();await page.mouse.move(1,height-1);await page.waitForTimeout(750);
   const base=await snapshot(loc); await loc.screenshot({path:`${out}/tile-${i+1}-normal.png`});
   const box=await loc.boundingBox();if(!box)continue;
   // Capture continuously in browser rAF, avoiding screenshot latency between samples.
   const startSampling=()=>loc.evaluate(el=>{window.__portfolioTrace=[];const start=performance.now();return new Promise(resolve=>{const f=now=>{const nodes=[el,...el.querySelectorAll('svg,path,img,span,div')].slice(0,50);window.__portfolioTrace.push({ms:now-start,nodes:nodes.map(n=>{const c=getComputedStyle(n);return {transform:c.transform,opacity:c.opacity,fill:c.fill,color:c.color,background:c.backgroundColor,filter:c.filter};})});if(now-start<1000)requestAnimationFrame(f);else resolve(window.__portfolioTrace);};requestAnimationFrame(f);});});
   // Track enter/leave separately. Timestamps relative to sampling start; pointer event timestamps captured in-page.
   await loc.evaluate(el=>{window.__portfolioEvents=[];for(const name of ['pointerenter','pointerleave'])el.addEventListener(name,()=>window.__portfolioEvents.push({name,t:performance.now()}),{once:true});});
   const enter=startSampling();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);const enterTrace=await enter;const active=await snapshot(loc);await loc.screenshot({path:`${out}/tile-${i+1}-hover.png`});
   const leave=startSampling();await page.mouse.move(1,height-1);const leaveTrace=await leave;const end=await snapshot(loc);const events=await page.evaluate(()=>window.__portfolioEvents);
   rows.push({i,base,active,end,events,enterTrace,leaveTrace});
  }
  await writeFile(`${out}/tiles.json`,JSON.stringify(rows,null,2));
 }
} finally {await browser.close();}
