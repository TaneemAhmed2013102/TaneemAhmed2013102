(() => {
 const menu=document.getElementById('menuButton');
 const mobile=document.getElementById('mobileNav');
 menu?.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});
 mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu.textContent='☰';}));
 const filters=[...document.querySelectorAll('.filter')], cards=[...document.querySelectorAll('.work-card')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===btn));const f=btn.dataset.filter;cards.forEach(card=>card.hidden=f!=='all'&&card.dataset.category!==f);}));
 const targets=document.querySelectorAll('.section,.work-card,.hero-intro,.hero-image-wrap');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});targets.forEach(el=>{el.classList.add('reveal');io.observe(el);});}else targets.forEach(el=>el.classList.add('in'));
 document.getElementById('year').textContent=new Date().getFullYear();
})();