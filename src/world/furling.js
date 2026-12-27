import * as T from 'three'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {mix,smooth} from '../data.js'
import {local} from '../portals.js'
import {anchorage,sailing} from '../passage.js'
import {beam,chain,jewel,ovalArc,carved,relief} from './toolkit.js'
import {articulate,buildPart,joints} from './movingPart.js'
import {foamUnderKeel} from './boats.js'

const {sin,cos,sqrt,abs}=Math, sides=[-1,1]
const cedar='#aa5033',ink='#322629',tar='#43323a',mahogany='#6a3022',elm='#834030',vermilion='#c43320'
const gold='#d89c44',brass='#966134',cord='#a5875f',ocher='#ec9041',white='#fff1be',deep='#194b4b',jade='#39837b',paper='#ffcf8f'
const fulcrum=-6.716,pivot=5.446,rod=23.973
const sections=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))
function lighter(b){
 // Fine entry, full afterbody and a high transom. Leave the centre
 // passage between the two half-canopies open for the lowered spar.
 const shape=(u,v,k)=>{
  let end=(1-u)**5,rear=u**6
  let height=2.434+1.934*end+1.393*rear
  let wide=5.085*(1-.884*(1-u)**3-.308*rear)
  return [(u-.5)*(34.86+4.77*v)-1.124*end*v,mix(-2.481,height,v),k*wide*(.374+.61*sin(v*1.856)+.036*v)]
 }
 for(let k of sides){
  const edge=(u,h)=>shape(u,h,k)
  relief(b,edge,36,12,(_,v)=>[tar,tar,tar,ink,tar,elm,mahogany,cedar,mahogany,deep,vermilion,elm][Math.round(v*12)-1],skin.wood,(u,v)=>.676+.432*v+.073*sin(u*56+v*26))
  for(let [h,r,c] of [[.574,.137,ink],[.68,.097,brass],[.852,.091,gold],[1,.156,mahogany]]){
   chain(b,sections(27,u=>edge(u,h)),c,r,5)
  }
  function rail(u,up){
   let p=edge(u,1)
   p[1]+=up
   return p
  }
  for(let j=1;j<24;j++){
   let u=j/24
   beam(b,rail(u,0),rail(u,.776),.059,elm,.067,5)
  }
  for(let h of [.368,.756])chain(b,sections(22,u=>rail(.041+.918*u,h)),h>.6?vermilion:gold,h>.6?.081:.041,5)
  for(let x of [-8.632,9.281,15.019]){
   let z=k*(x<0?3.151:3.487)
   b.pole(x,z,2.273,3.239,.103,elm,.077,7)
   b.pole(x,z,5.109,.154,.132,gold,.099,7)
   b.lantern(x,4.413,z,'#ff6e1b',1.719)
  }
  // Oiled matting, bamboo ribs and bindings.
  let shade=(u,v)=>[.918+10.971*u,2.512+1.728*sin(PI*v),k*(2.109+1.216*cos(PI*v))]
  relief(b,shade,13,12,'#ca914e',skin.sail,(u,v)=>.786+.323*sin(v*PI))
  for(let j=0;j<=8;j++)chain(b,sections(13,v=>shade(j/8,v)),j%2?brass:elm,.069,5)
  for(let v of [.21,.78])chain(b,sections(4,u=>shade(u,v)),mahogany,.063,5)
  for(let j=0;j<3;j++){
   let x=-12.432+j*1.78,z=k*1.353
   b.clad(skin.cloth,x,2.57,z,1.69,1.011,1.593,j%2?cord:paper)
   for(let n of sides)b.prism(x+n*.414,2.541,z,.087,1.148,1.701,mahogany)
   b.prism(x,3.127,z,1.743,.073,1.733,elm)
  }
  let y=3.786
  b.clad(skin.wood,-15.207,3.072,k*1.407,.248,1.41,.256,elm)
  beam(b,[-15.207,y,k*1.637],[-15.207,y,0],.243,brass,.266,9)
  for(let i=0;i<8;i++)beam(b,[-15.207,y,k*(.121+i*.143)],[-15.207,y,k*(.242+i*.143)],.306,cord,.293,9)
  // The mast shoe is pinned into a pair of cheek pieces.
  b.clad(skin.wood,fulcrum,2.369,k*.501,.616,pivot-1.977,.273,mahogany)
  beam(b,[fulcrum-2.27,2.528,k*.626],[fulcrum,pivot-.24,k*.621],.128,cedar,.141,7)
  beam(b,[fulcrum+1.872,2.46,k*.626],[fulcrum,pivot-.22,k*.621],.132,cedar,.147,7)
  beam(b,[fulcrum,pivot,0],[fulcrum,pivot,k*.839],.178,brass,.194,9)
  jewel(b,fulcrum,pivot,k*.846,.181,.184,.072,gold)
 }
 relief(b,(u,v)=>shape(u,.984,2*v-1),34,10,'#9c6041',skin.wood,(u,v)=>.884+.09*sin(127*u+14*v))
 for(let u of [0,1])relief(b,(v,x)=>shape(u,v,x*2-1),12,5,mahogany,skin.wood)
 carved(b,[[-18.9,1.13,0,.421],[-20.633,4.33,0,.298],[-21.272,5.532,0,.193],[-21.078,6.153,0,.067]],vermilion,.238,10,4)
 for(let side of sides){
  b.prism(19.276,2.91,side*2.211,.22,2.514,.234,elm)
  b.lantern(19.3,4.594,side*2.211,vermilion,1.869)
  crew(b,-1.72,2.416,side*2.594,side,side>0?vermilion:jade)
 }
 beam(b,[16.931,4.166,-1.631],[21.508,-.167,-1.631],.146,elm,.169,7)
 b.prism(21.326,-1.28,-1.631,1.074,2.33,.223,mahogany)
 crew(b,16.207,2.971,-1.656,1,deep)
}
function crew(b,x,y,z,k,c){
 for(let j of sides){
  beam(b,[x+.253*j,y,z+.138*j],[x,y+.86,z],.128,tar,.155,7)
  let hand=[x-.47+j*.19,y+1.27-.24*j,z+j*.169]
  beam(b,[x-.171,y+1.371,z+j*.17],hand,.129,c,.087,6)
  jewel(b,...hand,.107,.106,.093,cord,5,4)
 }
 beam(b,[x+.031,y+.672,z],[x-.148,y+1.497,z],.319,c,.266,8,skin.cloth)
 jewel(b,x-.179,y+1.613,z,.172,.241,.192,'#d78753',7,5)
 b.pole(x-.179,z,y+1.733,.248,.441,cord,.037,12)
 b.pole(x-.179,z,y+1.708,.042,.447,brass,.442,12)
 if(x<0){
  beam(b,[x-1.487,y+2.133,z-.076*k],[x+.288,y+.591,z+.157*k],.063,cedar,.066,6)
  beam(b,[x-.469,y+1.32,z],[x-.469,y+1.32,z-k*.663],.088,gold,.083,6)
 }
}
function cylinder(b){
 b.pole(0,0,-.496,rod+.496,.337,mahogany,.134,12,skin.wood)
 for(let i=0;i<10;i++){
  let h=(rod-1.114)*i/9,r=.371-.194*i/9
  for(let j of [0,1])b.pole(0,0,h+j*.148,.089,r,j?gold:tar,r,9)
 }
 b.pole(0,0,rod-.684,.616,.244,vermilion,.164,10)
 jewel(b,0,rod,0,.188,.197,.187,gold)
 beam(b,[0,18.469,-1.316],[0,18.469,1.316],.081,elm,.081,6)
}
function rig(b){
 // A woven sail in eight pockets. The battens telescope with the cloth
 // but the mast keeps its full length. The curve in the leech shows even
 // when the hull lies at right angles to the eye.
 const wing=(u,v)=>{
  let belly=sin(u*PI)*sin(v*PI)
  return [-5.276+15.76*u-1.963*v*(u-.33)-1.418*belly+.337*sin(v*PI*16),18.832*v+u*(1.441+v*.741)+.281*u*u,(u-.329)*(10.782-2.631*v)-1.081-.526*belly]
 }
 let pattern=['#dc662e','#ffb954','#ffe49b','#ffde96','#ffe8ab','#ffda8b','#ffd876','#ffb95b','#e0682b']
 relief(b,wing,25,48,(u,v)=>u<.07||u>.944?vermilion:pattern[Math.floor(v*8.76)],skin.sail,(u,v)=>.842+.116*sin(v*PI*16-.23)+.134*sin(u*PI))
 for(let i=0;i<=8;i++){
  let v=i/8
  chain(b,sections(18,u=>wing(u,v)),i&&i<8?brass:mahogany,i&&i<8?.073:.113,6)
 }
 for(let u of [0,.07,.333,.708,.944,1])chain(b,sections(37,v=>wing(u,v)),u===0||u===1?mahogany:gold,u===0||u===1?.112:.041,5)
 // Paired verdigris hills and three receding egrets. Store directly
 // in cloth coordinates so the design folds with each separate pocket.
 for(let side of sides){
 let point=(u,v,d=.139)=>{let p=wing(u,v);p[0]-=d*side;p[2]+=d*side;return p}
 let shore=(u,i)=>.321+.048*i+.051*sin(1.42*u*TAU+i*.621)+.031*sin(17*u-i*.561)+
    (.173+i*.024)*Math.exp(-(((u-(.308+.157*i))/.131)**2))
 for(let j=2;j>=0;j--){
  relief(b,(u,v)=>point(.091+.831*u,mix(.291,shore(u,j),v),.189-.047*j),49,14,
   [deep,jade,'#79a881'][j],skin.cloth,(u,v)=>.752+.313*v+.093*sin(31*u+3*v))
  chain(b,sections(48,u=>point(.091+.831*u,shore(u,j),.221-.051*j)),j===2?white:gold,.053,5)
 }
 for(let [cx,cy,w] of [[.416,.738,.136],[.61,.81,.077],[.69,.727,.054]]){
  for(let k of sides){
   let outline=(u,v)=>point(cx+k*w*u,cy+w*(.48*sin(u*2.36)+u*u*.143+(v-.5)*.229*sin(u*PI)),.177)
   relief(b,outline,17,4,ink,skin.cloth)
  }
  relief(b,(u,v)=>point(cx+w*.122*v*cos(u*TAU),cy+w*.103*v*sin(u*TAU),.192),11,2,ink,skin.cloth)
 }
 for(let j=0;j<2;j++){
  let wave=u=>point(.079+.836*u,.227+j*.033+.019*sin(TAU*u+.431*j)+.011*cos(TAU*u*2),.183)
  chain(b,sections(26,wave),j===1?deep:white,.091,5)
 }
 }
 for(let u of [0,1])beam(b,wing(u,1),[0,22.54,0],.057,cord,.057,5)
}
function streamer(b){
 const cloth=(u,v)=>[u*7.881+.814*(1-abs(v*2-1))*u*u,.143+.361*sin(u*6.021)-v*(2.171-.937*u),sin(u*8.272)*.672+.081*v]
 relief(b,cloth,22,4,(u,v)=>v===1?ocher:vermilion,skin.cloth,(u,v)=>.953+.129*cos(u*9.341))
 chain(b,sections(22,u=>cloth(u,0)),gold,.047,4)
}

