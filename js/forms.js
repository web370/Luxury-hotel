document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const message=form.parentElement.querySelector('.success-message')||form.querySelector('.success-message');if(message)message.classList.add('show');form.reset();}));
});
