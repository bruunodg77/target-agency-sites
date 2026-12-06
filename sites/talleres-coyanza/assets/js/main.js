(function(){
  var d=document.documentElement;d.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function start(){requestAnimationFrame(function(){d.classList.add('loaded')})}
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
  document.addEventListener('DOMContentLoaded',function(){
    var top=document.getElementById('top');
    var onS=function(){top.classList.toggle('is-solid',window.scrollY>30)};onS();
    window.addEventListener('scroll',onS,{passive:true});
    var b=document.getElementById('burger'),n=document.getElementById('nav');
    b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.setAttribute('aria-label',o?'Abrir menú':'Cerrar menú');n.classList.toggle('open',!o);if(!o)n.querySelector('a').focus()});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
    var today=new Date().getDay();var r=document.querySelector('.hours__t tr[data-day="'+today+'"]');if(r)r.classList.add('today');
    var els=document.querySelectorAll('.rv,.draw');
    function count(el){var t=el.querySelector('[data-count]');if(!t||reduce)return;var end=parseFloat(t.dataset.count),s=performance.now();
      (function f(now){var p=Math.min((now-s)/1200,1),v=(end*(1-Math.pow(1-p,3))).toFixed(1).replace('.',',');t.textContent=v;if(p<1)requestAnimationFrame(f)})(s)}
    if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in','drawn')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add(t.classList.contains('draw')?'drawn':'in');if(t.classList.contains('rv-count'))count(t);io.unobserve(t)}})},{threshold:.18,rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  });
})();
