// Dependency: GSAP 3 + ScrollTrigger, supplied by the host application.
// Returns a cleanup function for React/Next.js unmounts.
export function initVordechValues(root, gsap, ScrollTrigger) {
  if (!root || !gsap || !ScrollTrigger) return () => {};
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const cards = [...root.querySelectorAll('.vd-value')];
    const ctx = gsap.context(() => {
      gsap.from(cards, {y:22, opacity:0, duration:.58, stagger:.075,
        ease:'power2.out', clearProps:'transform,opacity',
        scrollTrigger:{trigger:root.querySelector('.vd-values__grid'),start:'top 85%',once:true}});
    },root);
    const fine = gsap.matchMedia();
    fine.add('(hover: hover) and (pointer: fine)', () => {
      const cleanups = cards.map((card,index) => {
        const art = card.querySelector('svg'); if (!art) return () => {};
        const part = name => art.querySelectorAll(`[data-part="${name}"]`);
        const many = sel => art.querySelectorAll(sel);
        const tl = gsap.timeline({paused:true,defaults:{ease:'power2.out'}});
        tl.to(part('disc'),{scale:1.055,svgOrigin:'80 70',duration:.38},0);
        if(index===0){
          tl.to(part('primary'),{x:-3,y:-4,duration:.36},0)
            .to(part('secondary'),{x:3,y:3,duration:.36},.04)
            .to(many('[data-dot]'),{y:-3,duration:.22,stagger:.055,yoyo:true,repeat:1},.10)
            .to(part('check'),{scale:1.1,transformOrigin:'center',duration:.24},.22);
        } else if(index===1){
          tl.to(part('leaf'),{rotation:-5,svgOrigin:'80 70',duration:.4},0)
            .to(part('circuit'),{rotation:-5,svgOrigin:'80 70',duration:.4},0)
            .to(many('[data-dot]'),{scale:1.35,transformOrigin:'center',stagger:.055,duration:.22},.15)
            .to(part('bolt'),{x:3,opacity:.62,duration:.18,yoyo:true,repeat:1},.24);
        } else if(index===2){
          tl.to(many('[data-bar]'),{scaleY:1.08,transformOrigin:'50% 100%',duration:.3,stagger:.065},.06)
            .to(part('arrow'),{x:2,y:-3,duration:.32},.25);
        } else if(index===3){
          tl.to(part('shield'),{scale:1.035,svgOrigin:'80 70',duration:.34},.04)
            .to(part('check'),{scale:1.11,transformOrigin:'center',duration:.3},.14)
            .to(many('[data-spark]'),{scale:1.23,transformOrigin:'center',duration:.28,stagger:.07},.22);
        } else if(index===4){
          tl.to(part('lens'),{x:4,y:-4,duration:.42},.04)
            .to(part('target'),{scale:1.12,transformOrigin:'center',duration:.25},.23)
            .to(many('[data-cell]'),{opacity:.58,duration:.22,stagger:.014},.10);
        } else if(index===5){
          tl.to(part('face'),{scale:1.035,svgOrigin:'80 70',duration:.32},0)
            .to(part('eyes'),{y:-1.5,duration:.26},.08)
            .to(part('smile'),{scale:1.12,transformOrigin:'center',duration:.32},.12)
            .to(many('[data-spark]'),{scale:1.25,transformOrigin:'center',duration:.27,stagger:.055},.19)
            .to(part('rays'),{opacity:1,duration:.28},.22);
        }
        const enter=()=>tl.timeScale(1).play();
        const leave=()=>tl.timeScale(1.7).reverse();
        card.addEventListener('pointerenter',enter);card.addEventListener('pointerleave',leave);
        return ()=>{card.removeEventListener('pointerenter',enter);card.removeEventListener('pointerleave',leave);tl.revert();};
      });
      return ()=>cleanups.forEach(fn=>fn());
    });
    return ()=>{fine.revert();ctx.revert();};
  });
  return ()=>mm.revert();
}
