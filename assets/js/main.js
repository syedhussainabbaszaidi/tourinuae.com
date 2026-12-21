(function(){
var $=function(s,r){return(r||document).querySelector(s)},body=document.body;
var H=$('#siteH'),scrim=$('#scrim'),M=$('#mDrawer'),T=$('#tDrawer'),openBtn=$('#openMenu'),toursBtn=$('#openTours'),back=$('#backTop');
addEventListener('scroll',function(){H.classList.toggle('scrolled',scrollY>20)},{passive:true});
function set(el,on){el.classList.toggle('on',on);el.setAttribute('aria-hidden',on?'false':'true')}
function openMain(){set(M,true);scrim.classList.add('on');body.classList.add('lock');openBtn.setAttribute('aria-expanded','true');var c=$('[data-close]',M);c&&c.focus()}
function closeAll(){set(T,false);set(M,false);scrim.classList.remove('on');body.classList.remove('lock');openBtn.setAttribute('aria-expanded','false');openBtn.focus()}
function openTours(){set(T,true);var b=$('.dbody',T);b.scrollTop=0;back.focus()}
function backToTop(){set(T,false);document.querySelectorAll('.tgrp.open').forEach(function(g){g.classList.remove('open');g.querySelector('.tgh').setAttribute('aria-expanded','false')});var b=$('#mBody');b.scrollTo({top:0,behavior:'smooth'});toursBtn.focus()}
openBtn&&openBtn.addEventListener('click',openMain);toursBtn&&toursBtn.addEventListener('click',openTours);back&&back.addEventListener('click',backToTop);
scrim.addEventListener('click',closeAll);document.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',closeAll)});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(T.classList.contains('on'))backToTop();else if(M.classList.contains('on'))closeAll();document.querySelectorAll('.hasmega.open').forEach(function(h){h.classList.remove('open')})}});
addEventListener('resize',function(){if(innerWidth>=992&&M.classList.contains('on'))closeAll()});
document.querySelectorAll('.drawer a[href]').forEach(function(a){a.addEventListener('click',function(){body.classList.remove('lock')})});
// swipe right to go back / close
[[T,backToTop],[M,closeAll]].forEach(function(p){var x0=null,y0=0;p[0].addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
p[0].addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=Math.abs(e.changedTouches[0].clientY-y0);x0=null;if(dx>70&&dy<50&&p[0].classList.contains('on')&&!(p[0]===M&&T.classList.contains('on')))p[1]()},{passive:true})});
// desktop mega menu
var hm=$('.hasmega');if(hm){var b=$('.mbtn',hm),t;function o(v){hm.classList.toggle('open',v);b.setAttribute('aria-expanded',v)}
hm.addEventListener('mouseenter',function(){clearTimeout(t);o(true)});hm.addEventListener('mouseleave',function(){t=setTimeout(function(){o(false)},150)});
b.addEventListener('click',function(){o(!hm.classList.contains('open'))});document.addEventListener('click',function(e){if(!hm.contains(e.target))o(false)});hm.addEventListener('focusout',function(e){if(!hm.contains(e.relatedTarget))o(false)})}
// booking forms
document.querySelectorAll('.bform').forEach(function(f){var d=f.elements.date;if(d){var n=new Date();d.min=n.toISOString().slice(0,10)}
f.addEventListener('submit',function(e){e.preventDefault();var err=$('.ferr',f),bad=[];f.querySelectorAll('[required]').forEach(function(i){var v=(i.value||'').trim(),ok=!!v;if(i.name==='phone')ok=/^[+\d][\d\s\-()]{6,}$/.test(v);i.classList.toggle('is-invalid',!ok);if(!ok)bad.push(i)});
if(bad.length){err.hidden=false;err.textContent='Please complete the highlighted fields: '+bad.map(function(i){return i.closest('div').querySelector('label').textContent}).join(', ')+'.';bad[0].focus();return}
err.hidden=true;var g=function(k){return f.elements[k]?f.elements[k].value.trim():''};
var m='Hello, I would like to book: '+g('tour')+(g('buggy')?'\nBuggy option: '+g('buggy'):'')+'\nDate: '+g('date')+'\nGuests: '+g('guests')+(g('name')?'\nName: '+g('name'):'')+(g('phone')?'\nPhone: '+g('phone'):'')+(g('hotel')?'\nPickup area: '+g('hotel'):'')+(g('email')?'\nEmail: '+g('email'):'')+(g('message')?'\nMessage: '+g('message'):'');
window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(m),'_blank','noopener')})});
document.querySelectorAll('.rvs').forEach(function(r){var t=r.querySelector('.rvs-track'),p=r.querySelector('[data-rv="-1"]'),n=r.querySelector('[data-rv="1"]');
function st(){var c=t.querySelector('.rvc');return c.getBoundingClientRect().width+16}function u(){p.disabled=t.scrollLeft<4;n.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4}
p.addEventListener('click',function(){t.scrollBy({left:-st(),behavior:'smooth'})});n.addEventListener('click',function(){t.scrollBy({left:st(),behavior:'smooth'})});
t.addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()});
document.querySelectorAll('.tgh').forEach(function(b){b.addEventListener('click',function(){var g=b.closest('.tgrp'),was=g.classList.contains('open');
document.querySelectorAll('.tgrp.open').forEach(function(o){o.classList.remove('open');o.querySelector('.tgh').setAttribute('aria-expanded','false')});
if(!was){g.classList.add('open');b.setAttribute('aria-expanded','true');setTimeout(function(){var bd=$('.dbody',T);bd.scrollTo({top:Math.max(0,bd.scrollTop+g.getBoundingClientRect().top-bd.getBoundingClientRect().top-8),behavior:'smooth'})},120)}})});
document.querySelectorAll('.fh').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('.fcol'),o=c.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})});
})();
