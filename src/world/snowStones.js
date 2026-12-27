import {workshop,chisels,tooth} from './stonecut.js'
import {texture,PI,TAU} from '../util.js'

const ink='#1d2c3b',shade='#374660',pale='#a7bcd2',frost='#ecfaff',clay='#876b57'
const tiles=['#667f9c','#6a819c','#647b96','#698099','#647894','#6d8199','#677e92','#6c7f98','#748699']
const {sqrt,abs,sin,cos}=Math

function ashlar(z,x,y,d,l,course){
 const {g,w,r,line,dot,rect,strip}=z
 const body=tiles[Math.floor(r()*tiles.length)]
 g.save();g.translate(x,y)
 g.beginPath();g.rect(0,0,d,l);g.clip()
 rect(0,0,d,l,body)
 // Individual stone grain and a shallow bevel catching moonlight.
 let u=r()*2
 strip(0,0,d,l,[[0,ink+'5c'],[.021,pale+'37'],[.13,shade+'10'],[.93,shade+'00'],[.981,pale+'39'],[.993,ink+'43'],[1,ink+'99']])
 strip(0,0,d,l,[[0,ink+'83'],[.032,shade+'0f'],[.96,shade+'05'],[.991,pale+'28'],[1,shade+'6c']],true)
 g.save()
 g.translate(.5*d,.5*l);g.rotate((r()-.5)*.92)
 for(let j=0;j<58;j++){
  let h=(r()-.5)*(l*1.97)
  let c=r()>.57?frost+'10':ink+'14'
  dot((r()-.5)*d*.96,h,.33+d*r()*.36,.41+4.12*r()**2,c,.124*sin(h*.121+u))
 }
 g.restore()
 chisels(z,0,0,d,l,ink,pale)
 // This fracture follows the long bedding plane, occasionally turning
 // across it. Hairlines fade into the next course of grey wash.
 if(r()<.379){
  let a=r()>.5?l:0,b=r()*d,theta=r()*3.27+(a===0?0:PI)
  for(let j=0;j<22;j++){
   const s=.09+r()*.48,len=3+11*r(),X=b+cos(theta)*len,Y=a+sin(theta)*len
   line(b,a,X,Y,ink+'76',s*1.913)
   line(b,a+.89,X,Y+.89,frost+'48',s*1.63)
   if(r()<.12)line(X,Y,X-len*.64,Y-3.49,ink+'52',s)
   theta+=r()*1.25-.611;a=Y;b=X
  }
 }
 for(let side=0;side<2;side++){
  let n=(side?l:d)/2.32
  const ribbon=(a,b,c,e,col,weight)=>side?line(c,a,e,b,col,weight):line(a,c,b,e,col,weight)
  let q=1.27
  for(let i=0;i<n;i++){
   const chip=r()<.073?r()*4.381:0,N=1.033+chip+r()**2*.967
   ribbon(i*2.32,(i+1)*2.32,q,N,ink+'9e',1.931+chip*.286)
   ribbon(i*2.32,(i+1)*2.32,q+1.544,N+1.544,pale+'76',r()*1.083+.442)
   q=N
  }
 }
 g.restore()
}

// Side bindings have stepped fretwork and tiny paired clouds cut into
// oxidised bronze. Limit saturation so golden functional marks stay legible.
function border(z){
 let {g,w,h,sides,dot,r,rect,path,strip}=z
 sides(k=>{
  strip(0,0,294,h,[[0,'#a7b4c1'],[.28,'#7a8e9e97'],[.66,'#253e5f64'],[1,'#15517900']],true)
  for(let [x,d,c] of [[220,96,shade+'72'],[298,18,clay+'3b'],[227,3.17,frost+'86'],[294,3.4,ink+'9f'],[308,2.62,pale+'af'],[323,2.63,ink+'7a'],[327,3.15,pale+'9a']])rect(x,0,d,h,c)
  for(let j=0;j<28;j++){
   let y=h*j/28
   g.save();g.translate(240,y)
   for(let c of [ink+'ad','#c3b494b6']){
    g.save()
    if(c===ink+'ad')g.translate(-1.83,2.21)
    path('M2 0V27H27V11H14V18 M43 0V45H2V66H43V89H2V127 M30 87V102H18V112H43V128',c,3.127)
    g.restore()
   }
   g.restore()
   for(let j=0;j<9;j++)dot(226+81*r(),y+128*r(),.41+6.663*r(),2.36+11.463*r(),r()<.5?pale+'62':shade+'3d',(r()-.5)*.462)
  }
  for(let j=0;j<8;j++){
   g.save();g.translate(361,j*448+228);g.scale(.811,.811)
   for(let c of [ink+'bf','#c9bea4ab']){
    path('M0 4Q18 -19 32 -8C49 -11 62 -24 59 -39C56 -59 34 -49 42 -39Q49 -35 51 -42Q47 -40 46 -42C51 -52 62 -36 47 -29C35 -21 18 -39 29 -56C51 -84 96 -45 78 -17 Q67 0 29 3Q55 8 58 26Q59 43 44 46Q33 46 34 35C43 40 50 30 38 25C26 18 22 26 2 58Q-12 33 18 12Z',c,2.87)
    g.translate(1.42,-2.48)
   }
   g.restore()
  }
 })
}

