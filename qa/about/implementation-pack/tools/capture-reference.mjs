// Run in a network-enabled local checkout: npm i -D playwright && npx playwright install chromium
// node tools/capture-reference.mjs [url] [output-directory]
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const url = process.argv[2] || 'https://mkvision.studio/over-ons/';
const out = process.argv[3] || 'captures/reference';
const browser = await chromium.launch({headless:true});
const sizes = [[1440,900],[1440,680],[1920,1080],[1280,800],[768,1024],[390,844],[375,812]];
for (const [width,height] of sizes) {
  const dir = `${out}/${width}x${height}`;
  await mkdir(dir,{recursive:true});
  const ctx = await browser.newContext({viewport:{width,height},deviceScaleFactor:1,recordVideo:{dir,size:{width,height}},reducedMotion:'no-preference'});
  const page = await ctx.newPage();
  const errors=[]; page.on('pageerror', e=>errors.push(String(e)));
  await page.addInitScript(()=>{window.__auditStart=performance.now();});
  try {
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(3000);
    const collect=()=>page.evaluate(()=>{
      const name=e=>e ? `${e.tagName?.toLowerCase()||''}${e.id?'#'+e.id:''}.${typeof e.className==='string'?e.className.trim().replace(/\s+/g,'.'):''}` : null;
      const pick=v=>typeof v==='function'?'[function: inspect manually]':typeof v==='object'&&v!==null?'[object: inspect manually]':v;
      const keys=['duration','delay','ease','stagger','repeat','repeatDelay','yoyo','x','y','xPercent','yPercent','scale','opacity','rotation','clipPath','scrub','start','end','pin','toggleActions'];
      const vars=o=>Object.fromEntries(keys.filter(k=>o&&k in o).map(k=>[k,pick(o[k])]));
      const gs=window.gsap, st=window.ScrollTrigger||gs?.core?.globals?.()?.ScrollTrigger;
      const triggers=st?.getAll?.().map(t=>({trigger:name(t.trigger),pin:name(t.pin),start:t.start,end:t.end,progress:t.progress,direction:t.direction,vars:vars(t.vars),timeline:t.animation?{duration:t.animation.duration(),totalDuration:t.animation.totalDuration(),vars:vars(t.animation.vars),children:t.animation.getChildren?.(true,true,true).map(c=>({start:c.startTime(),duration:c.duration(),vars:vars(c.vars),targets:c.targets?.().map(name)}))}:null}))||[];
      const animations=gs?.globalTimeline?.getChildren?.(true,true,true).map(c=>({start:c.startTime(),duration:c.duration(),totalDuration:c.totalDuration(),vars:vars(c.vars),targets:c.targets?.().map(name)}))||[];
      const elements=[...document.querySelectorAll('header,main,section,article,h1,h2,h3,p,a,button,img,svg,[class*="card"],[class*="marquee"],[class*="review"]')].slice(0,1000).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {node:name(e),text:e.matches('h1,h2,h3,p,button')?e.textContent.trim().slice(0,120):undefined,rect:{x:r.x,y:r.y,w:r.width,h:r.height},css:Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color','backgroundColor','backgroundImage','borderRadius','borderColor','padding','margin','gap','gridTemplateColumns','display','position','overflow','transform','opacity','clipPath','transitionDuration','transitionTimingFunction','animationName','animationDuration','objectFit','objectPosition'].map(k=>[k,s[k]]))};});
      return {t:performance.now(),scrollY,scrollHeight:document.documentElement.scrollHeight,viewport:[innerWidth,innerHeight],gsapVersion:gs?.version||null,triggers,animations,elements,webAnimations:document.getAnimations().map(a=>({target:name(a.effect?.target),timing:a.effect?.getTiming(),keyframes:a.effect?.getKeyframes()})),fonts:[...document.fonts].map(f=>({family:f.family,weight:f.weight,status:f.status}))};
    });
    const initial=await collect(); await writeFile(`${dir}/initial.json`,JSON.stringify(initial,null,2));
    await page.screenshot({path:`${dir}/initial.png`});
    // DOM inventory identifies SVGs without copying private source or production assets.
    const svgInventory=await page.locator('svg').evaluateAll(es=>es.map((e,i)=>({i,viewBox:e.getAttribute('viewBox'),classes:e.getAttribute('class'),pathCount:e.querySelectorAll('path').length,shapeCount:e.querySelectorAll('circle,rect,line,polyline,polygon,ellipse').length,rect:e.getBoundingClientRect().toJSON()})));
    await writeFile(`${dir}/svg-inventory.json`,JSON.stringify(svgInventory,null,2));
    const frames=[]; const max=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight); const step=Math.round(height*.45);
    for(let y=0,i=0;y<=max+step;y+=step,i++){
      await page.mouse.wheel(0,i===0?0:step); await page.waitForTimeout(850);
      const data=await collect(); await page.screenshot({path:`${dir}/scroll-${String(i).padStart(3,'0')}.png`});
      frames.push({file:`scroll-${String(i).padStart(3,'0')}.png`,...data}); if(data.scrollY>=max-2)break;
    }
    // reverse verification and hover/focus require manual interactive recording as well.
    await writeFile(`${dir}/frames.json`,JSON.stringify(frames));
    await writeFile(`${dir}/errors.json`,JSON.stringify(errors));
  } catch(e){await writeFile(`${dir}/capture-error.txt`,String(e));} finally {await ctx.close();}
}
await browser.close();
