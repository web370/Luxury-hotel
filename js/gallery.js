document.addEventListener('DOMContentLoaded',()=>{
 const modal=document.querySelector('#image-modal'),modalImg=modal?.querySelector('img');
 const openModal=src=>{if(!modal||!modalImg)return;modalImg.src=src;modal.classList.add('open');document.body.style.overflow='hidden';};
 const close=()=>{if(!modal)return;modal.classList.remove('open');document.body.style.overflow='';};
 document.querySelectorAll('[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openModal(a.href);}));
 document.querySelectorAll('[data-lightbox-src]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.lightboxSrc)));
 modal?.querySelector('.modal-close')?.addEventListener('click',close);
 modal?.addEventListener('click',e=>{if(e.target===modal)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 document.querySelectorAll('[data-thumb]').forEach(img=>img.addEventListener('click',()=>{const main=document.querySelector('#main-room-image');if(main)main.src=img.src.replace(/w=500/,'w=1300');}));
 document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('[data-category]').forEach(item=>item.hidden=btn.dataset.filter!=='all'&&item.dataset.category!==btn.dataset.filter);}));
 const reviews=[['Claire M.','« Un séjour merveilleux, un accueil attentionné et une chambre d’un confort remarquable. Nous reviendrons avec plaisir. »'],['David K.','« Une très belle adresse. Le cadre est apaisant et le personnel particulièrement disponible. »'],['Sarah L.','« Une expérience délicate du début à la fin. Le restaurant et les chambres nous ont séduits. »']];
 let index=0;const update=()=>{const n=document.querySelector('[data-review-name]'),t=document.querySelector('[data-review-text]');if(n)n.textContent=reviews[index][0];if(t)t.textContent=reviews[index][1];};
 document.querySelector('[data-review-prev]')?.addEventListener('click',()=>{index=(index+reviews.length-1)%reviews.length;update();});
 document.querySelector('[data-review-next]')?.addEventListener('click',()=>{index=(index+1)%reviews.length;update();});
});
