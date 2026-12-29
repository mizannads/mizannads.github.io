(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav nav');
  if(btn&&nav){btn.addEventListener('click',function(){var open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');});}
  var form=document.querySelector('form.compose');
  if(form){form.addEventListener('submit',function(e){e.preventDefault();
    var d=new FormData(form);
    var msg='Hi Mizann, I am '+(d.get('name')||'')+'. Service: '+(d.get('service')||'')+'. '+(d.get('message')||'');
    window.open('https://wa.me/8801811837231?text='+encodeURIComponent(msg),'_blank','noopener');
  });}
})();

(function(){
  var btns=document.querySelectorAll('[data-lightbox],.proof-shot');
  if(!btns.length)return;
  var box=document.createElement('div');
  box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Screenshot enlarged view');
  box.innerHTML='<button type="button" class="lightbox-close" aria-label="Close enlarged screenshot">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  var img=box.querySelector('img'),cap=box.querySelector('figcaption'),closeBtn=box.querySelector('.lightbox-close'),lastFocus=null;
  function close(){box.classList.remove('open');img.removeAttribute('src');document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
  btns.forEach(function(b){b.addEventListener('click',function(){
    var im=b.querySelector('img');if(!im)return;
    lastFocus=b;img.src=im.currentSrc||im.src;img.alt=im.alt;
    var fc=b.querySelector('figcaption')||b.parentElement.querySelector('figcaption');
    cap.textContent=fc?fc.textContent.replace(/\s*·\s*tap to enlarge\s*$/,''):'';
    box.classList.add('open');document.body.style.overflow='hidden';closeBtn.focus();
  });});
  img.addEventListener('click',function(){img.classList.toggle('zoomed');});closeBtn.addEventListener('click',close);
  box.addEventListener('click',function(e){if(e.target===box)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('open'))close();});
})();

(function(){
  var btns=document.querySelectorAll('.filter-btn');if(!btns.length)return;
  var groups=document.querySelectorAll('.case-group');
  function apply(f){groups.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-group')===f);});
    btns.forEach(function(b){b.classList.toggle('active',b.getAttribute('data-filter')===f);});}
  btns.forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-filter'));history.replaceState(null,'','#'+b.getAttribute('data-filter'));});});
  var hash=location.hash.replace('#','');
  if(['meta-ecom','meta-service','google-ecom','google-service'].indexOf(hash)>-1)apply(hash);
})();

(function(){
  var els=document.querySelectorAll('.card,.section-head,.proof-card');
  if(!('IntersectionObserver' in window))return;
  els.forEach(function(e){e.classList.add('reveal');});
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
  els.forEach(function(e){io.observe(e);});
})();

(function(){
  document.querySelectorAll('.carousel-wrap').forEach(function(w){
    var c=w.querySelector('.carousel');if(!c)return;
    var step=function(){return Math.min(360,c.clientWidth*.9);};
    var p=w.querySelector('.prev'),n=w.querySelector('.next');
    if(p)p.addEventListener('click',function(){c.scrollBy({left:-step(),behavior:'smooth'});});
    if(n)n.addEventListener('click',function(){c.scrollBy({left:step(),behavior:'smooth'});});
  });
  setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in');});},2500);
})();
document.addEventListener('contextmenu',function(e){if(e.target.closest('.proof-shot img,.lightbox img'))e.preventDefault();});
document.addEventListener('dragstart',function(e){if(e.target.closest('.proof-shot img,.lightbox img'))e.preventDefault();});
document.querySelectorAll('[data-proof-filter]').forEach(function(b){function go(){var f=b.getAttribute('data-proof-filter');document.querySelectorAll('[data-proof-filter]').forEach(function(x){x.classList.toggle('active',x===b);});document.querySelectorAll('.carousel .card[data-cat]').forEach(function(c){c.hidden=c.getAttribute('data-cat')!==f;});var car=document.querySelector('.carousel');if(car){car.scrollTo({left:0,behavior:'smooth'});car.scrollIntoView({behavior:'smooth',block:'center'});}}b.addEventListener('click',go);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
// counter animation
document.querySelectorAll('.proof .num,.chip').forEach(el=>{
 const t=el.textContent; const m=t.match(/([\d,]+\.?\d*)/); if(!m)return;
 const target=parseFloat(m[1].replace(/,/g,'')); if(!target)return;
 const dec=(m[1].split('.')[1]||'').length; const comma=m[1].includes(',');
 let start=null; const dur=1400;
 function step(ts){if(!start)start=ts;const p=Math.min((ts-start)/dur,1);const v=target*(1-Math.pow(1-p,3));
  let s=v.toFixed(dec); if(comma)s=Number(s).toLocaleString('en-US',{minimumFractionDigits:dec});
  el.textContent=t.replace(m[1],s); if(p<1)requestAnimationFrame(step); else el.textContent=t;}
 requestAnimationFrame(step);
});
