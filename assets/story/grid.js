/* Çınar. The transformer, six destinations, and their shared clock square
   are projected in layers so the whole network folds back with the scroll. */
window.akbalScene = (() => {
  'use strict';
  const tau = Math.PI * 2;
  const {sin, cos, abs, max, min, PI} = Math;
  const roofs = [
    ['#ffb74a','#ed5940','#9d2234'], ['#ffbc61','#ce5347','#812946'],
    ['#8bfbe2','#229696','#0f495b'], ['#ffb06a','#ef6354','#922a46'],
    ['#ffe87d','#f79441','#b3442e'], ['#93eed2','#1e9a98','#13506a']
  ];
  const dark='#132538', ink='#163049', gold='#ffb52f', warm='#ffe39a';
  const sprigs = [[-365,-53,.78],[-355,-40,.6],[-303,-143,.86],[333,-88,.69],[351,-64,.91],[374,-29,.56],[-40,-209,.72],[14,-204,1],[40,-221,.76],[-163,-155,.6],[180,-150,.88],[-367,46,.62],[366,52,.58],[-115,195,.66],[102,192,.66],[134,202,.45],[-154,178,.46]];
  function paint(p,_,{ctx:c,local,shadow,smooth,mix,clamp}) {
    const progress=(a,b)=>smooth(a,b,p);
    const broad=progress(1.03,1.77), upgrade=progress(.55,.91);
    const boost=progress(1.21,1.93), crown=progress(2.48,2.96);
    const center=612-broad*70;
    const rx=355+68*broad, ry=147+104*broad;
    const fract=v=>v-Math.floor(v);
    const withAlpha=(a,f)=>{if(a<=0)return; c.save();c.globalAlpha*=clamp(a);f();c.restore();};
    function gradient(x,y,u,v,...palette) {
      const g=c.createLinearGradient(x,y,u,v);
      palette.forEach((col,i)=>g.addColorStop(i/(palette.length-1),col));
      return g;
    }
    const down=(y,h,...colors)=>gradient(0,y,0,y+h,...colors);
    const across=(x,w,...colors)=>gradient(x,0,x+w,0,...colors);
    function style(f,s='',n=1.7) {
      if(f){c.fillStyle=f;c.fill();}
      if(s){c.strokeStyle=s;c.lineWidth=n;c.stroke();}
    }
    function oval(x,y,w,h,f,s,n) {
      if (w<=.005||h<=.005)return;
      c.beginPath();c.ellipse(x,y,w,h,0,0,tau);style(f,s,n);
    }
    const dot=(x,y,r,f,s,n)=>oval(x,y,r,r,f,s,n);
    function box(x,y,w,h,r,f,s,n) {
      c.beginPath();
      if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
      style(f,s,n);
    }
    function path(a,fill,edge,w) {
      c.beginPath();c.moveTo(a[0],a[1]);
      for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
      if(fill)c.closePath();style(fill,edge,w);
    }
    const stroke=(a,s,w=2)=>path(a,null,s,w);
    function halo(x,y,r,col,strength=1) {
      if(r<=1||strength<=.001)return;
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
      withAlpha(strength,()=>box(x-r,y-r,2*r,2*r,0,g));
    }
    function bulb(x,y,r,palette) {
      const g=c.createRadialGradient(x-r*.32,y-r*.5,0,x,y,r);
      palette.forEach((col,i)=>g.addColorStop(i/(palette.length-1),col));
      dot(x,y,r,g);
    }
    function gleam(x,y,r,rotation,color) {
      local(x,y,r,rotation,1,()=>{
        c.beginPath(); c.moveTo(0,-1);
        c.quadraticCurveTo(.09,-.12,.84,0); c.quadraticCurveTo(.09,.12,0,1);
        c.quadraticCurveTo(-.09,.12,-.84,0); c.quadraticCurveTo(-.09,-.12,0,-1);
        style(color);
      });
    }
    function golden(x,y,w,h,r) {
      box(x,y+2,w,h,r,'#73332a');
      box(x,y,w,h,r,across(x,w,'#ae4a1b','#ffaf21','#fff09a','#ffae25','#9d3d13'),'#6c351c',1.2);
      stroke([x+r,y+.8,x+w-r,y+.8],'#ffe785',1.35);
    }
    function electric(x,y,s,a) {
      local(x,y,s,0,a,()=>{
        halo(0,0,75,'#ffac2b',.58);
        path([-3,-38,24,-38,6,-8,25,-8,-18,40,-5,8,-25,8],down(-36,70,'#ffffd1','#ffd42a','#ffe477'),'#ff9d08',3);
        stroke([-20,3,0,-34,13,-34],'#fffad6',2.8);
      });
    }
    function coin(x,y,s,turn) {
      local(x,y,s,-.2,1,()=>{
        c.scale(.47+.53*abs(cos(turn)),1);
        dot(0,4,30,'#af4912');
        dot(0,0,30,down(-30,60,'#ffffca','#ffca29','#e88510'),'#d26b17',2);
        dot(0,0,24,down(-22,38,'#cd6514','#ffb120','#ffdb44'),'#fff189');
        gleam(0,0,17,.1,'#fff8b1');
        gleam(-20,-21,9,.3,'#fff');
      });
    }
    function tree(x,y,k) {
      local(x,y,k,0,1,()=>{
        shadow(4,0,39,12,.54);
        box(-5,-44,10,48,4,across(-5,10,'#9c6339','#41262d'));
        const leaf=['#bbd84f','#368655','#104b43'];
        bulb(0,-49,28,leaf);
        bulb(0,-77,24,leaf);
        bulb(-11,-61,18,leaf);
        bulb(12,-56,15,leaf);
        stroke([-1,1,-1,-30,-11,-45],'#553331',3);
        stroke([0,-23,11,-34],'#583131',2.5);
      });
    }
    function bush(x,y,r) {
      if(r<.5)return;
      shadow(x,y+3,r*1.7,r*.71,.56);
      for(let j=-1;j<=1;j++)bulb(x+r*j*.79,y-r*(.43-.32*abs(j)),r*(.84-.22*abs(j)),['#cee453','#64af4b','#157459','#15473c']);
      for(let j=0;j<4;j++)dot(x+r*cos(j*1.65),y-r*.44+r*sin(j*4)*.38,r*.15,j%2?'#ffd657':'#ff895a');
    }
    function lantern(x,y,k,lit) {
      local(x,y,k,0,1,()=>{
        shadow(0,0,19,6,.63);
        box(-4,-59,8,61,3,across(-4,8,'#487179','#102e36'));golden(-7,-6,14,7,2);
        box(-9,-75,18,22,4,'#283a42','#133344',3);
        withAlpha(lit,()=>{halo(0,-65,38,'#ffc125',.7);box(-7,-73,14,18,4,down(-73,18,'#fffbd3','#ffad27'));});
        path([-13,-75,0,-88,13,-75],'#234f5a','#112b3b',2);
        dot(0,-88,3,gold);
      });
    }
    function island(){
      shadow(480,center+ry+92,rx*.88,66,.45);
      local(480,center,1,0,1,()=>{
        const drop=74;
        oval(0,drop-3,rx-12,ry,across(-rx,rx*2,'#242134','#60432e','#44334a','#211e39'),dark,4);
        for(let j=0;j<28;j++){
          const q=(j+1)*PI/28,u=j*PI/28,x=rx*cos(q),z=rx*cos(u),y=ry*sin(q),w=ry*sin(u);
          path([x,y-5,z,w-5,z*.967,w+drop-12,x*.968,y+drop-12],
            down(y,52,j%3?'#ab7440':'#bf8443',j%2?'#684539':'#513549','#2e2e47'));
        }
        for(let j=0;j<13;j++){
          const a=(j+1)*PI/14;
          const x=cos(a)*(rx-10),y=sin(a)*ry+53;
          dot(x,y,4.7,'#714429');
          bulb(x,y-1,3.6,['#fffa96','#f4af30','#bc6518']);
          halo(x,y,21,'#ffbf37',.39+.24*sin(j+p*7));
        }
        oval(0,41,rx-5,ry,across(-rx,rx*2,'#347950','#639144','#33583f','#143d40'));
        oval(0,27,rx-2,ry,across(-rx,rx*2,'#5baf4c','#96b94b','#457340','#227055'));
        oval(0,11,rx,ry,'#5b9a43');
        oval(0,0,rx,ry,down(-ry,2*ry,'#297364','#5b9955','#72ac54','#3e9b58'),'#9bc561',4);
        for(let i=0;i<112;i++){
          const t=i*2.3999,r=Math.sqrt(fract(i*.493))*0.95;
          oval(cos(t)*rx*r,sin(t)*ry*r,4+i%15,1.5+i%4,i%3?'#17504035':'#c4ed746e');
        }
        for(let i=0;i<56;i++){
          const a=i*PI/55;const x=cos(a)*(rx-11),y=sin(a)*ry;
          oval(x,y+16,6+i%7,3+i%5,'#305d3a60');
          if(i%3)oval(x*.983,y*.983+4,5+i%7,3,'#acd84f9d');
        }
        withAlpha(1-broad,()=>{
          for(let j=0;j<11;j++) {
            const u=j/10, x=-177+u*278, y=35+u*21+32*sin(u*PI);
            oval(x,y+2,12,6,'#695447'); oval(x,y,12,5,down(y-6,11,'#ffe0aa','#d29856'));
          }
        });
        withAlpha(broad,()=>{
          c.save();
          c.beginPath(); c.ellipse(0,0,rx-12,ry-8,0,0,tau); c.clip();
          for(let k=0;k<3;k++){
            const tone=['#b49d74','#efc788','#d9b47c'][k];
            const width=[38,33,25][k];
            for(let row=0;row<3;row++){
              const yy=136-row*147;
              c.beginPath();c.moveTo(-197,yy);
              c.bezierCurveTo(-87,yy+34,86,yy+30,197,yy);
              style(null,tone,width);
            }
            stroke([0,-156,0,217],tone,width);
          }
          c.restore();
        });
      });
    }
    function windowPane(x,y,w,h,on) {
      box(x-3,y-2,w+6,h+7,4,'#b07349');
      box(x-2,y,w+4,h+4,4,'#ffe3a2');
      box(x,y,w,h,3,down(y,h,'#17465a','#407688'),dark,1.5);
      withAlpha(on,()=>{
        halo(x+w/2,y+h/2,w+h,'#ffbf35',.48);
        box(x,y,w,h,3,down(y,h,'#fffade','#ffe781','#ff9a39'),'#c86724',1.8);
      });
      stroke([x+2,y+h-5,x+w-4,y+4],'#fff7c441',3);
      stroke([x+w/2,y,x+w/2,y+h],'#825239',1.9);
      stroke([x,y+h*.38,x+w,y+h*.38],'#694034',2);
    }
    function dial(x,y,k) {
      local(x,y,k,0,1,()=>{
        dot(0,2,32,'#4a2934');dot(0,0,31,down(-30,60,'#fffabb','#ff9114'),warm,2);
        dot(0,0,25,'#fff1b5','#944712',2.8);
        for(let j=0;j<12;j++)dot(20*cos(j*PI/6),20*sin(j*PI/6),j%3?1.4:2.1,'#6d3924');
        stroke([-9,-6,0,0,10,-13],'#343148',3.7);dot(0,0,3,'#db6125');
      });
    }
    function icon(kind,x,y,s,on) {
      local(x,y,s,0,1,()=>{
        if(kind===1)return;
        if(kind===5)return dial(0,0,.68);
        oval(0,3,36,21,'#6d4035',dark,2);
        oval(0,0,36,21,down(-18,39,'#20817c','#093944'),gold,3);
        if(kind===0){
          local(0,0,1,-.23,1,()=>{
            oval(0,1,25,11,down(-10,21,'#fff096','#feb232','#db6614'),'#864823');
            for(let j=-1;j<=1;j++)oval(j*10,-3,2.5,6,'#fff9ae');
          });
        }
        if(kind===2){
          for(let j=-1;j<2;j++)bulb(j*11,j===0?-4:3,8,j===1?['#ffe990','#7ebb34','#318244']:['#ffefa7','#f34329','#9b2d25']);
          oval(7,-11,6,3,'#99de68');
        }
        if(kind===3){
          oval(0,10,19,3,warm);oval(12,0,7,6,null,'#ffdb76',2);
          box(-13,-7,25,17,6,'#ffeed2');oval(0,-6,12,3,'#a0482b');
          stroke([-4,-10,-2,-13,-3,-16],'#fff8b6');
        }
        if(kind===4){
          local(0,0,1,.85*p,1,()=>{
            for(let i=0;i<8;i++){c.rotate(PI/4);box(-3,-15,6,11,1,gold);}
            dot(0,0,12,warm);dot(0,0,6,'#06445c');
          });
        }
        halo(0,0,52,'#ffe769',on*.19);
      });
    }
    function shop(x,y,k,kind,on,raise=0) {
      const right=x>480?1:-1;
      local(x,y,k,0,1,()=>{
        c.scale(-right,1);
        shadow(13,1,135,28,.64);
        const height=[94+raise*26,156,89,89,106,88][kind],r=-height;
        const palette=roofs[kind], orange=kind===0||kind===3;
        // Two wall planes and hand-laid tiles.
        c.transform(1,.095,0,1,-16,0);
        path([61,2,101,-28,101,r-28,61,r],down(r,113,'#895553','#be785a','#865248'),ink,2);
        for(let j=0;j<2;j++){
          const off=25+j*18;
          const color=on>.4?'#ffca54':'#214252';
          path([67+j*16,-off,78+j*16,-off-8,78+j*16,-off-39,67+j*16,-off-31],color,'#744330',2);
        }
        box(-69,r,134,height+3,3,down(r,height,'#b58158','#ffe7a6','#fac77e','#d58c4f'),ink,2);
        box(-71,-10,139,15,3,down(-10,15,'#a67547','#6e4436'),ink,1.7);
        box(-67,r+5,9,height-14,2,'#b46b44');
        box(52,r+5,10,height-14,2,'#b46b44');
        box(-18,-54,32,47,4,down(-48,45,'#146160','#103547'),ink,2);
        windowPane(-13,-49,21,25,on);
        dot(8,-17,2,gold);
        for(const a of [-53,20])windowPane(a,-49,29,34,on);
        box(-23,-6,43,10,3,'#ffdd98','#995733',1.7);
        if(kind===1){
          for(let j=0;j<2;j++){
            const v=-133+j*43;
            for(let i=0;i<3;i++)windowPane(-54+i*39,v,26,28,on);
            box(-65,v+29,125,7,2,'#ac5938',ink,1.3);
          }
        }
        if(kind===0||kind===4){
          box(55,r-63,22,48,3,across(54,22,'#f9ad6b','#a74b33'),ink,2);
          box(50,r-64,32,11,2,palette[0],ink,2);
          withAlpha(on*.56,()=>{
            for(let j=0;j<4;j++){
              const v=fract(j*.25+p*.92);
              halo(65+21*sin(v*2),r-70-v*58,6+v*29,'#ffedce',1-v);
            }
          });
        }
        path([76,r,112,r-29,64,r-54],palette[2],ink,2);
        path([-81,r,78,r,65,r-55,-36,r-55],down(r-55,55,...palette),ink,2.4);
        for(let j=0;j<4;j++){
          const q=(j+1)/4;
          stroke([-36-q*44,r-55+q*55,64+q*13,r-55+q*55],palette[2],2);
          stroke([-35-q*44,r-54+q*55,64+q*13,r-54+q*55],'#ffda885e',1.3);
        }
        for(let j=0;j<=12;j++){
          const a=j/12;
          stroke([-35+100*a,r-52,-78+154*a,r],palette[2],1.25);
        }
        box(-41,r-59,109,9,4,down(r-59,10,palette[0],palette[2]),ink,1.5);
        box(-83,r-5,164,12,4,down(r-5,11,palette[0],palette[1],palette[2]),ink,2);
        const awning=kind===0?.74+.26*raise:1;
        local(-2,-61,awning,0,1,()=>{
          box(-68,-18,136,23,5,'#81513b',ink,2);
          for(let i=0;i<9;i++){
            const x=i*15-67;
            const col=i%2?['#fffcef','#ffda86','#ffc276']:orange?['#ffa04e','#f44e35','#b51d21']:[palette[0],palette[1],palette[2]];
            box(x,-18,15.4,27,5,down(-17,26,...col));
            box(x,1,15.4,7,4,col[2]);
          }
          stroke([-64,-16,64,-16],'#fff4ac91',2);
        });
        icon(kind,-2,kind===0?-92-raise*13:r+1,kind===0?.76+raise*.32:1,on);
        withAlpha(1-on,()=>box(-68,r+6,132,height-2,3,'#13264b5e'));
        withAlpha(on,()=>{
          halo(-4,-18,86,'#ffc543',.26);
          for(let j=-2;j<=2;j++){dot(25*j,-52,2.35,'#fffddc');halo(25*j,-52,9,'#fff436',.6);}
        });
        bush(-74,-1,12);bush(69,-2,15);
      });
    }
    function transformer(x,y,k) {
      local(x,y,k,0,1,()=>{
        shadow(0,0,88,18,.61);
        box(-17,-280,34,280,6,across(-17,34,'#8e391e','#cf7842','#9b4925','#552831'),dark,3);
        for(let j=0;j<6;j++)stroke([j*5-12,-256,j*5-12,-10],'#5d2c2875',1.1);
        golden(-23,-277,46,12,5);golden(-24,-95,48,16,4);
        golden(-24,-14,48,15,4);
        box(-88,-240,176,23,7,down(-240,23,'#cb8345','#8b462d','#5b2930'),dark,3);
        for(let j=-1;j<2;j++){
          const u=j*68;
          dot(u,-229,5,'#ee9a40',dark,1.4);
          box(u-5,-268,10,30,4,gold,dark,2);
          for(let b=0;b<3;b++)box(u-11,-266+b*9,22,10,5,down(-266+b*9,10,'#ffedd6','#bb8875'),dark,1.4);
        }
        for(let j of [-1,1]){
          const u=j*52;
          c.beginPath();c.moveTo(j*68,-271);c.bezierCurveTo(j*98,-268,j*96,-198,u,-199);
          style(null,'#172235',6.1);
          style(null,'#745944',2);
        }
        withAlpha(boost,()=>{
          for(let j of [-1,1]){
            local(j*(45+41*boost),-145,boost,0,1,()=>{
              box(-14,-37,28,74,6,'#204955',ink,4);
              for(let z=0;z<5;z++)golden(-17,-37+z*15,34,9,2);
              box(-7,-50,14,15,3,gold,ink,1);
              bulb(0,-52,6,['#ffffd7','#ffe547','#ed631a']);
              halo(0,-52,34,'#ffdc46',.81);
            });
          }
        });
        const width=114+21*boost;
        box(-width/2,-210,width,121,22,across(-width/2,width,'#11404b','#34818a','#244751','#11353c'),dark,4);
        box(-width/2,-211,width-4,108,18,down(-210,108,'#3497a1','#14505e','#083845'),'#5dabad',3);
        box(-width/2+9,-204,width-23,94,13,down(-205,92,'#132e40','#245667','#142f45'),'#0c2730',2);
        for(let j of [-1,1])for(let a of [-1,1])bulb(j*(width/2-14)-2,-157+a*40,4,['#ffed8d','#f09e28','#72312a']);
        electric(-1,-157,1+.18*boost,1);
        halo(0,-166,135,'#ffe37a',.22+.2*boost);
        golden(-width/2+6,-101,width-12,9,4);
        golden(-width/2+6,-212,width-12,6,3);
      });
    }
    function monument() {
      local(480,494,1,0,1,()=>{
        shadow(0,7,129,33,.68);
        oval(0,0,81,30,'#89704e',ink,3);
        oval(0,-9,81,30,down(-40,61,'#d49043','#f8da8c'),'#513238',2);
        oval(0,-10,72,25,'#9d835d','#ffeaad',2);
        local(0,-9,1,0,crown,()=>{
          const rise=crown+sin(crown*PI)*.15;
          c.scale(1,rise);
          halo(0,-217,235,'#ffc43c',.53);
          const stone=across(-60,120,'#a35737','#ffd476','#ffe9a2','#ffcc64','#7d4038');
          box(-58,-195,116,200,13,stone,'#5b3036',4);
          box(-40,-184,80,169,5,'#d28741','#803936',4);
          for(let a of [-1,0,1]){
            box(a*24-8,-149,16,122,8,down(-152,130,'#fff8bc','#ffda54','#fb9222'),'#95502a',3);
            stroke([a*24-4,-140,a*24-4,-39],'#fff6c2',2);
          }
          box(-72,-13,144,25,6,stone,ink,3);
          golden(-68,-21,136,12,4);
          golden(-66,-174,132,16,3);
          box(-65,-277,130,105,15,across(-65,130,'#104b53','#10998f','#165760'),dark,4);
          dial(0,-221,1.58);
          box(-78,-285,156,13,5,stone,ink,3);
          path([-76,-288,0,-354,76,-288],down(-356,69,'#f3782b','#e74223','#913c38'),dark,3);
          path([0,-353,0,-287,72,-287],'#8e213978');
          for(let i=-2;i<=2;i++)stroke([0,-354,i*29,-288],'#ffbb57',3.3);
          golden(-77,-292,154,9,4);
          golden(-3,-378,6,32,3);
          dot(0,-374,10,gold,'#ffefb2',3);
          halo(0,-374,53,'#ffde32',.9);
          gleam(0,-375,33,p,'#fffcd0');
          for(let j=0;j<4;j++){
            halo(-32+j*21,-59,57,'#fff246',.35);
          }
        });
      });
    }
    // Zip the power spark along the same quadratic as the hanging cable.
    function cable(x,y,ex,ey,sag,q,bright) {
      const mx=(x+ex)/2,my=(y+ey)/2+sag;
      const point=u=>[mix(x,ex,u),mix(y,ey,u)+2*sag*u*(1-u)];
      function span(end,color,width){
        if(end<=0)return;
        c.beginPath();c.moveTo(x,y);
        c.quadraticCurveTo(mix(x,mx,end),mix(y,my,end),...point(end));style(null,color,width);
      }
      span(1,'#192835',7.3);span(1,'#654650',3);
      span(q,'#ff8a11',5.7);span(q,'#fff487',2.6);
      for(let j=0;j<4;j++){
        const u=fract(.29*j+p*1.22);
        if(u>=q)continue;
        const [a,b]=point(u);
        halo(a,b,18,'#ffb322',.74);dot(a,b,3,'#fffeaa');
      }
      if(q>0&&q<1){
        const [a,b]=point(q);
        halo(a,b,50,'#ffbf2b',.87);gleam(a,b,18,2*p,'#ffffbb');
      }
      halo(ex,ey,28,'#ffb931',bright*.82);
      dot(ex,ey,6,bright>.3?'#fff69b':'#7a5045','#af6136',1.7);
    }
    // Build outwards from the bakery, from rear row to foreground.
    c.save();c.lineJoin='round';c.lineCap='round';
    c.translate(0,6*sin(PI*p*1.2));
    island();
    const bx=mix(333,285,broad),by=mix(625,670,broad),bk=mix(1.8,1.04,broad);
    const gx=mix(628,480,broad),gy=mix(661,758,broad),gk=mix(1.61,.78,broad);
    const bakeryLight=.22+.78*progress(.11,.43);
    const lights=[bakeryLight,progress(1.93,2.08),progress(2.09,2.25),progress(1.75,1.96),progress(2.19,2.39),progress(2.27,2.47)];
    const nodes=[[bx,by,bk],[577,373,.93],[203,521,1.02],[735,671,1.08],[337,367,.92],[759,500,.99]];
    const cableP=[0,1.64,1.83,1.55,1.89,1.96];
    function connect(i) {
      const [x,y,k]=nodes[i],q=i===0?.16+.84*progress(.01,.25):progress(cableP[i],cableP[i]+.37);
      const direction=x>480?1:-1;
      withAlpha(i===0?1:progress(1.52,1.76),()=>{
        cable(gx+68*gk*direction,gy-269*gk,x-direction*59*k,y-k*(i===1?157:i===0?89+upgrade*26:98),i===0?114-56*broad:61,q,lights[i]);
      });
    }
    function plot(i) {
      const [x,y,k]=nodes[i];
      const q=progress(1.35+.022*i,1.65+.022*i);
      shop(x,y,k*(q+sin(q*PI)*.12),i,lights[i]);
    }
    for(let j=0;j<10;j++){
      const [x,y,s]=sprigs[j];
      const offset=x<0?-1:1;
      tree(480+mix(offset*(230+j%3*19),x,broad),center+mix(-66+j%3*18,y,broad),s*(1.4-.4*broad));
    }
    for(const j of [4,1])plot(j);
    withAlpha(broad,()=>{
      for(const j of [4,1,2,5])connect(j);
      monument();
      lantern(365,480,.78,lights[2]);lantern(603,487,.76,lights[5]);
    });
    for(const j of [2,5])plot(j);
    for(let j=10;j<12;j++){const[x,y,k]=sprigs[j];tree(480+x,center+y,k*broad);}
    withAlpha(lights[0],()=>{
      halo(bx,by-87,188,'#ffb132',.29);
      oval(bx,by+9,77*bk,21*bk,'#ffbb3a28');
    });
    shop(bx,by,bk,0,lights[0],upgrade);
    plot(3);
    for(let j=0;j<12;j++){

      const a=j/12*PI;
      bush(480+cos(a)*rx*.93,center+sin(a)*ry*.91,(11+j%4*2.3)*(j===6?1-broad:1));
    }
    for(let j=12;j<sprigs.length;j++){const[x,y,k]=sprigs[j];tree(480+x,center+y,k*broad);}
    lantern(161+27*broad,650+broad*30,1.05-.24*broad,lights[0]);
    lantern(780+15*broad,660,.91,broad*lights[3]);
    transformer(gx,gy,gk);
    connect(0);withAlpha(broad,()=>connect(3));
    for(let j=0;j<4;j++){
      const v=clamp((p-.46-j*.092)/.68),q=min(1,v*5, (1-v)*7);
      if(q>0)coin(bx+(j-1.5)*54-22*sin(v*PI),by-235-v*242-sin(v*PI)*50,q*1.11,j+v*2.4);
    }
    for(let j=0;j<33;j++){
      const q=clamp((p-2.44-j%8*.032)*2.7);
      const a=j*2.4;
      const u=480+sin(a)*(103+q*(j%4*51+108)),v=421-cos(a)*185-150*q;
      gleam(u,v,q*(5+j%5*2.8),p*5+j,j%3?'#ffeb76':'#fff8ba');
      if(q>.01)halo(u,v,26,'#ffe957',.34*q);
    }
    c.restore();
  }
  return {assets:[],paint};
})();
