
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
if(menu)menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.year').forEach(x=>x.textContent=new Date().getFullYear());
let n=Number(localStorage.getItem('bob_multi_visits')||0)+1;localStorage.setItem('bob_multi_visits',n);const v=document.getElementById('visitors');if(v)v.textContent=n.toLocaleString();
const tick=document.getElementById('ticker');
function updateTicker(loc){if(!tick)return;const d=new Date();tick.textContent=d.toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})+' · '+d.toLocaleTimeString()+' · '+loc+' · Explore responsibly · '+d.toLocaleTimeString()+' · '+loc}
let locationText='Local device location (permission not granted)';
if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{locationText=`Approx. coordinates ${p.coords.latitude.toFixed(2)}, ${p.coords.longitude.toFixed(2)}`;updateTicker(locationText)},()=>updateTicker(locationText),{timeout:6000,maximumAge:600000});
updateTicker(locationText);setInterval(()=>updateTicker(locationText),1000);
const lb=document.getElementById('lightbox');if(lb){document.querySelectorAll('.gallery img').forEach(i=>i.addEventListener('click',()=>{lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.classList.add('show')}));lb.querySelector('button').addEventListener('click',()=>lb.classList.remove('show'));lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('show')});document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('show')})}
const ff=document.getElementById('feedbackForm');if(ff)ff.addEventListener('submit',e=>{e.preventDefault();let f=new FormData(ff),a=JSON.parse(localStorage.getItem('bob_feedback_multi')||'[]');a.push({name:f.get('name'),rating:f.get('rating'),message:f.get('message'),created:new Date().toISOString()});localStorage.setItem('bob_feedback_multi',JSON.stringify(a));document.getElementById('status').textContent='Thank you! Feedback saved on this device.';ff.reset()});
const qf=document.getElementById('queryForm');if(qf)qf.addEventListener('submit',e=>{e.preventDefault();let f=new FormData(qf),s=encodeURIComponent('BeautyOfBeaches query'),b=encodeURIComponent(`Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`);document.getElementById('status').textContent='Opening your email application…';location.href=`mailto:hello@beautyofbeaches.example?subject=${s}&body=${b}`});
