/* One batch, six portions, a single tray and the first sale. All positions
   derive from scroll progress, so even a half-finished action is reversible. */
window.akbalScene = (() => {
  const pi=Math.PI;
  const parts=[[100,182,490,372],[784,200,548,333],[51,910,605,328],[793,851,532,421]];
  function paint(p,[pantry,till],{ctx:c,local,shadow,gleam,smooth,mix,clamp}) {
    function item(id,x,y,w,rotation=0,a=1) {
      if (w<1 || a<=0) return;
      const [sx,sy,sw,sh]=parts[id], h=w*sh/sw;
      local(x,y,1,rotation,a,()=>c.drawImage(pantry,sx,sy,sw,sh,-w/2,-h/2,w,h));
    }
    function ellipse(x,y,rx,ry,col){
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fillStyle=col;c.fill();
    }
    function coin(x,y,r,t){
      local(x,y,r/60,-.23+Math.sin(t*3)*.2,1,()=>{
        c.scale(.35+.65*Math.abs(Math.cos(t*2*pi)),1);
        ellipse(0,7,59,58,'#9b420d');ellipse(0,1,59,58,'#d97809');
        const g=c.createLinearGradient(0,-60,0,60);
        g.addColorStop(0,'#ffffd5');g.addColorStop(.45,'#ffdd31');g.addColorStop(1,'#ff9e08');
        ellipse(0,-4,58,57,g);ellipse(0,-4,46,46,'#c07018');ellipse(0,-1,45,44,'#ffc632');
        gleam(0,0,30,.08,'#fff6b1');gleam(-37,-42,15,-.23,'#fffdf2');
      });
    }
    function steam(x,y,t) {
      for(let i=0;i<8;i++){
        const s=(i*.447+t)%1;
        const px=x+Math.sin(pi*(s*1.7+i))*(6+22*s)+i%3*44-44;
        const py=y-225*s;
        const radius=17+55*s;
        const fog=c.createRadialGradient(px,py,0,px,py,radius);
        fog.addColorStop(0,'rgba(255,255,235,'+(.42*(1-s))+')');
        fog.addColorStop(1,'rgba(255,255,240,0)');
        ellipse(px,py,radius,radius,fog);
      }
    }
    const raised=smooth(0,.28,p);
    const split=smooth(.25,.49,p);
    const put=smooth(.22,.77,p);
    const enter=smooth(1.04,1.38,p);
    const leave=smooth(1.51,1.91,p);
    const inside=enter-leave;
    const cooked=smooth(1.37,1.56,p);
    const served=smooth(2.09,2.67,p);
    const sold=smooth(2.36,2.8,p);
    // The ceramic rim hides the bottom of the dough until it rises over the bowl.
    if(p<.78){
      const x=478-795*put;
      const y=638+12*Math.sin(pi*put);
      const width=535;
      shadow(x,y+177,314,65,.68);
      item(3,x,y,width);
      if(split<1){
        c.save();c.beginPath();c.moveTo(0,0);c.lineTo(960,0);c.lineTo(960,476);
        c.lineTo(690,500);c.quadraticCurveTo(484,682,268,510);
        c.lineTo(0,493);c.closePath();c.clip();
        item(0,480,y-131-raised*213,346+33*raised,-.19*raised,1-split);
        c.restore();
      }
      for(let j=0;j<90;j++){
        const t=(p*2.3+(j*31%89)/89)%1;
        const a=(j*59)%99/99;
        const dx=425*(a-.5)*(1+t*.55);
        const height=60+115*((j*283)%71)/71;
        const px=480+dx,py=445-raised*149-height*(4*t*(1-t));
        c.globalAlpha=(.14+.8*Math.sin(pi*t))*(1-put);
        ellipse(px,py,1.7+j%4,1.9+j%4,'#fffbe4');
      }
      c.globalAlpha=1;
    }
    const tx=480+920*(1-put)-299*inside-263*served;
    const ty=691-inside*408+42*served-56*Math.sin(pi*inside);
    const scale=1-.819*inside-.475*served;
    if(put>0){
      shadow(tx,ty+154*scale,458*scale,75*scale,.66);
      local(tx,ty,scale,0,1,()=>{
        item(2,0,0,864);
        for(let j=0;j<6;j++){
          const row=Math.floor(j/3),col=j%3;
          const x=(col-1)*(row?233:207),y=row?-3:-126;
          const u=clamp((p-.29-j*.035)/.43);
          const arrival=1-Math.pow(1-u,2);
          const height=265*(1-u)+140*Math.sin(pi*u);
          const bounce=12*Math.sin(pi*clamp((p-.72-.035*j)/.09));
          const xx=x*arrival+(1-arrival)*(480-tx);
          const yy=y-height-bounce;
          const soldLoaf=j===5?sold:0;
          if(u>0&&soldLoaf<1){
            const w=(row?222:202);
            shadow(x,y+82,130,29,.59*arrival*(1-soldLoaf));
            const raw=1-cooked;
            item(0,xx,yy,w*.88*smooth(0,.23,u),(.8-col*.8)*(1-u),raw);
            item(1,xx+765*soldLoaf,yy-270*Math.sin(soldLoaf*pi),w,-.055*(col-1)+soldLoaf*.71,cooked*(1-soldLoaf));
          }
        }
        if(cooked>0){
          for (let i=0;i<3;i++) steam(-207+207*i,-173,Math.max(0,(p-1.37)*1.4+i*.21));
        }
      });
    }
    if(inside>.05){
      const r=90+195*inside;
      const fire=c.createRadialGradient(177,272,8,177,272,r);
      fire.addColorStop(0,'rgba(255,246,129,'+(.78*inside)+')');
      fire.addColorStop(.46,'rgba(255,158,19,'+(.56*inside)+')');
      fire.addColorStop(1,'rgba(255,105,0,0)');
      ellipse(177,272,r,r,fire);
    }
    if(served>0){
      const x=1280-594*served;
      const y=566;
      shadow(x,y+246,317,65,.68);
      c.drawImage(till,x-254,y-254,508,508);
      for(let j=0;j<3;j++){
        const t=clamp((p-2.51-.08*j)/.315);
        if(t<=0)continue;
        const px=x-119+115*j+70*(t-1);
        const py=y-136-(j===1?273:201)*t-74*Math.sin(pi*t);
        coin(px,py,61*smooth(0,.34,t),t);
        gleam(px-57,py-59,24*t,1.4*t,'#fff7be');
      }
    }
    for(let j=0;j<8;j++){
      const a=j*2*pi/8;
      const u=Math.max(0,Math.sin(clamp((p-1.72)/.62)*pi));
      gleam(480+Math.cos(a)*375,522+Math.sin(a)*154-100*u,(j%2?29:14)*u,j*.31+p,'#fff9ce');
    }
  }
  return {assets:['pastry.webp','till.webp'],paint};
})();
