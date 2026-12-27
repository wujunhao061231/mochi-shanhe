import * as T from 'three'
import {PI,TAU} from '../util.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {edge} from '../forks.js'
import {beam,chain,carved,jewel,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {face} from './mortise.js'
import {overChasm} from './skyTrestle.js'

const {sin,cos,abs,max,min}=Math
const both=[-1,1],patina='#285248',lake='#497468',dark='#252523'
const gold='#ebb349',shine='#ffe09a',red='#bf3d1d',burn='#a65923',ore='#774425'
const wax='#ffcc60',cream='#fff0ac',death='#6f2e17',ash='#67645a',moss='#575c49'
const amber='#d67e24',deep='#133631',earth='#90754a',iron='#3a3c2e'
const xyz=p=>[p.x,p.y,p.z]

// The four profiles are worked in the negative spaces between twelve
// curling rays. Each bird is cut from several tapering bands, with a lip
// catching the light on the leading edge of the foil.
function giltWheel(b){
 const g=(a,r,z)=>[r*cos(a),r*sin(a),z]
 const band=(a,d,p,w,n,z,c,edge=false)=>{
  const point=(v,u)=>g(a+d*v,p(v)+w(v)*u,z+.09*sin((u+.129)*2.69))
  relief(b,point,n,2,c,0,(v,u)=>.889+.14*u+.186*cos((a+d*v)*4.71+.31))
  for(let k of [0,1]){
   const rim=(v,u)=>{
    let q=point(v,k)
    q[2]-=.357*u
    return q
   }
   relief(b,rim,n,1,k?burn:ore)
   if(k&&edge)chain(b,Array.from({length:n+1},(_,i)=>rim(i/n,0)),shine,.053,4)
  }
  relief(b,(v,u)=>{let q=point(v,u);q[2]-=.337;return q},n,1,c,0,()=>.817)
 }
 band(0,TAU,()=>10.106,()=>.563,68,0,gold,true)
 band(0,TAU,()=>5.56,()=>.691,54,.03,gold,true)
 for(let j=0;j<12;j++){
  let a=TAU*j/12
  band(a,-.737,u=>5.851-2.734*u-.837*u*u,u=>.352+.798*sin(PI*u)*(1-u)-.343*u,14,.079,gold,true)
  band(a-.047,-.49,u=>6.016-2.101*u,u=>.162*(1-u),7,.166,cream)
 }
 for(let j=0;j<4;j++){
  let a=j*PI*.5
  band(a+.078,1.394,u=>7.42+.128*sin(u*PI*3.892)+.414*u,
   u=>1.282*Math.pow(sin(PI*u),.7)+.06+.617*Math.exp(-((u-.379)**2)*63),28,.127,gold,true)
  band(a+.527,.718,u=>7.777+.934*u-2.133*sin(PI*u)*u,u=>.937*(1-u)+.091,13,.169,gold)
  band(a+.443,.981,u=>8.538-.372*u+.672*sin(PI*u),u=>.751*(1-u)+.04,16,.182,shine)
  band(a+.486,.688,u=>8.979+2.11*u-.917*u*u,u=>.31+.589*sin(u*PI),17,.072,gold,true)
  band(a+.319,-.414,u=>7.513+.549*u,u=>.438+.371*sin(u*PI),12,.16,gold)
  const q=g(a-.088,8.29,.151)
  jewel(b,...q,.615,.629,.232,gold,10,5)
  band(a-.098,-.248,u=>8.067-.62*u,u=>.566*(1-u)+.015,7,.186,gold,true)
  band(a-.056,.376,u=>8.62+.289*sin(PI*u)+.446*u,u=>.26*(1-u)+.063,9,.161,gold)
  jewel(b,q[0],q[1],.366,.187,.185,.122,deep,8,3)
  jewel(b,q[0]-.076,q[1]+.017,.463,.077,.078,.064,shine,6,3)
  for(let h=0;h<2;h++)band(a+.88+h*.297,.271,u=>8.137-1.913*u,u=>.21-.023*u,6,.084,amber)
 }
}
function solarSeat(b){
 // A pair of stepped bronze brackets carry the outside bearing. The centre
 // remains open to the sky, framed by a dark copper rim.
 for(let [h,r,w,c] of [[-7.29,11.82,6.981,ash],[-.427,11.176,1.362,moss],[.921,10.587,.713,earth],[1.614,9.397,.517,patina],[2.118,8.791,.837,deep]]){
  b.pole(0,0,h,w,r,c,r*.952,12,h<0?skin.brick:skin.wall)
 }
 for(let [r,z,w,c] of [[11.159,-.761,.573,deep],[11.739,-.817,.446,patina],[12.173,-.744,.149,earth],[10.886,-.271,.222,burn]]){
  ovalArc(b,0,15.26,z,r,r,c,w,0,TAU,64)
 }
 for(let k of both){
  b.pole(6.139*k,0,1.74,3.965,1.432,patina,.819,8)
  carved(b,[[5.6*k,2.232,0,1.136],[8.128*k,4.621,0,1.153],[10.134*k,5.212,0,.813],[12.161*k,7.224,0,.623],[11.929*k,8.23,0,.451],[11.111*k,7.656,0,.129]],patina,.517,9,3)
  carved(b,[[5.719*k,2.817,.886,.347],[8.331*k,4.617,.993,.242],[11.933*k,6.192,1.061,.157],[12.81*k,8.495,1.06,.171],[12.116*k,9.117,.978,.036]],gold,.21,7,3)
  for(let j=0;j<3;j++){
   let x=k*(2.618+j*2.029)
   beam(b,[x,2.61,-.1],[x,6.003,-.39],.537,deep,.47,8,skin.lintel)
   beam(b,[x,2.714,.416],[x,4.117,.282],.159,amber,.131)
  }
  for(let j=0;j<7;j++){
   let a=k*(.107+j*.46)
   jewel(b,11.667*sin(a),15.26+11.667*cos(a),-.382,.228,.227,.166,gold,7,4)
  }
 }
 for(let j=0;j<5;j++)jewel(b,(j-2)*1.737,1.962,8.764-abs(j-2)*.41,.416,.451,.337,gold,7,3)
}

function birdBody(b){
 carved(b,[[0,.043,-2.195,.008],[0,.118,-1.497,.118],[0,.157,-1.172,.202],[0,.037,-.772,.142],[0,-.023,-.121,.393],[0,.094,.359,.358],[0,.196,1.045,.091]],amber,.18,7,3)
 jewel(b,0,.212,-1.147,.187,.19,.211,amber,8,4)
 for(let k of both){
  jewel(b,k*.137,.188,-1.227,.052,.045,.048,dark,6,3)
  carved(b,[[k*.061,.313,-1.173,.06],[k*.218,.372,-.594,.074],[k*.272,.459,-.247,.003]],red,.07,4,3)
  for(let j=0;j<2;j++){
   let p=(v,u)=>{
    let z=.24+v*(j?4.372:6.317)
    let arc=j?.162+.657*v:.794*sin(PI*v)
    return [k*(arc+.329*u*(1-v)),.119+.343*sin(z*1.212+j*.822),z]
   }
   relief(b,p,14,2,j?cream:red)
   chain(b,Array.from({length:15},(_,i)=>[...p(i/14,0),.049*(1-i/15)]),j?burn:ore,.034,4)
  }
 }
}
function wing(b){
 // Axial feather shafts continue into separate vanes.
 for(let j=0;j<8;j++){
  const q=(v,u)=>{
   let x=.128+v*(2.641-j*.201)+.193*sin(PI*v)
   let z=-.722+.184*j+.14*x+.197*x*x-.437*sin(PI*v)
   z+=.43*u*powEdge(v)+.22*v*j
   return [x,.075+.273*sin(PI*v)-.179*v+.213*v*v-.112*u,z]
  }
  relief(b,q,8,2,j===0?death:j%2?shine:j<4?amber:red,0,(v,u)=>.976+.186*v-.193*u)
  if(j%2===0)chain(b,Array.from({length:9},(_,i)=>q(i/8,.01)),j===0?gold:death,.047,4)
 }
}
const powEdge=u=>Math.sqrt(1-u)
export function sunModels(make,id){
 if(id!==6)return
 make('westernWheel',giltWheel)
 make('solarSeat',solarSeat)
 make('solarBody',birdBody)
 make('solarWing',wing)
}

// Time of the release belongs to the simulation (including the practice
// sector). Progress around the bend sets the flock's lead and banking.
function sunFlight(o,origin,yaw){
 const {model,at,t}=o
 const temp=new T.Object3D()
 const get=key=>{
  at(key,origin,yaw)
  model[key].animated=true
  model[key].reach=226
  let entry=model[key].data.at(-1)
  entry.b.center.y=-20000
  entry.b.radius=9.11
  return entry
 }
 const list=Array.from({length:4},()=>[get('solarBody'),get('solarWing'),get('solarWing')])
 let shown=false
 return (r,d,lap)=>{
  let elapsed=r?.t-r?.sun?.t,open=0
  if(d>-269&&d<128&&r?.sun?.lap===lap&&elapsed>=0&&elapsed<10){
   let now=6674+d
   for(let j=0;j<list.length;j++){
    let [body,left,right]=list[j],k=j%2?1:-1
    let u=elapsed-j*.101
    let q=smooth(u,0,.897),fall=smooth(now,6820+j*11,6881+j*9)
    let scale=smooth(u,0,.246)*(1-fall)*(1-smooth(elapsed,7.912,9.037))
    if(scale<.003){
     for(let part of list[j])part.b.center.y=-20000
     continue
    }
    open++
    let a=j*PI*.5+.31-.216*r.t
    let fly=now+29.131+j*6.413+sin(u*1.967+j)*3.317
    let s=mix(6674,Math.max(6644,fly),q)
    let x=mix(31,k*(5.212+j*.543)+1.628*sin(u*2.351+j),q)
    let track=t.sample(s,x)
    let p={x:track.x,y:t.sample(s).y+6.328+sin(u*1.878+j)*1.276+[.121,3.571,5.936,2.031][j]+15*fall,z:track.z}
    // Start from four separate points on the rim, crossing outside the
    // driver's sight line before following the rise above the ramp.
    let dx=cos(a)*8.638
    p.x+=(1-q)*(dx*cos(yaw)+sin(yaw))
    p.z+=(1-q)*(-dx*sin(yaw)+cos(yaw))
    p.y=mix(origin.y+8.557*sin(a),p.y,q)+sin(PI*q)*4.63
    let turn=mix(1.144,-track.heading,q)-sin(2.831*u+j)*.179*q
    let lean=clamp(-track.curve*28,-.651,.651)+sin(u*3+j)*.19
    let pitch=mix(.061,track.pitch,q)+.151*cos(u*1.86+j)+.614*fall
    let flap=(.318+.137*cos(3.2*u+j*2.53))+.737*sin(8.914*u+j*2.763)*(1-.782*smooth(u,.928,1.665)+.43*smooth(u,2.731,3.145))
    let m=scale*(j===0?1.354:1.147)
    const set=(part,k,roll)=>{
     temp.position.copy(p);temp.rotation.set(pitch,turn,lean+roll,'YXZ')
     temp.scale.set(k*m,m,m);temp.updateMatrix()
     part.mat.copy(temp.matrix);part.b.center.copy(p)
    }
    set(body,1,0);set(left,-1,-flap);set(right,1,flap)
   }
  }
  if(shown&&!open)for(let bird of list)for(let item of bird)item.b.center.y=-20000
  shown=open>0
 }
}
function aeries(o){
 const {t,at,terrain}=o
 // An overhanging shelf on the inside of the ascent ends before the
 // main turning point. The outside then opens towards the bronze.
 face(o,6545,6637,-1,0,43.09,5.677,.683)
 face(o,6691,6773,-1,0,37.331,6.218,1.126)
 const R=rng(61478)
 for(let [s,x,w,h,i,pine] of [
  [6542,-28,9,31,3,1.179],[6562,-36,14,36,1,1.517],[6598,-35,13,43,2,1.541],
  [6594,53,21,16,2,1.113],[6634,49,21,3.723,0,1.431],[6609,-24,7,15,2,1.317],
  [6641,-29,10,18,1,1.396],[6661,-25,9,16,2,1.318],[6674,-37,13,37,1,2.169],
  [6704,-28,11,12,2,1.454],[6718,-42,17,39,0,1.649],[6752,-26,9,17,2,1.079],
  [6769,-53,22,29,0,1.348],[6797,-31,11,15.17,2,1.418],[6811,-47,18,32,1,1.319]
 ]){
  let q=t.sample(s,x)
  o.buttress(q,w,t.sample(s).y+h,i,-q.heading+R()-.426,.781,pine)
 }
 for(let [s,x,z,w,m] of [[6689,56,-6,26,1.38],[6711,33,-3,14,1.61],[6736,46,21,19,1.649],[6748,27,34,9,1.244],[6758,34,12,11,1.436],
  [6782,45,21,19,1.732],[6787,26,8,10,1.224],[6815,51,14,15,1.498],[6832,24,6,7,.928]]){
  let q=t.sample(s,x)
  o.buttress(q,w,t.sample(s).y+z,2,-q.heading+.539,.762,m)
 }
 overChasm(o,[6533,6556,6589,6621,6643,6662,6679,6701,6724,6756,6784,6806,6826,6848,6877,6901])
}
export function westernSun(o){
 aeries(o)
 let {t,terrain,model,at}=o
 let s=6674,p=t.sample(s,31),yaw=-.641,y=t.sample(s).y+2.391
 let floor=terrain.at(p.x,p.z)-24
 at('jianCliff3',{...p,y:floor},yaw-.139,18.92,y-floor-2.077,17.869)
 const base={...p,y}
 at('solarSeat',base,yaw)
 let centre={...p,y:y+15.26}
 at('westernWheel',centre,yaw)
 let disk=model.westernWheel,part=disk.data.at(-1)
 disk.animated=true
 part.b.radius+=.47
 const unit=new T.Object3D()
 const flock=sunFlight(o,centre,yaw)
 o.reserved.push({...base,radius:19.3})
 return r=>{
  let d=(r?.me?mod(r.me.s,t.L):0)-s
  let lap=Math.floor((r?.me.s||0)/t.L)
  let kick=r?.sun?.lap===lap?smooth(r.t-r.sun.t,0,1.668):0
  unit.position.copy(centre);unit.rotation.set(0,yaw,-(r?.t||0)*.216-kick*PI*.5,'YXZ')
  unit.updateMatrix();part.mat.copy(unit.matrix)
  flock(r,d,lap)
 }
}
