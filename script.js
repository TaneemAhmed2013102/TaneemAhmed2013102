(() => {
 const root=document.documentElement, toggle=document.getElementById('themeToggle');
 const saved=localStorage.getItem('ta-theme'); if(saved) root.dataset.theme=saved;
 const label=()=>{const light=root.dataset.theme==='light';toggle.querySelector('.theme-symbol').textContent=light?'☼':'◐';toggle.querySelector('.theme-label').textContent=light?'LIGHT':'SEMI-DARK';};
 label();toggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';localStorage.setItem('ta-theme',root.dataset.theme);label();});
 const menu=document.getElementById('menu'),nav=document.querySelector('.header nav');
 menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
 const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===btn));cards.forEach(card=>card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter);}));
 const items=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});items.forEach(x=>obs.observe(x));}else items.forEach(x=>x.classList.add('visible'));
 const box=document.getElementById('lightbox'),img=document.getElementById('lightboxImage'),caption=document.getElementById('lightboxCaption');
 document.querySelectorAll('.gallery-item').forEach(b=>b.addEventListener('click',()=>{img.src=b.dataset.image;img.alt=b.querySelector('img').alt;caption.textContent=b.dataset.caption;box.classList.add('open');box.setAttribute('aria-hidden','false');}));
 const close=()=>{box.classList.remove('open');box.setAttribute('aria-hidden','true');img.src='';};document.getElementById('lightboxClose').addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 document.getElementById('year').textContent=new Date().getFullYear();
})();