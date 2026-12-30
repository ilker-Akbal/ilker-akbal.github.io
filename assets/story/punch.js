/* Level 58. Each die cuts precisely its matching cells. The right pin
   catches the falling orange tile one row above the next purple tile. */
window.akbalScene = (() => {
  const recipes = [
    [[0,0,4],[0,1,1],[1,1,4]],
    [[0,0,1],[1,0,1]],
    [[0,0,3],[1,0,4],[2,0,3],[1,1,4]]
  ];
  const tiles = [
    [2,2,4,0],[2,3,1,0],[3,3,4,0],
    [2,1,1,1],[3,2,1,1],
    [1,5,3,2],[2,5,4,2],[3,5,3,2],[2,4,4,2]
  ];
  const colors={
    4:['#e6d6ff','#bc9afa','#8750c8','#612fac'],
    1:['#ffc998','#ff8550','#e75231','#aa2d11'],
    3:['#eeffae','#bce96b','#89bd3b','#4a8314']
  };
  const confetti=['#ffe13e','#fff4aa','#ff8454','#16e5d2','#bc99ff'];
  const pi=Math.PI;
  function paint(p,[heli],{ctx:c,shadow,local,gleam,smooth,clamp,mix}) {
    function box(x,y,w,h,r,fill,edge,stroke=2) {
      c.beginPath();
      if(c.roundRect) c.roundRect(x,y,w,h,r);
      else c.rect(x,y,w,h);
      if(fill){c.fillStyle=fill;c.fill();}
      if(edge){c.lineWidth=stroke;c.strokeStyle=edge;c.stroke();}
    }
    function grad(y,h,a,b,d) {
      const g=c.createLinearGradient(0,y,0,y+h);
      g.addColorStop(0,a); g.addColorStop(.52,b); g.addColorStop(1,d);
      return g;
    }
    function dot(x,y,r,f) {
      c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=f;c.fill();
    }
    function line(points,col,w,close=false) {
      c.beginPath(); c.lineJoin='round'; c.lineCap='round';
      for(const [x,y] of points)c.lineTo(x,y);
      if(close)c.closePath();
      c.lineWidth=w;c.strokeStyle=col;c.stroke();
    }
    function tile(x,y,id,w,selected) {
      if(w<.2)return;
      local(x,y,w/100,0,1,()=>{
        const [a,b,d,e]=colors[id];
        if(selected){
          c.save();c.shadowBlur=15;c.shadowColor='#ffd34d';
          box(-52,-52,104,104,16,'#fff6b0');c.restore();
        }
        box(-48,-45,96,96,13,e);
        box(-48,-49,96,92,13,grad(-48,98,a,b,d),a,2);
        box(-39,-44,78,5,3,'#ffffff96');
        if(w<26)return;
        if(id===4)line([[0,-22],[20,-2],[0,18],[-20,-2]],e,4,true);
        if(id===3)line([[0,-21],[21,15],[-21,15]],e,4,true);
        if(id===1){c.beginPath();c.arc(0,-2,18,0,2*pi);c.strokeStyle=e;c.lineWidth=4;c.stroke();}
      });
    }
    function screw(x,y){
      dot(x,y+4,11,'#002734');dot(x,y,10,'#fbb544');dot(x-2,y-3,6,'#ffdd79');
      line([[x-4,y+4],[x+4,y-4]],'#754322',3.2);
    }
    function pin(x,y){
      dot(x,y+5,36,'#072631');dot(x,y,34,'#9cbfc4');
      dot(x,y-3,28,grad(y-28,56,'#fffdf1','#cbdfdb','#749ba0'));
      line([[x-13,y-2],[x+13,y-2]],'#2a4755',8);
      line([[x,y-15],[x,y+11]],'#2a4755',8);
    }
    const fall = smooth(.378,.61,p);
    const collapse = smooth(2.41,2.77,p);
    const flight=smooth(2.56,3,p);
    const selectedIndex = p<.48?0:p<1.48?1:2;
    const boardT = 1-collapse;
    const size=115;
    const X = x => 480+(x-2)*size;
    const Y = y => 556+(y-3)*size;
    const slots = i => 290+i*190;
    const check = (i) => smooth(i+.36,i+.62,p);
    shadow(480,866,396,55,.49*boardT);
    local(480,480+collapse*810,1-collapse*.28,0,boardT,()=>{
      c.translate(-480,-480);
      box(138,226,684,654,56,'#062d3a');
      box(138,206,684,656,56,grad(206,660,'#79e4df','#119e9b','#046766'),'#063d49',8);
      box(156,225,648,621,41,'#185465','#8edded',3);
      box(179,254,602,604,23,'#112f3e','#096d6a',4);
      for(let i=0;i<5;i++)for(let j=1;j<=5;j++){
        const x=X(i),y=Y(j);
        box(x-54,y-54,108,108,12,grad(y-50,113,'#284a58','#2a505d','#335765'),'#163c4c',2);
      }
      pin(X(0),Y(4));pin(X(3),Y(4));
      for(const x of [158,802])for(const y of [321,544,784])screw(x,y);
      // The die tray above the board mirrors the three recipe shapes.
      box(171,82,618,165,34,'#07414b');
      box(171,67,618,167,34,grad(67,159,'#bafbf0','#26b4ad','#087571'),'#073843',6);
      for(let i=0;i<3;i++){
        const x=slots(i),y=151,done=check(i);
        const lit=i===selectedIndex && p<i+.38;
        box(x-84,y-63,168,126,22,'#0a3541',lit?'#ffcd3a':'#177578',lit?7:4);
        const turn=i===2?pi*smooth(1.53,1.93,p):0;
        local(x,y,1-done,turn,1-done,()=>{
          const step=i===2?42:47;
          for(const [u,v,id] of recipes[i])tile((u-(i===2?1:.5))*step,(v-(i===1?0:.5))*step,id,step*.93);
        });
        local(x,y,done,0,done,()=>{
          dot(0,0,36,'#aceda2');
          line([[-18,0],[-6,12],[18,-13]],'#0b5246',9);
        });
      }
      // The first two falling tiles have different travel distances.
      const dy=Math.sin(clamp((p-.61)/.10)*pi)*.067;
      for(const [x,y,id,group] of tiles){
        const u=p-group;
        if(u>=.36)continue;
        const picked=group===0||p>group-.36;
        const pressing=smooth(.16,.315,u)-smooth(.315,.36,u);
        const row=group===1?y+((x===2?2:1)*fall)-dy:y;
        tile(X(x),Y(row)+pressing*5,id,size*(.92-.105*pressing),picked);
      }
      for(let i=0;i<3;i++){
        const q=p-i;
        const x=[X(2.5),X(2.5),X(2)][i], y=[Y(2.5),Y(3),Y(4.5)][i];
        if(q>.06&&q<.39){
          const u=(q-.06)/.33;
          c.strokeStyle='#fff7c6';c.lineWidth=8-6*u;
          c.globalAlpha=1-u;
          c.beginPath();c.arc(x,y,38+u*98,0,pi*2);c.stroke();
          c.globalAlpha=boardT;
        }
        if(q<.36||q>.63)continue;
        const u=smooth(.36,.63,q);
        local(mix(x,slots(i),u)+72*Math.sin(pi*u),mix(y,151,u)-95*Math.sin(pi*u),1-.8*u,i===2?pi:0,1-u*u,()=>{
          for (const [dx,dy,id] of recipes[i])tile((dx-(i===2?1:.5))*size,(dy-(i===1?0:.5))*size,id,105);
        });
        for(let j=0;j<15;j++){
          const a=j*pi*2/15,r=79+u*130;
          gleam(x+r*Math.sin(a),y+r*Math.cos(a)+65*u*u,16*Math.sin(pi*u),u*4+j,confetti[j%5]);
        }
      }
    });
    const takeoff=smooth(2.52,2.84,p);
    if(takeoff>0) {
      const cx=483-64*Math.sin(pi*flight);
      const cy=845-393*flight;
      shadow(480,863,298-95*flight,49-11*flight,.5*takeoff);
      const glow=c.createRadialGradient(cx,cy,10,cx,cy,430);
      glow.addColorStop(0,'#ffed81cb');glow.addColorStop(1,'#ffff9b00');
      c.fillStyle=glow;c.fillRect(0,0,960,960);
      const spin=Math.floor((p-2.52)*97)%12;
      local(cx,cy,.25+.75*takeoff,-.17*Math.sin(pi*flight),takeoff,()=>{
        c.drawImage(heli,612*(spin%3),442*Math.floor(spin/3),612,442,-406,-294,812,588);
      });
      for(let j=0;j<27;j++){
        const x=488+Math.sin(j*12.22)*(300+j%5*37);
        const y=474+(j*149%695)-694*flight*(.55+(j%6)*.085);
        gleam(x,y,(10+j%5*3)*takeoff,.16*j+flight*3,confetti[j%5]);
      }
    }
  }
  return {assets:['rotor.webp'],paint};
})();
