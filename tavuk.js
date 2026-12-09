(() => {
 const items=window.CHICKEN_ITEMS;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=n=>new Intl.NumberFormat('tr-TR').format(n)+' ₺';
 document.querySelector('#chicken-content').innerHTML=[['tavuk','🍗 TAVUK ÜRÜNLERİ'],['icecek','🥤 İÇECEKLER']].map(([id,title])=>`<section class="menu-category" id="${id}"><div class="category-heading"><h2>${title}</h2></div><div class="items">${items.filter(i=>i.category===id).map(i=>i.category==='icecek'?`<article class="menu-item"><div><h3>${esc(i.name)}</h3><p>${esc(i.description)}</p></div><strong>${money(i.price)}</strong></article>`:`<article class="chicken-item">${i.image?`<button type="button" class="photo-slot" data-photo="${esc(i.id)}" aria-label="${esc(i.name)} fotoğrafını büyüt"><img src="${esc(i.image)}" alt="${esc(i.name)}" loading="lazy"></button>`:`<div class="photo-slot empty" role="img" aria-label="${esc(i.name)} için fotoğraf alanı"></div>`}<div class="chicken-details"><h3>${esc(i.name)}</h3><p>${esc(i.description)}</p><strong class="chicken-price">${money(i.price)}</strong></div></article>`).join('')}</div></section>`).join('');
 const dialog=document.querySelector('#photo-dialog'), photo=document.querySelector('#large-photo');
 document.querySelector('#chicken-content').addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(!b)return;const i=items.find(i=>i.id===b.dataset.photo);photo.src=i.image;photo.alt=i.name;document.querySelector('#photo-title').textContent=i.name;dialog.showModal();});
 document.querySelector('.photo-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 const nav=document.querySelector('#category-nav'),sections=[...document.querySelectorAll('.menu-category')];let pending=false;
 function active(){pending=false;let s=sections[0];for(const el of sections)if(el.getBoundingClientRect().top<=nav.offsetHeight+14)s=el;for(const a of nav.querySelectorAll('a')){if(a.dataset.category===s.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}}
 nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();const s=document.getElementById(a.dataset.category);history.replaceState(null,'',a.hash);window.scrollTo({top:scrollY+s.getBoundingClientRect().top-nav.offsetHeight-10,behavior:'instant'});active();});
 window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(active);}},{passive:true});window.addEventListener('resize',active);active();
})();