export function carryUnder(o){
 if(o.t.id!==1)return
 const p=o.t.sample(anchorage),yaw=-p.heading
 p.y=-2.042
 const make=(key,make)=>articulate(o,buildPart(o,'furl_'+key,make,o.wood,241),p,yaw)
 const hull=make('plank',lighter),tower=make('pole',cylinder),cloth=make('silk',rig),flag=make('tail',streamer)
 const foam=articulate(o,foamUnderKeel(o.pack,o.clock,true),p,yaw)
 const rigFrame=new T.Object3D(),pivotAt=joints(0,0,0),boom=joints(0,.821,0),peak=new T.Vector3(0,rod,0),q=new T.Vector3()
 const ropes=sides.map(k=>make('tackle',b=>{
  beam(b,[0,0,0],[1,0,0],.048,brass,.046,6)
 }))
 const animate=(t,{x,roll,tilt})=>{
  const y=.091*sin(t*1.718),angle=-1.493*tilt
  let canoe=local(p,x,y,0),pin=local(p,x+fulcrum,y+pivot,0)
  hull(canoe,yaw)
  foam(local(p,x,.087,0),yaw,[18.727,1,4.931])
  rigFrame.position.copy(pin)
  rigFrame.rotation.set(0,yaw,angle,'YXZ')
  rigFrame.updateMatrix()
  let m=rigFrame.matrix
  tower(pivotAt,0,1,0,0,m)
  cloth(boom,0,[1-.917*roll,1-.893*roll,1-.581*roll],0,0,m)
  for(let [i,k] of sides.entries()){
   let dx=fulcrum+15.207-18.469*sin(angle),dy=pivot-3.786+18.469*cos(angle)
   let anchor=local(p,x-15.207,y+3.786,k*1.266)
   ropes[i](anchor,yaw,[Math.hypot(dx,dy),1,1],Math.atan2(dy,dx))
  }
  q.copy(peak).applyMatrix4(m)
  flag(q,yaw+.21*sin(t*4.8),1,.027*sin(t*5.851))
 }
 animate(0,{x:37.6,roll:0,tilt:0})
 return (r,camera)=>{
  if(!r||Math.hypot(camera.x-p.x,camera.z-p.z)>432)return
  animate(r.t,sailing(r))
 }
}
