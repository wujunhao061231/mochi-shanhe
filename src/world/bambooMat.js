// 篾席先编后染。青、朱两股织边之间散写折穗和芒刺，弯心渐次露出旧竹底。
import * as T from 'three'
import {rng,smooth,clamp} from '../data.js'
import {PI,TAU,surface} from '../util.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {leaf,groundInk} from './inkmarks.js'
import {fan} from '../paths/riceFan.js'
const {abs,min,max,pow,cos,sin}=Math
const ochre='#d69432',sheaf='#ffdf81',ivory='#fff3bc',red='#b6371f',deep='#37241e',blue='#183e41',jade='#2b6c63'
function knot(g,x,y,b,c){
 g.save();g.translate(x,y);g.scale(b,b)
 g.fillStyle=c
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
  if(abs(i)+abs(j)!==2)continue
  g.fillRect(i*4-2,j*4-2,4.03,4.03)
 }
 g.fillRect(-2,-2,4,4);g.restore()
}
function spike(g,x,y,sz,theta,seed){
 g.save();g.translate(x,y);g.rotate(theta);g.scale(sz,sz)
 const R=rng(seed)
 const blade=(pts,col,w,shine)=>{
  const draw=(ink,k,o)=>pen(g,pts.map(([x,y,d])=>[x+o,y,d*w*k]),ink,301+seed,8,.91,1.684)
  draw(deep,1.45,1.66);draw(col,1,0);draw(shine||sheaf,.17,-.51)
 }
 blade([[8,31,.27],[0,-9,9],[7,-71,14],[41,-141,10],[103,-185,.21]],jade,1.23)
 blade([[23,-205,.09],[-3,-161,12],[-19,-82,12],[1,26,.16]],blue,1.6,ivory)
 const shaft=[[10,41,.55],[5,-3,6],[-1,-75,5],[-30,-158,4.3],[-94,-230,2.2],[-175,-242,.21]]
 blade(shaft,ochre,1.24)
 for(let j=0;j<7;j++){
  const s=j/7
  const x=-9-44*s-74*s*s,y=-97-271*s+118*s*s
  const len=61+26*R()
  const k=j%2?1:-1
  let trail=[[x,y,2.32],[x-k*25-11,y-18,2],[x-k*38-26,y-9,1],[x-k*38-58,y+33,.19]]
  if(j===0)trail=[[x,y,2.2],[x-46,y-22,2],[x-74,y-12,1],[x-93,y+27,.12]]
  pen(g,trail,sheaf,570+j,4,.92)
  let [a,b]=trail[1]
  for(let i=0;i<5;i++){
   let u=(i+.25)/5
   let cx=a-(j%2?35:48)*u+2*cos(PI*i),cy=b+u*u*len*.785+R()*2.45
   let f=12.44+2*R(),tilt=-.76-u*.92+.463*k*cos(i*PI)
   spot(g,cx,cy,f*1.053,deep,tilt,.523)
   spot(g,cx-1,cy-.81,f,R()>.16?sheaf:ochre,tilt,.446)
   spot(g,cx-1,cy-1.92,f*.68,ivory,tilt,.15)
   if(!(i%2))pen(g,[[cx,cy,1.35],[cx+27*cos(tilt+PI),cy+27*sin(tilt+PI),.07]],ivory,seed+i,3,.79)
  }
 }
 g.restore()
}
export function basket(g,w,h){
 const R=rng(910519),unit=w/131
 const wash=g.createLinearGradient(0,0,w,0)
 for(let [p,c] of [[0,'#5d382a'],[.08,'#ad7742'],[.24,'#c59554'],[.57,'#b68c54'],[.89,'#ce9852'],[1,'#754226']])wash.addColorStop(p,c)
 g.fillStyle=wash;g.fillRect(0,0,w,h)
 for(let j=0;j<h/unit;j++)for(let i=0;i<w/unit;i++){
  const x=i*unit,y=j*unit
  const across=(j+i)%4<2
  g.save();g.translate(x+unit*.5,y+unit*.5);if(!across)g.rotate(PI/2)
  g.globalAlpha=.276+R()*.136;g.fillStyle=across?'#f5d990':'#735539'
  g.fillRect(-unit*.5,-unit*.5,unit,unit)
  g.fillStyle=deep;g.globalAlpha=.461;g.fillRect(-unit*.5,-unit*.5,unit,1.187)
  g.globalAlpha=.303;g.fillStyle=ivory;g.fillRect(-unit*.5,-unit*.5+1.377,unit,.83)
  for(let k=0;k<2;k++){g.globalAlpha=.235*R();g.fillStyle=R()>.474?deep:ivory;g.fillRect(-unit*.5,unit*(R()-.5),unit,.411+R()*1.51)}
  g.restore()
 }
 // 双道绞边。留下被草汁染过的竹席和隐约可见的线头。
 for(let k of [-1,1]){
  g.save();g.translate(k<0?w:0,0);g.scale(k,1)
  for(let [x,l,c] of [[0,56,deep],[2,38,blue],[7,28,red],[38,36,jade],[53,20,blue],[74,7,deep],[1,3,ochre],[35,3,ochre],[74,3,sheaf],[81,3,sheaf]]){
   g.fillStyle=c;g.globalAlpha=.862;g.fillRect(x,0,l,h)
  }
  g.globalAlpha=.85
  for(let j=0;j<64;j++){
   knot(g,21,24*j+12,.923,sheaf)
   knot(g,53,24*j+12,1.295,j%2?ochre:ivory)
  }
  g.globalAlpha=1
  g.translate(172,1542);g.scale(-1,1)
  for(let i=0;i<4;i++)spike(g,0,-92-384*i,.853,(-.19+.097*(i%2)),991+i)
  g.restore()
 }
 for(let j=0;j<1347;j++){
  const x=R()*w,y=h*R()
  g.globalAlpha=.088+.152*R()
  spot(g,x,y,1+R()*9,R()>.52?deep:ivory,-.484,.26)
 }
 g.globalAlpha=1
}
// 入弯只画一道靛边，出弯的双白边留给收漂。发力的那一刻，风顺着席面走。
export function weave(o){
 const map=leaf(basket,768,1536),mat=groundInk(map)
 const {t,scene}=o
 const wind=new T.Vector4(-200,0,0,0),crop=new T.Vector3(0,0,0)
 mat.onBeforeCompile=sh=>{
  sh.uniforms.currents={value:wind};sh.uniforms.flood={value:crop}
  sh.fragmentShader='uniform vec4 currents; uniform vec3 flood;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   float u=p.x, v=p.y, s=v*219.;
   vec4 st=texture2D(map,vec2(u,fract(v*4.)));
   float kink=1.66*sin(u*5.-.8)+.24*sin(49.*u)+.092*sin(u*255.);
   float ea=s+.61*kink;
   float edge=1.-smoothstep(.17,.327,min(u,1.-u));
   float fence=smoothstep(4.,26.,ea)*(1.-smoothstep(177.,213.,ea));
   float shade=1.-smoothstep(.007,.029,abs(u-.085-.52*smoothstep(47.,106.,ea)));
   float inc=ea-48.1-3.11*sin(u*3.14159);
   float d=abs(inc);
   float b=1.-smoothstep(1.475,1.897,d);
   float lead=1.-smoothstep(.104,.357,abs(d-1.269));
   float halo=1.-smoothstep(.42,1.032,abs(d-1.256));
   float exitD=ea-90.4+u*4.;
   float curls=1.-smoothstep(.048,.376,abs(abs(exitD)-1.218));
   vec3 dye=mix(st.rgb,vec3(.013,.071,.072)+.09*st.rgb,b);
   dye*=vec3(.768,.883,.951);
   dye+=vec3(.489,.41,.243)*lead+vec3(.044,.126,.135)*halo;
   dye+=vec3(.694,.642,.441)*curls;
   float flow=ea-currents.x;
   float pass=(1.-smoothstep(0.,16.,abs(flow-4.*cos(u*12.))))*currents.w;
   float whisk=1.-smoothstep(0.,.36,abs((u-.5)*2.-currents.z-(ea-currents.y)*.05));
   float heel=whisk*(1.-smoothstep(.23,22.,abs(ea-currents.y)))*flood.y;
   float light=pass+heel*(.302+.22*flood.z);
   dye+=vec3(.996,.604,.128)*light*(.186+.725*edge+.386*st.r);
   diffuseColor*=vec4(dye,fence*min(.983,.546+.393*edge+.414*b+.18*curls+.12*light+.168*shade));
  `)
 }
 mat.customProgramCacheKey=()=>'mattress9'
 const board=surface(scene,mat,25,298,(u,v)=>{
  const s=6843+219*v,cut=t.sample(s),w=cut.left+cut.rightEdge-1.198
  const p=t.sample(s,-cut.left+.599+u*w,.029)
  return [p.x,p.y,p.z]
 })
 board.renderOrder=-13
 return (s,r,wave,fx)=>{
  board.visible=s>=6312&&s<=7341
  if(!board.visible)return
  const b=r.me.roadArt?.husk
  const speed=wave?r.t-wave.t:99
  wind.set(wave?wave.s-6843+speed*fan.speed:-300,s-6843,r.me.x/13,fx?1-smooth(speed,.954,1.351):0)
  crop.set(0,fx&&b?.active?clamp(b.span/3):0,b?.big?1:0)
 }
}
