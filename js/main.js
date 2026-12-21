document.addEventListener('DOMContentLoaded',()=>{
 const year=document.querySelector('[data-year]'); if(year) year.textContent=new Date().getFullYear();
 const top=document.querySelector('.back-top'); if(top){window.addEventListener('scroll',()=>top.classList.toggle('visible',window.scrollY>450));top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
 const header=document.querySelector('.site-header'); if(header) window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>40));
});
