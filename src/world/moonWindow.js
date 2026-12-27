import {rng} from '../data.js'
import {TAU,canvas,texture} from '../util.js'

// A circular painting for the full moon over the switchback. Keep the
// negative spaces clear enough to read from the foot of the incline.
export function moonWindow(){
 const g=canvas(1024),R=rng(14598),ink='#764647',wine='#915755',ochre='#c97950',gold='#fff1b8'
 function shape(c,d){
  g.fillStyle=c;g.fill(new Path2D(d))
 }
 function oval(x,y,w,h,angle,c){
  g.beginPath();g.ellipse(x,y,w,h,angle,0,TAU);g.fillStyle=c;g.fill()
 }
 function mark(x,y,u,v,w,c){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 function block(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 let wash=g.createLinearGradient(0,0,120,999)
 wash.addColorStop(0,'#ffe29d');wash.addColorStop(.51,'#fff2c9');wash.addColorStop(1,'#f3b673')
 block(0,0,1024,1024,wash)
 // The coarser touches are flattened in the direction of the paper grain.
 for(let i=0;i<1260;i++){
  let x=R()*1024,y=R()*1024,w=3+R()*97
  oval(x,y,w,w*(.031+R()*.79),-.5*R(),R()<.58?'#ffffff0c':'#c86e2a07')
 }
 function cloud(x,y,z,f,c){
  g.save();g.translate(x,y);g.scale(z*f,z)
  shape(c,'M-400 52Q-279 14 -208 17C-236 -24 -172 -83 -106 -48C-113 -157 79 -173 83 -76C99 -101 179 -90 169 -46C170 -12 129 -25 127 -40C173 -36 151 -78 123 -65Q90 -57 85 -25C147 2 157 29 461 6C218 67 37 19 -98 32Q-164 24 -400 52')
  shape(c,'M-345 78Q-88 28 334 57Q213 66 42 71Q-142 58 -345 78')
  g.restore()
 }
 cloud(190,293,.712,-1,'#d7935032');cloud(744,364,.829,1,'#d6924a34')
 function hall(x,y,scale,c,levels){
  g.save();g.translate(x,y);g.scale(scale,scale)
  block(-137,-25,274,30,c);block(-164,-11,328,18,c)
  for(let i=0;i<levels;i++){
   let roof=i===levels-1
   for(let j=-2;j<=2;j++)block(j*48-6,-96,12,82,c)
   for(let j=-2;j<=1;j++){
    block(j*48+2,-43,46,17,c)
    for(let k=0;k<3;k++)block(j*48+9+k*14,-42,4,21,gold)
   }
   block(-117,-100,234,29,c);block(-142,-111,284,16,c)
   for(let k=-7;k<=7;k++)block(18*k-5,-107,11,22,ochre)
   shape(c,'M-193 -154Q-122 -113 -43 -175L43 -175Q122 -113 193 -154L183 -128Q157 -101 84 -98L-84 -98Q-157 -101 -183 -128Z')
   if(roof){
    shape(c,'M-151 -144Q-39 -152 0 -241Q39 -152 151 -144L0 -120Z')
    oval(0,-231,10,14,0,c);block(-3,-283,6,64,c)
    oval(0,-257,6,8,0,c)
   }
   for(let side of [-1,1]){
    let xx=side*158
    mark(xx,-124,xx,-82,4,c);oval(xx,-72,9,14,0,ochre);mark(xx,-58,xx,-39,4,c)
    mark(side*177,-130,side*202,-166,6,c)
    mark(side*87,-151,side*185,-121,5,gold)
   }
   g.translate(0,-139);g.scale(.797,.797)
  }
  g.restore()
 }
 hall(782,542,.532,'#c7864b87',3);hall(368,620,.616,'#c38446a9',2)
 shape('#c7805157','M0 654Q163 620 398 570L585 568L924 487L1024 517L1024 779L0 782Z')
 cloud(546,553,.817,-1,'#fff3c3c5')
 hall(617,583,1.017,wine,2)
 shape(wine,'M173 757L292 690L370 686L453 615L510 583L727 583L821 648L946 650L1090 701L1116 929L344 910Z')
 for(let k=0;k<69;k++){
  let x=364+R()*633,y=587+.284*Math.abs(x-607)+R()*74
  oval(x,y,37+R()*119,4+R()*11,-.741+.647*R(),'#de855048')
 }
 // The bridge crosses the pale channel below the eaves.
 shape('#ffd595','M0 835Q452 734 713 741Q939 687 1097 749L1110 1101L-19 1083Z')
 shape(ink,'M448 769L511 757Q675 624 840 719L938 738L948 808L812 816C748 671 598 694 559 815L467 843Z')
 for(let i=0;i<17;i++){
  let x=512+i*21,y=698+.00147*(x-696)**2+(699-x)*.061
  mark(x,y-32,x,y+37,7,ink)
  if(i>0)mark(x-22,697+.00147*(x-717)**2+(721-x)*.061-21,x+1,y-21,6,ink)
 }
 cloud(810,842,.822,-1,'#ffd082');cloud(529,858,1.21,1,'#e19655c7')
 // A long spray of osmanthus to frame the moon's left edge.
 shape(ink,'M-11 1001L-23 812Q213 755 189 603Q214 564 113 480L38 358L99 407L174 486L148 419L219 501L225 546L291 476L252 555L231 604Q218 719 281 786L418 846L530 1041Z')
 shape(ink,'M105 464L122 391L103 330L157 244L135 316L143 371L168 410L232 345L198 398L158 428L169 489Z')
 shape(ink,'M209 554L263 468L278 387L362 304L450 261L355 335L315 415L310 458L381 414L322 480L286 490L213 587Z')
 for(let [cx,cy,z] of [[88,339,131],[156,272,91],[231,344,71],[277,437,102],[332,340,123],[426,264,69],[343,445,72],[85,544,122],[125,711,94]]){
  for(let j=0;j<18;j++){
   let angle=R()*TAU,xx=cx+z*Math.cos(angle)*R(),yy=cy+.57*z*Math.sin(angle)*R()
   mark(cx,cy,xx,yy,2+R()*4,ink)
   for(let i=0;i<5;i++){
    let a=angle+R()*2-1
    oval(xx+17*Math.cos(a),yy+17*Math.sin(a),6+23*R(),3+9*R(),a,R()<.42?wine:ink)
   }
   if(R()<.49)for(let i=0;i<4;i++)oval(xx+5*Math.cos(i*1.571),yy+5*Math.sin(i*1.571),4,4,0,'#efae58')
  }
 }
 cloud(119,792,.827,-1,'#7b4942af')
 for(let j=0;j<51;j++){
  let y=752+R()*279,x=92+R()*841
  oval(x,y,12+R()*88,1+R()*6,.007,R()<.41?'#f8cc75':'#ffdf9b')
 }
 for(let j=0;j<7404;j++){
  let x=R()*1024,y=R()*1024
  block(x,y,1+R()*22,1+R()*2,R()<.59?'#fffede1f':'#99311414')
 }
 return texture(g.canvas,false,1)
}
