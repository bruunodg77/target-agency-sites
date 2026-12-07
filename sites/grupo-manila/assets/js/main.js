(function(){
  var d=document.documentElement;d.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function start(){requestAnimationFrame(function(){d.classList.add('loaded');hero()})}
  if(document.readyState==='complete')start();else window.addEventListener('load',start);

  /* Hero: el teléfono suena y se coge; el sello golpea; el ticket "calcula" */
  function hero(){
    var ph=document.querySelector('.phone'),bt=document.querySelector('.bubble__txt'),sc=document.querySelector('.scene__in'),scr=document.querySelector('.scr');
    if(!ph)return;
    if(reduce){ph.classList.add('answered');return}
    var lines=['Grupo Manila, ¿dígame?','¡Hola! Te lo miro ahora.','Sí, te lo explico.'],i=0;
    setTimeout(function(){sc.classList.add('thud')},1950);
    function cycle(first){
      ph.classList.remove('answered');
      setTimeout(function(){ph.classList.add('ring')},first?0:500);
      setTimeout(function(){ph.classList.remove('ring');bt.textContent=lines[i++%lines.length];ph.classList.add('answered')},first?900:2100);
    }
    setTimeout(function(){cycle(true)},1000);
    setInterval(function(){cycle(false)},7500);
    if(scr)setTimeout(function(){scramble(scr,'¿? €',1100)},2400);
  }
  function scramble(el,fin,dur){
    var s=performance.now();
    (function f(now){
      if(now-s<dur){el.textContent=(Math.floor(Math.random()*900)+100)+','+(Math.floor(Math.random()*90)+10)+' €';requestAnimationFrame(function(t){setTimeout(function(){f(performance.now())},55)})}
      else el.textContent=fin;
    })(s);
  }

  document.addEventListener('DOMContentLoaded',function(){
    var top=document.getElementById('top');
    var onS=function(){top.classList.toggle('is-solid',window.scrollY>30)};onS();
    window.addEventListener('scroll',onS,{passive:true});

    var b=document.getElementById('burger'),n=document.getElementById('nav');
    function close(){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menú')}
    b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';if(o){close();return}b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','Cerrar menú');n.classList.add('open');n.querySelector('a').focus()});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){close();b.focus()}});

    /* Cable del teléfono en "Cómo funciona": se dibuja con el scroll */
    var cord=document.getElementById('cordpath'),steps=document.querySelector('.steps');
    if(cord&&steps){
      var len=Math.ceil(cord.getTotalLength());steps.querySelector('.cord-line').style.setProperty('--len',len);
      var upd=function(){var r=steps.getBoundingClientRect(),vh=window.innerHeight;var p=reduce?1:Math.min(1,Math.max(0,(vh*0.95-r.top)/(vh*0.6)));steps.querySelector('.cord-line').style.setProperty('--p',p.toFixed(3))};
      upd();window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
    }

    var els=document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');
      if(t.classList.contains('rv-print')){var s=t.querySelector('.scramble');if(s)setTimeout(function(){scramble(s,s.dataset.final,1300)},1500)}
      io.unobserve(t)}})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  });
})();
