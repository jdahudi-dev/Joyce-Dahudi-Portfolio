/* CINEMATIC INTERACTIONS — progressif, accessible et mobile-friendly */
(() => {
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
 const root = document.documentElement;
 const expo = 'cubic-bezier(.16,1,.3,1)';
 const make = (tag, cls, html='') => { const n=document.createElement(tag); if(cls)n.className=cls; n.innerHTML=html; return n; };

 // Intro cinématique : durée maximale 2 secondes, cliquable pour passer.
 if(false && !reduce && !sessionStorage.getItem('jd-intro-seen')){
   const intro=make('div','cinema-intro','<div class="cinema-core"><i></i><b>JD</b><small>JOYCE DAHUDI</small></div><button type="button" aria-label="Passer l’introduction">PASSER ↗</button>');
   document.body.append(intro);
   const finish=()=>{if(!intro.isConnected)return; intro.classList.add('is-done'); sessionStorage.setItem('jd-intro-seen','1'); setTimeout(()=>intro.remove(),850);};
   intro.querySelector('button').addEventListener('click',finish,{once:true});
   requestAnimationFrame(()=>intro.classList.add('is-playing'));
   setTimeout(finish,1850);
 } else document.body.classList.add('cinema-ready');

 // Lenis : chargement différé, repli sur le scroll natif si le CDN est indisponible.
 if(!reduce && !matchMedia('(max-width:700px)').matches){
   const s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/bundled/lenis.min.js'; s.defer=true;
   s.onload=()=>{ if(!window.Lenis)return; const lenis=new Lenis({duration:1.15,easing:t=>1-Math.pow(1-t,4),smoothWheel:true, smoothTouch:false}); window.lenis=lenis; const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)}; requestAnimationFrame(raf); };
   document.head.append(s);
 }

 // Paragraphes : révélation mot par mot, sans réécrire les textes ni les liens.
 if(!reduce){
   document.querySelectorAll('main section p:not(.hook):not(.lead)').forEach(p=>{
     if(p.children.length || !p.textContent.trim())return;
     const words=p.textContent.trim().split(/\s+/); const frag=document.createDocumentFragment();
     words.forEach((word,i)=>{const span=make('span','cinema-word');span.textContent=word;span.style.setProperty('--word-index',i);frag.append(span);if(i<words.length-1)frag.append(' ');});
     p.replaceChildren(frag); p.classList.add('cinema-words');
   });
   const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
     if(e.isIntersecting){e.target.classList.add('words-on');reveal.unobserve(e.target);}
   }),{threshold:.18});
   document.querySelectorAll('.cinema-words').forEach(p=>reveal.observe(p));
 }

 // Spotlight + tilt 3D sur les études de cas.
 const cards=[...document.querySelectorAll('#projets-list .card')];
 cards.forEach(card=>{
   card.classList.add('cinema-card');
   if(!fine||reduce)return;
   let rect;
   card.addEventListener('pointermove',e=>{
     rect=rect||card.getBoundingClientRect();
     const x=(e.clientX-rect.left)/rect.width, y=(e.clientY-rect.top)/rect.height;
     card.style.setProperty('--spot-x',(x*100)+'%');card.style.setProperty('--spot-y',(y*100)+'%');
     card.style.transform='perspective(1100px) rotateX('+((.5-y)*3.5)+'deg) rotateY('+((x-.5)*4.5)+'deg)';
   });
   card.addEventListener('pointerleave',()=>{rect=null;card.style.transform='';});
 });

 // Curseur lumineux avec libellé VOIR sur les projets.
 if(false && fine&&!reduce){
   const cursor=make('div','cinema-cursor','<span></span>');
   const dot=make('i','cursor-dot');
   document.body.append(cursor,dot);
   let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,raf=0;
   addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cursor.classList.toggle('cursor-view',!!e.target.closest('#projets-list .card')); if(!raf)raf=requestAnimationFrame(draw);},{passive:true});
   function draw(){x+=(tx-x)*.22;y+=(ty-y)*.22;cursor.style.transform='translate3d('+x+'px,'+y+'px,0)';dot.style.transform='translate3d('+tx+'px,'+ty+'px,0)';if(Math.hypot(tx-x,ty-y)>.4)raf=requestAnimationFrame(draw);else raf=0;}
   document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('pointerenter',()=>cursor.classList.add('cursor-hover'));el.addEventListener('pointerleave',()=>cursor.classList.remove('cursor-hover'));});
 }

 // Distorsion discrète selon la vélocité du scroll, uniquement via transform.
 if(!reduce){
   let last=scrollY,velocity=0,frame=0;
   const targets=[...document.querySelectorAll('.card .hv,.hero-photo img,.brand img')];
   addEventListener('scroll',()=>{const now=scrollY;velocity=Math.max(-5,Math.min(5,(now-last)*.08));last=now;if(frame)return;frame=requestAnimationFrame(()=>{
     targets.forEach(el=>{el.style.transform='skewY('+(-velocity*.16)+'deg)';});
     velocity*=.25;frame=0;
   });},{passive:true});
 }
 // Les liens d’ancrage restent fluides même sans Lenis.
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
   const target=document.querySelector(a.getAttribute('href'));if(!target)return;
   if(window.lenis){e.preventDefault();window.lenis.scrollTo(target,{duration:1.1,easing:t=>1-Math.pow(1-t,4)});}
 }));
})();
