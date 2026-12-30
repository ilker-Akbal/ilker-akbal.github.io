/* A reversible, native-scroll timeline shared by the game pages. */
(() => {
  'use strict';
  const tour = document.querySelector('.tour');
  const pin = tour.querySelector('.pin');
  const stage = tour.querySelector('.stage');
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const steps = Array.from(tour.querySelectorAll('li'));
  const buttons = Array.from(tour.querySelectorAll('[data-step]'));
  const backwards = tour.querySelector('.prev');
  const forwards = tour.querySelector('.next');
  const transport = tour.querySelector('.transport');
  const controls = tour.querySelector('.controls');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nextLabel = forwards.getAttribute('aria-label');
  const last = steps.length - 1;
  const clamp = n => Math.max(0,Math.min(n,1));
  const smooth = (a,b,n) => { const t=clamp((n-a)/(b-a));return t*t*(3-2*t); };
  const mix = (a,b,t) => a+(b-a)*t;
  const lerp = (a,b,n,x,y) => mix(x,y,smooth(a,b,n));
  const lang = document.documentElement.lang;
  const art = window.akbalScene;
  if (!ctx || !art) return;
  // An explicit opt-in applies only to this walkthrough, never to the OS.
  const heading = tour.querySelector('.lesson h2');
  const headingRow = document.createElement('div');
  const motion = document.createElement('button');
  motion.type='button';
  motion.className='motion-choice';
  motion.hidden=true;
  headingRow.className='lesson-head';
  heading.before(headingRow);
  headingRow.append(heading,motion);
  let optedIn=false;
  function motionLabel() {
    const label = lang==='tr'
      ? (optedIn?'Animasyonu kapat':'Animasyonu aç')
      : (optedIn?'Turn animation off':'Turn animation on');
    if (motion.textContent!==label) motion.textContent=label;
  }
  let images, requested = 0, dirty = false, active = -1, previous = -1;
  let inset = 0, travel = 0, pinned = false, failed = false;

  function local(x,y,k,rotation,opacity,fn) {
    if (opacity <= 0 || k <= .001) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(k,k);
    ctx.rotate(rotation);
    ctx.globalAlpha *= clamp(opacity);
    fn();
    ctx.restore();
  }
  function shadow(x,y,r,h,strength) {
    if (r<1 || h<1 || strength<=0) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(r,h);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(31,14,4,'+strength+')');
    g.addColorStop(1,'rgba(31,14,4,0)');
    ctx.fillStyle=g;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  function gleam(x,y,size,rotation,color) {
    local(x,y,size,rotation,1,()=>{
      ctx.beginPath();
      ctx.moveTo(0,-1);
      for(let i=0;i<4;i++){ctx.quadraticCurveTo(.085,-.12,.8,0);ctx.rotate(Math.PI/2);}
      ctx.closePath();
      ctx.fillStyle=color;ctx.fill();
    });
  }
  const kit = {ctx,local,shadow,gleam,smooth,clamp,mix,lerp};
  function updateStep(index) {
    if (index===active) return;
    active=index;
    steps.forEach((el,i)=>{
      el.classList.toggle('active',i===index);
      buttons[i].setAttribute('aria-current',i===index?'step':'false');
    });
    tour.querySelector('.position').textContent='0'+(index+1)+' / 0'+steps.length;
    backwards.disabled=index===0;
    const done=index===last;
    forwards.classList.toggle('again',done);
    forwards.setAttribute('aria-label',done?(lang==='tr'?'Başa dön':'Restart'):nextLabel);
    tour.querySelector('.hint').hidden=done;
    tour.querySelector('.finish').hidden=!done;
  }
  function tick() {
    requested=0;
    if (dirty) {dirty=false;layout();}
    const pos=tour.getBoundingClientRect().top;
    // A short settling interval keeps the end frame readable on a fast swipe.
    const amount = pinned ? clamp((inset-pos)/travel) : 1;
    const phase = Math.min(last,Math.max(0,amount*3.2-.09));
    if (Math.abs(phase-previous) < .0001) return;
    previous=phase;
    if(pinned) {
      updateStep(Math.min(last,Math.floor(phase+.40)));
      buttons.forEach((button,i) => button.style.setProperty('--filled',clamp(phase+.63-i+Math.max(phase-2.6,0)).toFixed(3)));
    }
    if (images) {
      ctx.clearRect(0,0,960,960);
      art.paint(phase,images,kit);
    }
  }
  function queue() {
    if (!requested) requested=requestAnimationFrame(tick);
  }
  function layout() {
    const capable=!failed && CSS.supports('position','sticky') && (innerHeight>=480 || (innerWidth>=500 && innerHeight>=288));
    motion.hidden=!capable || !reduced.matches;
    if (!motion.hidden) motionLabel();
    const wants=capable && (!reduced.matches || optedIn);
    tour.classList.toggle('scroll',wants);
    controls.hidden=transport.hidden=!wants;
    const h=pin.getBoundingClientRect().height;
    pinned=wants && h<=innerHeight-8;
    if (wants && !pinned) motion.hidden=true;
    tour.classList.toggle('scroll',pinned);
    controls.hidden=transport.hidden=!pinned;
    if(pinned) {
      inset=Math.max(0,Math.floor((innerHeight-h)/2));
      tour.style.setProperty('--stick',inset+'px');
      tour.style.setProperty('--panel',h+'px');
      travel=Math.max(1,tour.getBoundingClientRect().height-h);
    }
    previous=-1;
  }
  function resize() { dirty=true;queue(); }
  function go(index) {
    if (!pinned) return;
    const target=scrollY+tour.getBoundingClientRect().top-inset;
    const amount=index===0?0:index===last?1:(index+.09)/3.2;
    scrollTo({top:target+travel*amount,behavior:'smooth'});
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>go(i)));
  backwards.addEventListener('click',()=>go(Math.max(0,active-1)));
  forwards.addEventListener('click',()=>go(active===last?0:active+1));
  motion.addEventListener('click',()=>{
    optedIn=!optedIn;
    layout();
    const y=scrollY+tour.getBoundingClientRect().top;
    scrollTo({top:y-(pinned?inset:16),behavior:'instant'});
    queue();
  });
  document.querySelector('.jump').addEventListener('click',event=>{
    if(!pinned||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    event.preventDefault();
    go(0);
    if (!event.detail) buttons[0].focus({preventScroll:true});
  });
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',resize,{passive:true});
  addEventListener('pageshow',resize);
  reduced.addEventListener?.('change',()=>{optedIn=false;resize();});
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(pin);
  document.fonts?.ready.then(resize);
  layout();
  queue();
  const folder = new URL('.',document.currentScript.src);
  Promise.all(art.assets.map(file=>new Promise((ok,no)=>{
    const img=new Image();
    img.onload=()=>ok(img);
    img.onerror=no;
    img.src=new URL(file,folder);
  }))).then(data=>{
    images=data;
    stage.classList.add('loaded');
    previous=-1;queue();
  }).catch(()=>{ failed=true;resize(); });
  if(!reduced.matches) {
    const dust=document.querySelector('.dust');
    for(let i=0;i<18;i++){
      const el=document.createElement('i');
      el.style.left=(42+((i*37)%54))+'%';
      el.style.top=(28+((i*23)%64))+'%';
      el.style.animationDelay=(i*0.12-.8)+'s';
      el.style.animationDuration=(2.1+(i%4)*.45)+'s';
      dust.appendChild(el);
    }
  }
})();
