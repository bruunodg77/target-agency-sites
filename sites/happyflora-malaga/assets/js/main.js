(function(){
  var d=document.documentElement;d.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function start(){requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('loaded')})})}
  if(document.readyState!=='loading')start();else document.addEventListener('DOMContentLoaded',start);

  /* header */
  var top=document.getElementById('top');
  /* menu */
  var burger=document.getElementById('burger'),nav=document.getElementById('nav');
  function closeNav(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menú')}
  if(burger){
    burger.addEventListener('click',function(){
      var open=!nav.classList.contains('open');
      nav.classList.toggle('open',open);
      burger.setAttribute('aria-expanded',String(open));
      burger.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
      if(open){var f=nav.querySelector('a');if(f)f.focus()}
    });
    nav.addEventListener('click',function(e){if(e.target.tagName==='A')closeNav()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();burger.focus()}});
  }

  /* manifesto words */
  var man=document.querySelector('[data-words]'),words=[];
  if(man&&!reduce){
    man.innerHTML=man.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
    words=[].slice.call(man.querySelectorAll('.w'));
  }

  /* staggered reveals */
  var groups={};
  var items=[].slice.call(document.querySelectorAll('[data-rv], .enc__ring, .cta__sprig'));
  items.forEach(function(el){
    var p=el.parentElement,k=el.getAttribute('data-rv');
    if(k==='bloom'||k==='row'||k==='step'){
      var i=[].indexOf.call(p.children,el);
      el.style.setProperty('--d',(i*(k==='row'?0.09:0.14))+'s');
    }
  });
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -12% 0px',threshold:0.08});
    items.forEach(function(el){io.observe(el)});
  }else{items.forEach(function(el){el.classList.add('in')})}

  /* scroll: header, parallax, manifesto */
  var pars=reduce?[]:[].slice.call(document.querySelectorAll('[data-par]'));
  var ticking=false;
  function frame(){
    ticking=false;
    var y=window.scrollY,vh=window.innerHeight;
    if(top)top.classList.toggle('is-solid',y>40);
    pars.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<-200||r.top>vh+200)return;
      var f=parseFloat(el.getAttribute('data-par'));
      var c=r.top+r.height/2-vh/2;
      if(el.closest('.hero'))c=-y;
      el.style.transform='translate3d(0,'+(-c*f).toFixed(1)+'px,0)';
    });
    if(words.length){
      var r=man.getBoundingClientRect();
      var p=(vh*0.85-r.top)/(r.height+vh*0.35);
      p=Math.max(0,Math.min(1,p));
      var n=p*words.length*1.05;
      words.forEach(function(w,i){var o=Math.max(0,Math.min(1,n-i));w.style.opacity=(0.2+0.8*o).toFixed(2)});
    }
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  /* mouse parallax on hero bouquet */
  var hm=document.getElementById('heroMouse');
  if(hm&&!reduce&&window.matchMedia('(pointer:fine)').matches){
    var hero=hm.closest('.hero');
    hero.addEventListener('mousemove',function(e){
      var x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;
      hm.style.transform='translate3d('+(x*-26).toFixed(1)+'px,'+(y*-18).toFixed(1)+'px,0) rotateY('+(x*6).toFixed(1)+'deg)';
    });
    hero.addEventListener('mouseleave',function(){hm.style.transform=''});
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  frame();
})();
