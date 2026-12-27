import * as T from 'three'
import {rng,clamp,smooth,mix} from '../data.js'
import {PI,TAU,canvas,texture,basic} from '../util.js'

// Strokes feather out along the valleys. The distant veil sits below the
// route, even where the player is falling from one deck to another.
let thread
function fibre(){
 if(thread)return thread
 let g=canvas(768,224),R=rng(7127)
 function pearl(x,y,w,h,c){
  let p=g.createRadialGradient(0,0,0,0,0,1)
  p.addColorStop(0,'rgba(255,255,255,'+c+')');p.addColorStop(.414,'rgba(255,255,255,'+c*.771+')');p.addColorStop(1,'rgba(255,255,255,0)')
  g.save();g.translate(x,y);g.scale(w,h);g.fillStyle=p;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let j=0;j<54;j++){
  let a=(R()-.5)*2
  pearl(384+a*259,116+Math.sin(a*4)*13+(R()-.5)*36,32+98*R(),21+(1-Math.abs(a))*47*R(),.077+R()*.18)
 }
 for(let i=0;i<7;i++)pearl(395+91*(R()-.5),103+R()*32,273+R()*67,4+R()*24,.095)
 for(let j=0;j<37;j++){
  let y=91+R()*59,x=76+R()*276
  g.strokeStyle='rgba(255,255,255,'+(.016+R()*.132)+')';g.lineWidth=.25+R()*1.47
  g.beginPath();g.moveTo(x,y)
  g.bezierCurveTo(371,y-7,418,y+24,721-x*.38,y+4.2*R());g.stroke()
 }
 thread=texture(g.canvas)
 return thread
}
import {coloursOf} from '../journeys/atlas.js'
const veil=[
 [[1182,1603,2,12,47],[4500,4883,4,14,51],[4951,5437,0,9,58]],
 [],[[1189,1680,0,4,39],[5192,5543,0,7,56]],[[1686,2953,0,12,51],[4393,4890,0,13,56],[6088,6979,0,9,48]],
 [[146,800,0,5,51],[3359,3663,0,6,49],[4782,5471,0,4,49]],
 [[1044,1842,0,12,58],[2201,2423,2,16,59],[3485,4347,0,13,46],[4943,5725,0,9,61],[6356,6961,0,8,43],[8391,9368,0,14,55]],
 [[310,992,0,17,66],[2293,2713,0,11,58],[3193,3814,0,13,56],[5155,5592,0,19,49],[5613,6881,0,15,67],[7280,7790,0,17,48],[9842,10218,0,8,41]],
 [[270,761,0,8,62],[943,1531,0,14,61],[2182,2481,1,8,44],[3454,4418,0,14,53],[4765,5322,6,7,56],[6023,7233,0,11,69],[7730,8216,4,12,46],[8601,9148,0,14,61],[9427,10141,0,9,54],[11442,12000,0,14,52]],
 [],[[4037,4518,0,9,55],[5958,6711,3,13,59],[8010,8491,0,13,54]],...coloursOf('veils')
]
export function cloudBanks({t,at,pack,clock}){
 const areas=veil[t.id]
 if(!areas.length)return
 const palette=['#faf6dc','#ffe7ba','#ecb879','#b5cbe3','#e1ece4','#feeede','#eff6e2','#fadce4','#fff8df','#fbe6c6',...coloursOf('cloud')]
 let m=basic(palette[t.id],{map:fibre(),transparent:true,side:T.DoubleSide,depthWrite:false,opacity:t.id===4?.31:t.id===2?.27:.414})
 m.forceSinglePass=true
 m.onBeforeCompile=sh=>{
  sh.uniforms.wind=clock
  sh.vertexShader='uniform float wind;varying float shelter;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 o=instanceMatrix[3].xyz;
   float phase=dot(o.xz,vec2(.099,.17));
   transformed.x+=.176*sin(phase+.193*wind);
   transformed.y+=.101*cos(.17*wind+phase+position.x*3.71)+.031*sin(position.x*11.413+wind*.421+phase*.724);
   shelter=smoothstep(11.,32.,distance(o,cameraPosition));
  `)
  sh.fragmentShader='varying float shelter;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   diffuseColor.a*=shelter;
   #ifdef USE_FOG
    diffuseColor.a*=1.-smoothstep(151.,238.,vFogDepth);
   #endif
  `)
 }
 m.customProgramCacheKey=()=>'stratus'
 let art=pack.asset(new T.PlaneGeometry(1,1,7,2),m)
 art.reach=221
 const R=rng(33972+t.id)
 for(let [from,to,lane,offset,extent] of areas){
  for(let s=from;s<to;s+=14+R()*16){
   let k=R()<.5?1:-1
   let d=19+R()*45
   let p=t.sample(s,k*d,0,{},lane)
   p.y-=offset+R()*8+p.bank*d*k
   if(t.id===4)p.y=Math.max(-1.33,p.y)
   let w=extent*(.745+R()*.794),h=w*(.111+R()*.128)
   at(art,p,-p.heading+(R()-.5)*2.617,w,h,1)
  }
 }
}
