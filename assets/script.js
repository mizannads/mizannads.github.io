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
  var btns=document.querySelectorAll('[data-lightbox]');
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
    var fc=b.parentElement.querySelector('figcaption');
    cap.textContent=fc?fc.textContent.replace(/\s*·\s*tap to enlarge\s*$/,''):'';
    box.classList.add('open');document.body.style.overflow='hidden';closeBtn.focus();
  });});
  closeBtn.addEventListener('click',close);
  box.addEventListener('click',function(e){if(e.target===box)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('open'))close();});
})();
