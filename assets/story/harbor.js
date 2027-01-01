/* Döner Liman. A clockwise quarter-turn lines the blue crate up with
   the only outgoing bridge. The whole crossing is tied to scroll distance. */
window.akbalScene = (() => {
  const { sin, cos, PI } = Math;
  const tau = 2*PI;
  const blue = ['#d2f7ff','#61bcff','#1182e4','#05529f','#003366'];
  const coral = ['#ffe7b8','#ff8569','#f84b30','#ba2216','#7c2114'];
  const violet = ['#f7dcff','#cb9aff','#9248e1','#6130a2','#3d1e74'];
  const gold = ['#ffffdc','#ffdf68','#ffae0a','#cc660b','#8a3605'];
  const steel = ['#edfffe','#8fedef','#2e9caf','#196387','#153656'];
  const enamel = ['#fff6a3','#ffb62d','#ff770b','#ce3004'];
  const white = '#fffef3', navy = '#103d5a';

  function paint(p, images, {ctx:c, local, shadow, gleam, smooth, mix, clamp}) {
    const turn=smooth(.22,.94,p);
    const cross=smooth(1.20,1.93,p);
    const load=smooth(2.04,2.39,p);
    const leave=smooth(2.52,3,p);
    const wave=sin(p*11);
    c.save();
    c.lineCap='round'; c.lineJoin='round';
    function grad(x1,y1,x2,y2,colors) {
      const g=c.createLinearGradient(x1,y1,x2,y2);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
      return g;
    }
    const v=(y,h,colors)=>grad(0,y,0,y+h,colors);
    const h=(x,w,colors)=>grad(x,0,x+w,0,colors);
    function shape(fill,line,width=2) {
      if(fill) {c.fillStyle=fill;c.fill();}
      if(line) {c.strokeStyle=line;c.lineWidth=width;c.stroke();}
    }
    function oval(x,y,rx,ry,fill,stroke,width) {
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
      shape(fill,stroke,width);
    }
    function box(x,y,w,d,r,fill,line,width) {
      c.beginPath();
      if(c.roundRect)c.roundRect(x,y,w,d,r);
      else c.rect(x,y,w,d);
      shape(fill,line,width);
    }
    function path(svg,fill,stroke,width=2) {
      const s=new Path2D(svg);
      if(fill) {c.fillStyle=fill;c.fill(s);}
      if(stroke) {c.lineWidth=width;c.strokeStyle=stroke;c.stroke(s);}
    }
    function halo(x,y,r,color) {
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color);g.addColorStop(1,'rgba(255,207,42,0)');
      oval(x,y,r,r,g);
    }
    function bolt(x,y,r) {
      oval(x,y+1,r+1,r+1,'#06264f99');
      oval(x,y,r,r,v(y-r,r*2,steel),'#cffafc',1);
      oval(x-1,y-2,r*.5,r*.35,white);
    }
    // Glossy, colour-coded freight with the same emblems on the deck and order.
    function crate(x,y,k,pal) {
      local(x,y,k,0,1,()=>{
        const [light,base,mid,dark,edge]=pal;
        box(-59,-49,118,113,13,v(-45,109,[base,mid,dark]),edge,4);
        box(-59,-60,118,108,14,grad(-20,-60,12,45,[light,base,mid,base]),edge,3);
        box(-53,-54,106,96,10,null,light,3);
        box(-42,-45,84,77,8,v(-42,77,[dark,mid,base]),dark,3);
        box(-38,-39,76,70,6,v(-42,72,[mid,base,base]));
        for(let i=-1;i<2;i++)box(-4+i*23,-39,6,69,3,dark+'4d');
        for(const j of [-1,1]){
          for(const t of [-1,1]){
            oval(j*49,t*39-6,3,3,dark);
            oval(j*49-1,t*39-7,2,2,light);
          }
          box(j*38-5,49,10,12,2,dark);
        }
        box(-38,-57,61,5,3,'#ffffffac');
        oval(0,-3,25,24,edge+'cf',light,2.6);
        if(pal===blue) {
          path('M-10 -3 Q1 -21 19 -3 Q1 14 -10 -3 M-9 -3 L-18 -12V6Z',white,white,1.5);
          oval(9,-5,2.3,2.3,edge);
        } else if(pal===violet){
          path('M-7 10 Q-27 -6 -12 -12 Q-6 -20 0 -17 Q8 -20 12 -12 Q27 -6 7 10Z M-7 12H7V15H-7Z',white);
          for(const j of [-1,0,1])path('M'+(j*4)+' 7 L'+(j*9)+' -9',null,dark,2);
        } else {
          path('M0 -9V13M-8 -4H8M-15 3 Q-12 12 0 13 Q12 12 15 3 M-15 3L-10 5M15 3L10 5',null,white,4);
          oval(0,-14,5,5,null,white,3);
        }
      });
    }

    function water(x,y,w,k,front) {
      local(x,y,w,0,1,()=>{
        if (!front) {
          oval(0,0,303,49,'#02548552');
          for(let i=0;i<22;i++){
            const f=(i*.317+p*.85)%1;
            const a=i*8.55;
            const X=cos(a)*(233+f*71),Y=sin(a)*(39+f*42);
            const r=(1-f)*36;
            oval(X,Y,r+4,3+2*(i%3),i%2?'#30d4edaa':'#baffffac');
            oval(X-5,Y-2,r*.7+1,1.6,'#ffffffd9');
          }
          return;
        }
        for(let i=0;i<19;i++){
          const X=-248+i*28,Y=10+7*cos(i*2.3+p*9)-Math.abs(9-i)*1.1;
          oval(X,Y,19+6*sin(i+p*3),9+6*cos(i*3.4+p*10),'#52d8ec');
          oval(X,Y-4,20,6+4*sin(i+p*8),'#cafdf5');
        }
        if(k>0) {
          for(let j=0;j<45;j++){
            const t=(p*3+j*.081)%1;
            const side=j%3===0?1:-1;
            const dx=side*(227+55*t);
            const dy=5-(30+75*(j%6)/6)*sin(t*PI)*k;
            const r=(2+j%8)*k;
            oval(dx,dy,r,r*1.24,j%2?'#cafdf5':white);
          }
        }
      });
    }

    function vessel() {
      const dark='#933209';
      // Vents, smokestack, bridge glass, mast and brass trumpet.
      box(5,-127,49,84,10,h(5,49,['#763107','#ff933c','#ffdb56','#ba3a03']),dark,3);
      box(2,-112,55,20,4,h(2,55,['#aacece','#fff','#e9e39e']),dark,2);
      box(0,-133,60,19,8,v(-133,19,['#5e8390','#092544']),navy,2);
      oval(30,-132,28,6,'#052538','#76a6a9',3);
      box(-120,-151,13,48,6,h(-120,13,gold),dark,2);
      oval(-114,-149,9,9,v(-158,18,gold),dark,2);
      path('M-126 -135 L-155 -144 L-155 -122 L-126 -131 L-87 -131 L-87 -138Z',
        v(-144,19,gold),dark,2);
      oval(-154,-133,5,11,'#a14c0b','#ffce31',3);
      box(25,-72,204,98,10,v(-72,98,['#ffe9a9','#ffaa2b']),dark,3);
      box(144,-70,79,62,7,v(-70,65,coral),dark,2);
      for(let i=0;i<6;i++)box(151+12*i,-65,5,52,2,'#8c2707a2');
      if(load>=1)crate(96,-48,.7,blue);
      path('M-225 -3 L-207 -83 Q-203 -111 -168 -111 L-68 -111 Q-34 -111 -30 -85 L-14 -6Z',
        h(-228,207,['#f7bc6d','#fffce4','#fffcec','#dba451']),dark,4);
      for(let i=0;i<4;i++) {
        const x=-199+i*42;
        box(x,-88,35,57,9,v(-88,57,['#043e65','#0495b0','#73e8e8']),'#063b4e',2);
        path('M'+(x+18)+' -85h11l-25 37v-16Z','#ffffff4d');
      }
      box(-216,-116,196,20,10,v(-116,20,enamel),dark,3);
      box(-201,-113,106,4,2,white);
      box(-240,-39,238,29,12,v(-39,29,enamel),dark,2);
      for(let i=0;i<5;i++)bolt(-210+i*42,-25,4);
      // The bow is a single curved moulding; the tyres hang from its aft rail.
      path('M-266 -3 Q-264 -30 -205 -35 Q-144 -41 -78 -21 Q-11 -4 248 -18 Q272 -17 267 8 L249 74 Q247 94 200 105 Q44 126 -148 120 Q-215 119 -237 85Z',
        grad(-50,-26,-42,124,['#ffcb30','#ff9422','#ff6310','#ae2304']),dark,4);
      path('M-242 71 Q-216 87 -171 87 Q40 99 251 66 L242 90 Q165 122 -147 120 Q-224 119 -242 71Z',
        v(78,51,['#f32a13','#cc170d','#8b150e']));
      path('M-239 73 Q-182 110 249 70',null,'#efe2c6',10);
      path('M-262 -12 Q-207 -48 -102 -23 Q-17 1 260 -9',null,'#994106',14);
      path('M-262 -16 Q-207 -52 -102 -27 Q-17 -3 260 -13',null,'#ffcb43',10);
      path('M-254 -21 Q-200 -50 -109 -28',null,'#fffab0',4);
      path('M-75 -17 Q-1 -4 100 -8',null,'#fff7b47d',3);
      for(let i=0;i<3;i++) {
        const x=-3+42*i,y=36-i*3;
        oval(x,y,14,16,v(y-15,32,gold),dark,2);
        oval(x,y,9,11,v(y-11,22,['#001633','#177b93']));
        oval(x-3,y-5,3,3,'#bffffe');
      }
      for(const x of [122,181,232]) {
        const y=57-(x-120)*.11;
        box(x-3,-10,6,41,2,'#773e1a');
        oval(x,y,21,30,'#17253b',dark,2);
        oval(x+1,y-5,18,27,null,'#586478',4);
        oval(x,y,10,17,'#ca430d','#08111e',5);
        path('M'+(x-12)+' '+(y-18)+'q10 -14 23 -3',null,'#aebdce',3);
      }
      for(const x of [-207,-109]){
        local(x,18,1,0,1,()=>{
          path('M-22 -30 Q-2 -46 17 -34',null,'#5f270d',6);
          const blink=1-.94*Math.pow(Math.max(0,cos((p-.74)*3)),120);
          c.scale(1,blink);
          oval(0,0,23,27,v(-27,50,['#d3a774',white,white]),dark,2);
          oval(4,2,17,22,v(-23,50,['#100815','#2d1013','#7e4014']));
          oval(6,1,13,18,'#151225');
          oval(1,-7,6,7,'#fff');
          oval(11,6,3,3,'#ffe7c3');
        });
      }
      // Light skims the rail as the captain pulls out of the harbour.
      gleam(-192,-112,11+5*sin(14*p),.4,white);
      gleam(108,-12,4+4*cos(14*p),.6,white);
      oval(-233,45,13,6,'#f52f1754');
      oval(-82,46,17,7,'#f52f1754');
      path('M-185 48 Q-156 53 -129 47 C-139 87 -178 86 -185 48Z','#53131a','#8e2805',3);
      path('M-176 66 Q-157 53 -142 69 Q-157 83 -176 66Z','#ff616b');
      path('M-183 49 Q-158 54 -132 49',null,'#ffdda5',3);
    }

    function berth() {
      // Floating wharf with a recessed landing slot and a one-way gangway.
      const band=grad(360,322,594,394,['#16628d','#048fa6','#9eeef0','#127f94']);
      shadow(500,431,183,40,.52);
      box(440,404,120,180,19,'#092f45');
      for(let i=0;i<9;i++)box(451,413+i*16,98,16,4,v(413+i*16,16,['#ffda84','#a14f24']),'#653021');
      box(434,404,15,169,7,h(434,15,steel),'#173451',3);
      box(550,404,15,169,7,h(550,15,steel),'#173451',3);
      box(362,338,276,88,33,band,navy,5);
      box(362,329,276,82,33,v(329,82,['#ebfffe','#50cedb','#119bb0']),navy,4);
      box(410,336,180,68,24,'#06253d','#a0f6fb',3);
      box(416,348,168,51,20,v(348,50,['#1e5a79','#133751']),'#035270');
      for(const x of [386,614])bolt(x,372,10);
      for(const x of [376,624]) {
        box(x-13,328,26,27,5,h(x-13,26,gold),navy,3);
        oval(x,328,17,9,v(319,18,gold),navy,3);
      }
    }
    function turntable() {
      const rot=turn*PI/2;
      const rim=h(-332,664,['#0c486d','#22a3b6','#08607e','#178fa3','#094067']);
      shadow(0,150,398,118,.66);
      oval(0,49,330,184,rim,navy,6);
      oval(0,28,331,184,rim,navy,4);
      oval(0,20,332,184,v(80,140,['#084969','#f4c848','#c4640c']),navy,4);
      for(let i=0;i<14;i++){
        const a=i*PI/13;
        bolt(314*cos(a),35+183*sin(a),7);
      }
      oval(0,0,336,187,v(-180,369,['#e2ffff','#54cfdd','#008699','#64ffff']),navy,6);
      oval(0,0,316,175,'#10506a','#c5fff3',3);
      oval(0,0,298,166,v(-158,342,['#046481','#179bb1','#095774']),'#041d37',5);
      for(let j=0;j<32;j++) {
        const a=j*tau/32+rot,x=306*cos(a),y=170*sin(a);
        oval(x,y,5,3,j%2?'#55bac6':'#ffffffbd');
      }
      for(let j=0;j<4;j++){
        const a=rot+j*PI/2;
        const x=201*cos(a),y=112*sin(a);
        oval(x,y+11,87,50,'#072e47');
        oval(x,y,87,50,v(y-50,100,steel),navy,4);
        oval(x,y,75,41,v(y-41,82,['#071e3a','#123e57','#154b68']),'#043047',3);
        if(j===2) {
          oval(x,y,83,47,null,'#ffd54a',7);
          const a=turn*4*PI+.65;
          gleam(x+83*cos(a),y+47*sin(a),12*(1-cross),a,white);
        }
      }
      c.save(); c.translate(0,-15);
      oval(0,12,90,60,navy);
      oval(0,2,88,60,v(-58,120,gold),'#5a390e',3);
      oval(0,-4,76,52,v(-54,100,['#042b50','#0e6a86']),'#fff39f',3);
      local(0,-4,1,0,1,()=>{
        c.scale(1,.72);c.rotate(rot);
        path('M27 32A42 42 0 1 1 40 -19',null,'#ffd54a',13);
        path('M15 -23 63 -28 46 11Z','#ffd54a');
      });
      c.restore();
      for(let j=0;j<8;j++) {
        const a=rot+j*PI/4+PI/8;
        bolt(274*cos(a),148*sin(a),5);
      }
    }

    const stage=smooth(2.39,2.73,p);
    const bx=mix(425,460,leave)+62*sin(leave*PI);
    const by=mix(199,492,leave)+4*wave+4*turn;
    const size=.86+.50*leave;
    const pitch=-.026-.083*sin(leave*PI)+.018*wave;

    // Sun flecks, the hull's wake and the rotating pontoon's own ripples.
    for(let i=0;i<19;i++) {
      const x=84+(i*211)%775,y=342+(i*57)%466;
      const r=1+6*(.5+.5*sin(9*p+i));
      oval(x,y,r*3,r*.32,'#cafdf5a8');
      if(i%3===0)gleam(x,y,1.3*r,.2,white);
    }
    water(bx,by+112*size,size,leave);
    local(bx,by,size,pitch,1,vessel);
    water(bx,by+114*size,size*.97,leave,true);

    local(0,stage*37,1,0,1-stage,()=>{
      local(0,-33+stage*164,1,0,1,berth);
      local(500,668,1,0,1,()=>{c.scale(1,.91);turntable();});
      const t=turn*PI/2;
      // Draw far slots first as they follow the foreshortened circular path.
      const cargo=[
        [t-PI/2,coral],[t+PI/2,violet],[t+PI,blue]
      ].map(([a,color])=>({x:500+201*cos(a),y:668+102*sin(a),color}))
       .sort((a,b)=>a.y-b.y);
      const pulse=smooth(.65,.95,p)*(1-smooth(1.11,1.7,p));
      if(pulse>0)halo(500,461,128,'rgba(255,225,65,'+pulse*.8+')');
      local(500,432-6*sin(p*10),.86,0,1-cross,()=>{
        path('M-19 28V-5H-38L0 -39 38 -5H19V28Z','#ffdf51',navy,6);
        path('M-9 17V-11H-22L0 -30 22 -11H9V17Z','#fff5b3');
      });
      for(const item of cargo) {
        let {x,y,color}=item;
        if(color===blue && load>=1)continue;
        if(color===blue){
          const u=cross;
          x=mix(x,500,u);
          y=mix(y,347,u);
          const hop=Math.sin(PI*load);
          const lifted=smooth(1.05,1.3,p)*(1-smooth(1.77,1.96,p));
          shadow(x,y,97,39,.64*(1-load));
          x=mix(x,bx+(96*cos(pitch)+48*sin(pitch))*size,load);
          y=mix(y-43,by+(-48*cos(pitch)+96*sin(pitch))*size,load)-10*lifted-64*hop;
          const k=1-u*.105-load*.293;
          if(load<1)halo(x,y,98*(1-load),'#ffd54a77');
          local(x,y,k,pitch*load+hop*.15,1,()=>crate(0,0,1,blue));
        } else {
          shadow(x,y,89,36,.66);
          crate(x,y-34,.88,color);
        }
      }
    });
    // Gold order ring. The checked order pops, then clears as the ship departs.
    const done=smooth(2.30,2.43,p);
    local(766,169,1+.055*sin(p*10)+.08*done,0,1-smooth(2.49,2.65,p),()=>{
      halo(0,0,128,'#fff274c0');
      oval(0,7,88,88,'#9d460f',navy,4);
      oval(0,0,88,88,grad(-51,-77,54,78,gold),'#ed9518',3);
      oval(0,0,77,77,'#0b3448','#fff789',4);
      oval(0,2,69,69,v(-69,141,['#03284c','#097c9a']));
      crate(0,0,.77*(1-done),blue);
      local(0,0,done,0,done,()=>{
        oval(0,0,68,68,v(-68,136,['#9ff956','#22b369']));
        path('M-35 2 -8 28 35 -26',null,'#1a7243',20);
        path('M-35 -2 -8 24 35 -30',null,white,17);
      });
      gleam(52,-65,22,.22+p*.39,white);
      gleam(-65,58,13,.6-p,white);
    });
    // A gull pair rises above the ship during the final push out to sea.
    for(let j=0;j<2;j++){
      const x=124+j*64+26*sin(p*4),y=136-j*42+15*sin(p*5+j)+115*leave;
      local(x,y,(j?.65:1)*(1+.64*leave),0,.95,()=>{
        const lift=15+9*sin(j*4+p*17);
        const d='M-32 -'+lift+' Q-9 -13 0 5 Q9 -15 34 -'+lift;
        path(d,null,'#234c7299',8);
        path(d,null,white,6);
      });
    }
    const burst=smooth(2.32,2.7,p);
    for(let j=0;j<24;j++){
      const a=j*tau/24;
      const r=burst*(153+8*(j%9));
      gleam(537+cos(a)*r,195+sin(a)*r+112*burst,(j%3+1)*6*sin(burst*PI),a+p,j%2?'#fff197':white);
      if(leave>0)gleam(432+326*cos(a)+j*5,474+264*sin(a)+51*cos(7*p+j),
        leave*(j%5+1)*4,a+p,j%3?'#fffed5':'#ffd54a');
    }
    c.restore();
  }
  return {assets:[],paint};
})();
