/* One controller per section. Geometry reads only on refresh, writes in one rAF.
   Import mountHowWeWork into the existing framework, return cleanup on unmount.
   Do not mount twice or combine with a second ScrollTrigger controller. */
const NS='http://www.w3.org/2000/svg';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function mountHowWeWork(root){
 if(root.dataset.wwMounted==='true')return ()=>{};root.dataset.wwMounted='true';
 const wrap=root.querySelector('.ww-wrap'), svg=root.querySelector('.ww-ribbon'), grid=root.querySelector('.ww-feature-grid'), cards=[...grid.children], proc=root.querySelector('.ww-process'), sticky=root.querySelector('.ww-sticky'), markers=[...root.querySelectorAll('.ww-marker')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');let geom, raf=0, needsRefresh=true, dead=false, start=performance.now(), scroll=window.scrollY, restored=scroll>10, enterDone=restored, paths={};
 root.dataset.restored=String(restored);root.dataset.ready='true';
 function request(refresh=false){if(dead)return;if(refresh)needsRefresh=true;if(!raf)raf=requestAnimationFrame(tick);}
 function add(name,d){const el=document.createElementNS(NS,'path');el.setAttribute('d',d);el.dataset.part=name;svg.append(el);const length=el.getTotalLength();el.style.strokeDasharray=String(length);paths[name]={el,length,last:-1};return length;}
 function show(name,n){const p=paths[name];if(!p)return;const v=clamp(n,0,p.length);if(Math.abs(v-p.last)<.03&&p.last>=0)return;p.el.style.strokeDashoffset=String(p.length-v);p.el.style.visibility=v>.03?'visible':'hidden';p.last=v;}
 function refresh(){
   const box=wrap.getBoundingClientRect(), bounds=cards.map(x=>x.getBoundingClientRect()), pb=proc.getBoundingClientRect(), mb=markers.map(x=>x.getBoundingClientRect());const C=box.width/2,T=bounds[0].top-box.top,B=bounds.at(-1).bottom-box.top, mobile=innerWidth<768, compact=innerWidth<1024, processTop=pb.top-box.top;const railX=mb[0].left+mb[0].width/2-box.left,last=mb.at(-1).top+mb.at(-1).height/2-box.top;
   let D=T-(mobile?65:107), S=T-58, M=B+(compact?56:79), E=processTop-(compact?24:41);let L=bounds[0].left+bounds[0].width/2-box.left,R=mobile?C:bounds[1].left+bounds[1].width/2-box.left;
   root.dataset.short=String(!compact&&sticky.offsetHeight+parseFloat(getComputedStyle(sticky).top)+24>innerHeight);
   svg.replaceChildren();paths={};svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);svg.setAttribute('width',box.width);svg.setAttribute('height',box.height);
   const dot=document.createElementNS(NS,'circle');dot.setAttribute('cx',C);dot.setAttribute('cy',D);dot.setAttribute('r',mobile?7:10);svg.append(dot);
   if(mobile){add('stem',`M${C} ${D} V${T}`);add('legL',`M${C} ${T} V${B}`);add('mergeL',`M${C} ${B} V${B+24} Q${C} ${B+40} ${C-16} ${B+40} H${railX+16} Q${railX} ${B+40} ${railX} ${B+56} V${E}`);}
   else{const r=24,j=22;add('stem',`M${C} ${D} V${S-j}`);add('upperL',`M${C} ${S-j} C${C} ${S-6} ${C-6} ${S} ${C-j} ${S} H${L+r} Q${L} ${S} ${L} ${S+r} V${T}`);add('upperR',`M${C} ${S-j} C${C} ${S-6} ${C+6} ${S} ${C+j} ${S} H${R-r} Q${R} ${S} ${R} ${S+r} V${T}`);add('legL',`M${L} ${T} V${B}`);add('legR',`M${R} ${T} V${B}`);add('mergeL',`M${L} ${B} V${M-r} Q${L} ${M} ${L+r} ${M} H${C-j} C${C-6} ${M} ${C} ${M+6} ${C} ${M+j}`);add('mergeR',`M${R} ${B} V${M-r} Q${R} ${M} ${R-r} ${M} H${C+j} C${C+6} ${M} ${C} ${M+6} ${C} ${M+j}`);
     if(compact){const y=M+j;add('tail',`M${C} ${y} V${y+10} Q${C} ${y+22} ${C-12} ${y+22} H${railX+12} Q${railX} ${y+22} ${railX} ${y+34} V${E}`);}else add('tail',`M${C} ${M+j} V${E}`);
   }
   add('rail',`M${railX} ${E} V${last}`);geom={C,T,B,D,S,M,E,last,railX,processTop,docTop:box.top+scroll,vh:innerHeight,mobile,dot};needsRefresh=false;
 }
 const length=n=>paths[n]?.length||0;const full=(n,p=1)=>show(n,length(n)*clamp(p,0,1));
 function tick(now){raf=0;if(dead)return;if(needsRefresh)refresh();const g=geom;const all=reduce.matches;const elapsed=now-start;if(scroll>100||all||elapsed>750)enterDone=true;const ease=x=>1-Math.pow(1-clamp(x,0,1),3);const stem=enterDone?1:ease((elapsed-100)/180), upper=enterDone?1:ease((elapsed-280)/420);g.dot.style.opacity=String(enterDone?1:clamp((elapsed-100)/180,0,1));full('stem',stem);full('upperL',upper);full('upperR',upper);
   let front=scroll+g.vh*.72-g.docTop;const rail=clamp(scroll+g.vh*.405-g.docTop-g.E,0,length('rail')); // exact anchor; no trailing scrub lag
   if(scroll+g.vh*.5-g.docTop>=g.processTop||rail>0||all)front=g.E;
   if(!enterDone)front=Math.min(front,g.T);
   const leg=clamp(front-g.T,0,g.B-g.T);show('legL',leg);show('legR',leg);
   if(g.mobile){full('mergeL',(front-g.B)/(g.E-g.B));}else{full('mergeL',(front-g.B)/(g.M+22-g.B));full('mergeR',(front-g.B)/(g.M+22-g.B));full('tail',(front-g.M-22)/(g.E-g.M-22));}
   show('rail',all?length('rail'):rail);if(all)Object.keys(paths).forEach(n=>full(n));if(!enterDone)request();
 }
 function onScroll(){scroll=window.scrollY;request();}function onResize(){scroll=window.scrollY;request(true);}window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onResize,{passive:true});reduce.addEventListener('change',onResize);const observer=new ResizeObserver(onResize);observer.observe(wrap);observer.observe(grid);observer.observe(proc);document.fonts?.ready.then(()=>{if(!dead)onResize()});
 const artObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('ww-art-enter');artObserver.unobserve(e.target)}},{rootMargin:'0px 0px -15% 0px'});root.querySelectorAll('.ww-feature-art').forEach(x=>artObserver.observe(x));request(true);
 return ()=>{dead=true;cancelAnimationFrame(raf);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);reduce.removeEventListener('change',onResize);observer.disconnect();artObserver.disconnect();svg.replaceChildren();delete root.dataset.wwMounted;delete root.dataset.ready;delete root.dataset.short;};
}
// Standalone demo only. Remove this auto-mount line when using framework lifecycle.
if(document.querySelector('.ww-flow'))document.querySelectorAll('.ww-flow').forEach(mountHowWeWork);
