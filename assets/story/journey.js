/* One reversible timeline. The scrollbar, touch, wheel and keyboard all
   follow the same native document position. No capture or scroll snapping. */
(() => {
  'use strict';
  const tour = document.querySelector('.tour');
  const pin = tour.querySelector('.pin');
  const canvas = pin.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const art = window.akbalScene;
  if (!ctx || !art || !CSS.supports('position','sticky')) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const captions = Array.from(pin.querySelectorAll('.intro, .steps li'));
  const bars = Array.from(pin.querySelectorAll('.meter i'));
  const panorama = pin.querySelector('.panorama');
  const keyart = pin.querySelector('.keyart');
  const plane = pin.querySelector('.plane');
  const dust = pin.querySelector('.dust');
  const hint = pin.querySelector('.hint span');
  const original = hint.textContent;
  const tr = document.documentElement.lang === 'tr';
  const folder = new URL('.',document.currentScript.src);
  const clamp = n => Math.max(0,Math.min(n,1));
  const smooth = (a,b,n) => { const t=clamp((n-a)/(b-a));return t*t*(3-2*t); };
  const mix = (a,b,t) => a+(b-a)*t;
  const lerp = (a,b,n,x,y) => mix(x,y,smooth(a,b,n));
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

  let images, frame = 0, travel = 1, layout = true, old = -1, previousPhase = -1;
  const canWipe = CSS.supports('clip-path','circle(10px at 0 0)');
  let near, far;
  function render() {
    frame = 0;
    if (!tour.classList.contains('scroll')) return;
    if (layout) {
      travel = Math.max(1, tour.offsetHeight - pin.offsetHeight);
      near = Math.hypot(.45*pin.offsetWidth,.25*pin.offsetHeight) - 12;
      far = Math.hypot(1.45*pin.offsetWidth,1.25*pin.offsetHeight) + 2;
      // Scene coordinates are always 960 square. Limit mobile memory and
      // avoid painting unused high-DPI pixels on large monitors.
      const side = Math.round(Math.min(1440, plane.offsetWidth * (devicePixelRatio || 1)));
      if (side > 0 && canvas.width !== side) {
        canvas.width = canvas.height = side;
        ctx.setTransform(side/960,0,0,side/960,0,0);
      }
      old = previousPhase = -1;
      layout = false;
    }
    const amount = clamp(-tour.getBoundingClientRect().top / travel);
    if (old === amount) return;
    old = amount;
    // Leave a little time to read the first and last shots at rest.
    const time = 4.2 * amount;
    const phase = 3 * clamp((time - .9) / 3);
    const reveal = smooth(.14,.82,time);
    const still = reduced.matches;
    // Keep the cover intact until the game sprites have loaded.
    const cut = images ? (still ? smooth(.42,.56,time) : reveal) : 0;
    const wipe = canWipe && !still && cut > 0 && cut < 1;
    pin.classList.toggle('revealing',wipe);
    if (wipe) pin.style.setProperty('--radius',mix(far,near,cut)+'px');
    panorama.style.opacity = wipe ? 1 : 1-cut;
    keyart.style.transform = still ? 'none' : 'scale(' + (1 + .16*reveal) + ')';
    plane.style.transform = still ? 'translate(-50%,-50%)' :
      'translate(-50%,' + (-50+7*(1-reveal)) + '%) scale(' + (.87+.13*reveal) + ')';
    dust.style.opacity = 1 - .75*reveal;

    // Only one caption is visible even if the visitor stops on a cut.
    const index = time < .5 ? 0 : 1 + Math.round(phase);
    const offset = index === 0 ? -smooth(.12,.5,time) :
      index === 1 && time < .9 ? 1-smooth(.5,.9,time) :
      (index-1-phase)*2;
    const shift = still ? 0 : offset*offset*offset;
    captions.forEach((el,i)=>{
      el.style.opacity = i===index ? 1-.26*Math.abs(shift) : 0;
      el.style.pointerEvents = i===index ? 'auto' : 'none';
      if (i===index) el.style.transform='translateY(calc(-50% + '+(shift*19)+'px))';
    });
    bars.forEach((bar,i)=>{
      bar.style.transform = 'scaleX('+clamp((time-.32)/.895-i)+')';
    });
    const message = !index ? original : phase >= 2.96 ?
      (tr ? 'İndirmek için kaydır' : 'Scroll to download') :
      (tr ? 'Kaydırmaya devam et' : 'Keep scrolling');
    if (hint.textContent !== message) hint.textContent = message;
    if (images && phase !== previousPhase) {
      ctx.clearRect(0,0,960,960);
      art.paint(phase, images, kit);
      previousPhase = phase;
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(render); }
  function resize() { layout = true; queue(); }
  tour.classList.add('scroll');
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',resize,{passive:true});
  addEventListener('pageshow',resize);
  reduced.addEventListener?.('change',resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(pin);
  render();
  Promise.all(art.assets.map(file=>new Promise((resolve,reject)=>{
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = new URL(file,folder);
  }))).then(data=>{
    images = data;
    old = -1;
    queue();
  }).catch(()=>tour.classList.remove('scroll'));

  for(let i=0; i<15; i++) {
    const mote=document.createElement('i');
    mote.style.left=(40+((i*37)%56))+'%';
    mote.style.top=(18+((i*29)%70))+'%';
    mote.style.animationDelay=(-i*.67)+'s';
    mote.style.animationDuration=(3.5+(i%5)*.6)+'s';
    dust.appendChild(mote);
  }
})();
