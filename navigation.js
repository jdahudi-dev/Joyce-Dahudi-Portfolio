/* Navigation par sections + introduction typographique. Aucun curseur personnalisé. */
(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const hero=$('#accueil'), h1=$('.hero h1'), menu=$('#menu');
 // Supprime toute trace d'ancien curseur animé si un ancien script l'a injecté.
 $$('.cinema-cursor,.cursor-dot').forEach(n=>n.remove());
 // Intro : nom écrit lettre par lettre, fond clair, puis révélation de l'accueil.
 if(!reduce && !sessionStorage.getItem('jd-intro-light-seen')){
   const intro=document.createElement('div');intro.className='light-intro';
   intro.innerHTML='<div class="light-intro-name" aria-label="Joyce Dahudi"><span>Joyce</span><span>Dahudi</span></div><div class="light-intro-line"></div>';
   Object.assign(intro.style,{position:'fixed',inset:'0',zIndex:'10000',display:'grid',placeContent:'center',justifyItems:'center',gap:'22px',background:'#fbfaf7',color:'#203b64',transition:'opacity .75s cubic-bezier(.16,1,.3,1),visibility .75s'});
   const name=intro.querySelector('.light-intro-name');Object.assign(name.style,{display:'flex',gap:'.22em',fontSize:'clamp(2.7rem,9vw,7rem)',fontWeight:'700',letterSpacing:'-.07em',lineHeight:'1.05'});
   [...name.children].forEach((word,wi)=>{const letters=[...word.textContent];word.textContent='';word.style.fontFamily=wi?'Fraunces,Georgia,serif':'Sora,system-ui';word.style.fontStyle=wi?'italic':'normal';word.style.display='inline-flex';letters.forEach((ch,i)=>{const s=document.createElement('span');s.textContent=ch;s.style.cssText='display:inline-block;opacity:0;transform:translateY(35px) rotate(7deg);animation:introLetter .65s cubic-bezier(.16,1,.3,1) '+(wi*5+i)*.075+'s forwards';word.append(s);});});
   const line=intro.querySelector('.light-intro-line');Object.assign(line.style,{height:'2px',width:'0',background:'linear-gradient(90deg,#315fbd,#e4ad24)',animation:'introLine .8s ease 1.1s forwards'});
   const st=document.createElement('style');st.textContent='@keyframes introLetter{to{opacity:1;transform:none}}@keyframes introLine{to{width:min(42vw,260px)}}';document.head.append(st);document.body.append(intro);
   const finish=()=>{if(!intro.isConnected)return;intro.style.opacity='0';intro.style.visibility='hidden';sessionStorage.setItem('jd-intro-light-seen','1');setTimeout(()=>intro.remove(),800);};
   setTimeout(finish,2300);intro.addEventListener('click',finish,{once:true});
 } else if(h1) h1.classList.add('type-shift');
 if(h1&&!reduce){setTimeout(()=>h1.classList.add('type-shift'),2100);}
 // Navigation ancrée : chaque entrée déclenche une transition courte et garde le scroll natif.
 const links=$$('a[href^="#"]');
 links.forEach(a=>a.addEventListener('click',e=>{
   const id=a.getAttribute('href'),target=$(id);if(!target)return;
   if(menu?.classList.contains('open')){menu.classList.remove('open');$('.burger')?.setAttribute('aria-expanded','false');}
   target.classList.remove('is-entering');void target.offsetWidth;target.classList.add('is-entering');
   if(!reduce){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',id);}
 }));
 // Active state du menu, sans imposer un écran fixe ni bloquer le défilement naturel.
 const observed=$$('main section[id],#formations,#parcours');
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   const id=entry.target.id;
   $$('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 }),{rootMargin:'-25% 0px -60% 0px',threshold:0});
 observed.forEach(el=>io.observe(el));
 // Révélations décalées pour une lecture fluide.
 if(!reduce){
   const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
     if(!entry.isIntersecting)return;entry.target.classList.add('reveal-visible');reveal.unobserve(entry.target);
   }),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
   $$('.hero-copy,.hero-photo,#apropos .split p,#apropos .chips,#formations li,#certifs li,#parcours li,.sk,.card,.cols>div,.timeline li').forEach((el,i)=>{
     el.style.setProperty('--reveal-delay',(i%4)*85+'ms');el.classList.add('reveal-item');reveal.observe(el);
   });
 }
})();
