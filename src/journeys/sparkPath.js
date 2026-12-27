import * as T from 'three'
import {PI,TAU} from '../util.js'
import {clamp,rng,mod,mix,smooth} from '../data.js'
import {leaf,wake,ruyi} from '../world/inkmarks.js'
import {pen,arcPen,spot} from '../wash/nib.js'
import {floorInk,carpet} from './underglaze.js'
import {flares,stoke} from './firing.js'
const {min,max,abs,sin,cos}=Math
const black='#431b20',burnt='#9b2d19',red='#e44814',warm='#fc9921',gold='#ffd372',paper='#fffccb',blue='#164552',ice='#b2eee7'
function fire(g,x,y,s,tilt=0,cream=paper){
 g.save();g.translate(x,y);g.rotate(tilt);g.scale(s,s)
 pen(g,[[-15,63,3],[-46,39,41],[-38,3,33],[-44,-28,1]],red,161,11)
 pen(g,[[8,68,2],[43,42,29],[41,3,39],[17,-22,19],[22,-59,.5]],warm,143,11,.993)
 pen(g,[[-9,57,17],[-7,36,45],[6,-8,43],[-13,-53,26],[-2,-98,.1]],warm,140,19)
 pen(g,[[-2,51,12],[-3,22,27],[11,-13,1]],cream,71,7)
 pen(g,[[6,52,2],[28,25,11],[28,11,1]],gold,72,4)
 pen(g,[[-11,53,4],[-31,28,17],[-18,-19,1]],cream,54,7)
 pen(g,[[-30,-35,1],[-42,-58,7],[-29,-72,1]],gold,42,4)
 g.restore()
}
function bundle(g){
 for(let k of [-1,1]){
  g.save();g.rotate(.33*k)
  for(let i=-1;i<=1;i++){
   const y=55+i*21,w=99-abs(i)*13
   pen(g,[[-w-6,y,13],[-15,y+4,19],[w+4,y,17]],black,91+i)
   pen(g,[[-w,y-3,11],[14,y+1,17],[w,y-4,13]],i===1?warm:gold,251+i,4)
   pen(g,[[-w,y-5,1],[24,y-3,3],[w,y-6,1]],paper,27+i,6)
   spot(g,w,y-3,9,paper,0,.76)
  }
  g.restore()
 }
 fire(g,0,-27,1.33,-.049)
}
function handFan(g){
 const x=0,y=61
 for(let j=-6;j<=5;j++){
  const a=.169*j,b=a+.169,h=169+4*cos(j*1.51)
  let mat=j%2?blue:'#317673'
  g.beginPath();g.moveTo(x,y)
  g.lineTo(sin(a)*h,y-h*cos(a))
  g.lineTo(sin(b)*h,y-h*cos(b))
  g.fillStyle=mat;g.fill()
  arcPen(g,x,y,h,-PI/2+a-.072,-PI/2+b+.072,j%2?gold:paper,7)
  pen(g,[[0,y,6],[sin(a)*113,y-113*cos(a),2],[h*sin(a),y-h*cos(a),1]],gold,316+j,4)
 }
 for(let j=0;j<3;j++){
  const i=96+j*14,c=j===1?gold:ice
  arcPen(g,x,y,i,-PI/2-.941,-PI/2+.96,c,j===1?9:4)
 }
 for(let i of [-1,1])pen(g,[[0,127,.74],[0,67,13],[i*63,22,7],[i*146,-34,.1]],paper,37+i,7)
 spot(g,0,61,13,black,0,1);spot(g,0,61,8,gold,0,1)
}
function roundel(wood){
 return leaf((g,w,h)=>{
  g.translate(w*.5,h*.5)
  const c=wood?burnt:blue
  const sheen=g.createRadialGradient(0,0,12,0,0,248)
  sheen.addColorStop(0,'#351920f9');sheen.addColorStop(.57,c+'f7');sheen.addColorStop(.936,c+'41');sheen.addColorStop(1,c+'00')
  g.fillStyle=sheen;g.fillRect(-254,-254,508,508)
  for(let i=0;i<3;i++){
   const a=TAU*i/3-.756
   arcPen(g,0,0,181,a-1.09,a+1.141,black,29)
   arcPen(g,0,0,181,a-1.082,a+1.133,gold,15)
   arcPen(g,0,0,195,a-.962,a+.941,wood?warm:ice,6)
   arcPen(g,0,0,208,a-.551,a+.682,paper,2)
  }
  for(let i=0;i<12;i++){
   const a=i*PI/6
   g.save();g.rotate(a)
   pen(g,[[0,188,2],[0,209,11],[0,231,0]],i%3?gold:paper,17,5)
   g.restore()
  }
  if(wood)bundle(g);else handFan(g)
 },512)
}
// 退晕火舌朝行车方向收尖，底下留出青砖釉面。两根金线的间距就是有效触发宽度。
function tongue(wood){
 return leaf((g,w,h)=>{
  let R=rng(7511),c=wood?burnt:blue,line=wood?warm:ice
  g.translate(192,0)
  const ink=g.createLinearGradient(0,h,0,0)
  for(let [y,val] of [[0,'00'],[.29,'83'],[.77,'b8'],[.92,'fa'],[1,'00']])ink.addColorStop(y,c+val)
  pen(g,[[0,0,.1],[-11,117,378],[9,477,314],[0,861,139],[6,h,.11]],ink,975,39,1,3)
  for(let i=0;i<361;i++){
   let x=(R()-.5)*243,y=R()*h
   const a=R()**2*4+.13,d=R()**2*218+11
   g.globalAlpha=R()*.316
   g.fillStyle=i%3?line:c
   g.fillRect(x,y,a,d)
  }
  g.globalAlpha=1
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   let v=[[121,21,1],[139,171,15],[136,325,11],[137,538,18],[135,789,5],[102,971,1]]
   pen(g,v,black,859,17,.77)
   pen(g,v.map(([x,y,s])=>[x-1,y,s*.515]),gold,915,11,1)
   pen(g,[[123,31,1],[149,147,4],[172,207,.1]],line,842,6)
   pen(g,[[171,245,.5],[146,329,7],[140,392,.1]],line,845,7)
   pen(g,[[115,598,.3],[124,368,3],[108,198,.9]],paper,465,7)
   for(let j=0;j<3;j++){
    const y=294+221*j
    pen(g,[[0,y-103,3],[42,y-43,31-j*7],[82,y-18,17],[108,y-52,0]],black,21+j,9)
    pen(g,[[0,y-108,3],[42,y-51,24-j*6],[82,y-25,14],[111,y-63,0]],j?line:gold,21+j,9)
    pen(g,[[0,y-107,2],[41,y-51,7],[84,y-28,1]],paper,81+j,6)
    if(!j)ruyi(g,68,y+29,.68,gold,-.316)
   }
   g.restore()
  }
 },384,1024)
}
const shade=`
 uniform sampler2D paper;
 uniform float beat;
 uniform vec4 hit;
 uniform vec2 kind;
 void main(){
  vec4 ink=texture2D(paper,p);
  float dx=2.*abs(p.x-.5);
  float wave=.5+.5*cos(23.51*p.y-beat*6.26+4.*dx);
  float bank=(1.-smoothstep(.016,.037,abs(dx-.714)))*wave;
  float call=exp(-.01*hit.x*hit.x);
  float hot=hit.w;
  vec3 orange=vec3(1.186,.614,.127);
  vec3 edge=mix(mix(vec3(.211,.926,.837),orange,hot),orange,kind.y);
  vec3 c=ink.rgb*(1.05+kind.x*.171+.348*wave);
  c+=edge*(.151+.207*hot+bank*.333+.25*kind.x)*(.53+.423*wave);
  c+=vec3(1.461,.827,.271)*call*(.158+hit.y*.657+kind.x*.33*hit.y);
  float strength=ink.a*(1.-smoothstep(104.,187.,depth))*(.71+.257*kind.x);
  gl_FragColor=vec4(c,strength);
  #include <colorspace_fragment>
 }
`
export function pineTrace(o,town){
 const mats=[tongue(true),tongue(false),roundel(true),roundel(false)]
 const pieces=[]
 for(let [i,p] of flares.entries()){
  const hit={value:new T.Vector4(0,0,0,0)}
  const list=[]
  for(const j of [0,1]){
   const mat=floorInk({hit,beat:o.clock,kind:{value:new T.Vector2(j,i?0:1)},paper:{value:mats[(i?1:0)+2*j]}},shade)
   // Three's group disposer walks map properties in addition to uniforms.
   mat.map=mat.uniforms.paper.value
   let q=carpet(o.scene,o.t,mat,j?p.s-9:p.s-81,j?p.s+9:p.s-3,p.w*2.804,()=>p.x,j?.057:.035)
   q.renderOrder=j-4
   list.push(q)
  }
  pieces.push((r,s,k)=>{
   let x=s-p.s
   list[0].visible=x> -251&&x<41
   list[1].visible=x> -179&&x<44
   const took=k&&(k.stoked&1<<i)
   hit.value.set(x,took?1-smooth(r.t-k.lit,.211,.7):0,0,k?.bundle?1:0)
  })
 }
 const bird=wake(o,'#ffab37',84),dust=wake(o,'#fff6ab',37)
 return (r,s,k)=>{
  for(let draw of pieces)draw(r,s,k)
  const a=k?r.t-max(k.wake,k.lit):10
  const peak=k&&k.wake>=k.lit
  const size=peak?1.336:.688+(k?.bundle||0)*.076
  bird(r,a,size)
  dust(r,a-.075,size*.772)
 }
}
