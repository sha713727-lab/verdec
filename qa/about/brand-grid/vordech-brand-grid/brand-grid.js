/* No dependencies; progressive enhancement. Use GSAP alternative in DESIGN.md instead, not both. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.vb-grid').forEach(grid => {
    const items = [...grid.querySelectorAll('.vb-item')];
    if (!items.length) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b)=>items.indexOf(a.target)-items.indexOf(b.target));
      visible.forEach((entry,index) => {
        entry.target.style.setProperty('--vb-delay', `${index * 65}ms`);
        entry.target.classList.add('vb-entered');
        observer.unobserve(entry.target);
      });
    }, {threshold:.15,rootMargin:'0px 0px -24px 0px'});
    grid.dataset.motion='ready';
    items.forEach(item=>observer.observe(item));
    grid.addEventListener('focusin',e=>{
      const item=e.target.closest('.vb-item');
      if(item){item.style.setProperty('--vb-delay','0ms');item.classList.add('vb-entered');observer.unobserve(item);}
    });
  });
})();
