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