export function snowStones(){
 const z=workshop(3,2048,3584),{w,h,g,r,dot,rect}=z
 rect(0,0,w,h,shade)
 // A shift of the headers from row to row breaks longitudinal seams.
 let v=0
 for(let j=0;j<32;j++){
  const end=j===31?h:Math.round(112*(j+1)+(r()-.5)*29)
  let x=-218*(j%2?.244:.688)
  while(x<w){
   const d=Math.round(139+132*r())
   ashlar(z,x,v,d,end-v,j)
   x+=d
  }
  v=end
 }
 border(z)
 for(let j=0;j<468;j++){
  let x=r()*w,y=r()*h,l=r(),c=l>.417?frost:ink
  for(let n=0;n<47;n++){
   dot(x+(r()-.5)*61,y+(r()-.5)*36,.9+r()**3*5.1,.6+1.841*r(),c+(r()<.58?'27':'41'),.262*cos(n*.07+j*2.34))
  }
 }
 tooth(z,15.14)
 return texture(g.canvas,true,8)
}

// Packed snow retains a colder, matt edge. A brush stroke of wind-blown
// powder runs diagonally across it. The courtyard pavement gets warm light
// under its eaves. Work in physical lateral metres, even at a widening.
export const oldWall=`
   float wallArm=m<0.?-m:0.;
   if(m<0.)m=.132;
   float laneX=survey.z;
   float yard=(1.-step(.43,abs(wallArm-1.)))*smoothstep(37.,97.,d)*(1.-smoothstep(338.,392.,d));
   float pass=wallArm==0.?smoothstep(2789.,3072.,d)*(1.-smoothstep(4211.,4401.,d)):0.;
   float blue=wallArm==0.?smoothstep(5283.,5647.,d)*(1.-smoothstep(7331.,7688.,d)):0.;
   float bearing=.23*laneX+.094*d;
   float band=cos(bearing+1.183*sin(d*.0736+.421*laneX)+.73*paper);
   float snowInk=sin(laneX*3.39+d*.881+4.*stroke)+.61*cos(d*1.473+laneX*4.2+6.*dry);
   float rake=.037*snowInk+.073*band+.022*sin(3.166*laneX+.042*d)+.193*(paper-.43);
   float easing=.043*sin(.163*d+.118*laneX)+.057*sin(d*.039)+.063*blue-.088*yard;
   float frost=side+rake*.792+easing;
   float powder=smoothstep(.717-.17*m,.902-.144*m,frost);
   float scud=smoothstep(.605,.839,flake*.759+paper*.446);
   vec3 snow=mix(vec3(.351,.487,.681),vec3(.862,.924,1.03),stroke);
   float camber=.041*across*sin(d*.0611)+.029*sin(d*.217);
   float groove=abs(abs(across+camber)-.327);
   float rut=1.-smoothstep(.026,.096,groove);
   float edge=powder*(1.-powder)*3.96;
   float windrow=smoothstep(.761,1.389,band+.514*(dry-.39)+.233*snowInk);
   float sweep=smoothstep(.187,.744,v)*(.137+.26*m+.116*blue);
   float scatter=smoothstep(.387,.873,dry+.267*paper-.231*flake);
   float spray=sweep*windrow*scatter*(1.-rut);
   vec3 wear=vec3(.921,.948,.975)+vec3(.211,.168,.129)*dry;
   diffuseColor.rgb*=wear*(.983+.04*band-.053*rut-.167*edge);
   diffuseColor.rgb=mix(diffuseColor.rgb,snow,spray);
   diffuseColor.rgb=mix(diffuseColor.rgb,snow*(1.+rake*.262),.923*powder);
   diffuseColor.rgb=mix(diffuseColor.rgb,snow,scud*(.046+.139*m));
   // A hand-burnished brass band in the gate yard lies flush with the
   // stone. Stop both strips level with the foot of the arch.
   float inlay=1.-smoothstep(.006,.021+.63*fwidth(across),abs(v-.692));
   vec3 warmth=vec3(.83,.34,.119)*(.31+.46*paper+.327*dry);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.169,.912,.748),.763*yard+.393*pass);
   diffuseColor.rgb+=warmth*yard*(.093+(.356+.105*flake)*inlay)*(1.-powder);
   diffuseColor.rgb+=vec3(.031,.097,.121)*blue*.457*scud;
   if(wallArm==0.&&d>505.&&d<941.&&laneX<-.18){
    float belt=smoothstep(505.,567.,d)*(1.-smoothstep(897.,941.,d));
    float border=abs(laneX+1.73+.09*cos(.169*d)+.114*(stroke-.5));
    float reed=1.-smoothstep(.029,.067+fwidth(border),border);
    float lead=smoothstep(.75,2.86,-laneX)*(1.-smoothstep(7.,8.39,-laneX));
    float scallop=abs(mod(d+.264*laneX+.371*sin(laneX*2.),6.2)-3.1);
    float tint=.277*lead+.589*reed*smoothstep(.29,.657,dry)+.237*lead*(1.-smoothstep(.03,.143,scallop));
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.364,.888,.697),lead*belt*.59);
    diffuseColor.rgb+=vec3(.506,.268,.044)*belt*tint;
   }
   wet+=.146*(1.-powder)*smoothstep(.21,.778,paper)+.036*rut;
   wet*=1.-.41*powder;
`

