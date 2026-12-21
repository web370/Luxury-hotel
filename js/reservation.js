function setDateRules(form){
 const start=form.querySelector('[name="checkin"],[name="arrival"]');
 const end=form.querySelector('[name="checkout"],[name="departure"]');
 if(!start||!end)return;
 const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
 const min=today.toISOString().slice(0,10);start.min=min;end.min=min;
 start.addEventListener('change',()=>{if(start.value){const d=new Date(start.value+'T00:00:00');d.setDate(d.getDate()+1);end.min=d.toISOString().slice(0,10);if(end.value&&end.value<=start.value)end.value='';}});
 end.addEventListener('change',()=>{if(start.value&&end.value&&end.value<=start.value){end.setCustomValidity('La date de départ doit être après la date d’arrivée.');}else end.setCustomValidity('');});
}
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-booking-search],[data-reservation-form]').forEach(setDateRules);
 const search=document.querySelector('[data-booking-search]');
 if(search)search.addEventListener('submit',e=>{e.preventDefault();if(!search.reportValidity())return;const data=new FormData(search);const params=new URLSearchParams({arrival:data.get('checkin'),departure:data.get('checkout'),rooms:data.get('rooms'),adults:data.get('adults'),children:data.get('children')});location.href='reservation.html?'+params.toString();});
 const reservation=document.querySelector('[data-reservation-form]');
 if(reservation)reservation.addEventListener('submit',e=>{e.preventDefault();if(!reservation.reportValidity())return;reservation.querySelector('.success-message').classList.add('show');});
 const params=new URLSearchParams(location.search);
 const form=document.querySelector('[data-reservation-form]');
 if(form){['arrival','departure','rooms','adults','children'].forEach(k=>{const el=form.elements[k];if(el&&params.get(k))el.value=params.get(k);});if(params.get('type')==='table'){const msg=form.elements['message'];if(msg&&!msg.value)msg.value='Demande de réservation de table.';}}
});
