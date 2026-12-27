import * as T from 'three'
import {PI,TAU} from '../util.js'
import {flumes,sluiceX,filling,stream} from '../roadGames.js'
import {clamp,mix,smooth,mod,rng} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {buildPart,articulate,coord} from './movingPart.js'
import {beam,carved,relief,chain,jewel,ovalArc} from './toolkit.js'
import {stream as cascade} from './runningWater.js'
import {leaf,flightMark,press,groundInk,cream,gilt,sea,path,pitch,ruyi,wake} from './inkmarks.js'
const {PI:H,cos,sin,abs,min,max,sqrt}=Math
const gold='#ecb654',oak='#77422a',mahogany='#50271d',emerald='#376145',grove='#537957',rope='#ba893f',ink='#23241f',red='#a73f1c',screen='#185659',jade='#64b095'
const both=[-1,1]
function culm(b,a,z,r,color){
 const d=Math.hypot(...a.map((v,i)=>v-z[i])),n=Math.max(1,Math.round(d/1.121))
 const line=x=>a.map((v,j)=>mix(v,z[j],x))
 beam(b,a,z,r,color,r*.971,8,skin.wood)
 for(let k=0;k<=n;k++){
  let t=(k+.146)/(n+.292)
  beam(b,line(t-.049/d),line(t+.049/d),r*1.085,rope,r*1.134,7)
 }
}
function frame(b){
 // The suspended box is carried by bamboo trusses. Leave a strip of sky
 // between the spouts, wide enough to see an uphill bend underneath.
 for(let k of both){
  for(let d of both){
   let x=k*(11.726+.784*d)
   b.pole(x,-.681*d,-10.893,10.719,.593,mahogany,.53,8,skin.wood)
   b.pole(x,-.681*d,-.765,1.652,.607,oak,.787,8)
   culm(b,[x,-.082,-.681*d],[x,10.455,-.681*d],.323,grove)
   for(let y of [.651,1.29,4.01,6.643,8.01,9.684]){
    b.pole(x,-.681*d,y,.274,.387,mahogany,.396,9)
    for(let dy of [0,.192])b.pole(x,-.681*d,y+dy,.073,.4,gold,.4,9)
   }
  }
  for(let z of [-1.437,.91]){
   culm(b,[k*11.785,2.966,z],[k*7.126,7.581,z],.213,oak)
   culm(b,[k*12.91,5.691,z],[k*8.007,7.447,z],.128,grove)
   culm(b,[k*2,7.27,z],[k*14.41,7.27,z],.242,grove)
   b.clad(skin.lintel,k*8.17,7.5,z,12.485,.319,.399,screen)
   b.prism(k*8.17,7.804,z,12.546,.073,.436,gold)
   for(let x of [2.08,7.56,9.44,11.75,13.874]){
    b.pole(k*x,z,7.049,2.863,.114,mahogany,.117,7)
    for(let y of [7.109,8.252,9.54])b.pole(k*x,z,y,.166,.164,gold)
   }
   culm(b,[k*1.82,9.688,z],[k*14.592,9.688,z],.197,rope)
   for(let j=0;j<3;j++)carved(b,[[k*(7.68+.81*j),7.856,z],[k*(7.89+.81*j),8.437,z],[k*(8.29+.81*j),8.841,z],[k*(8.62+.81*j),9.69,z]],j===1?red:grove,.138,5,2)
  }
  // Flume from the raised field to the pivot.
  for(let d of [-1,1]){
   let z=-.336+d*.414
   culm(b,[k*8.244,9.035,z],[k*15.656,9.729,z],.191,rope)
   beam(b,[k*8.154,9.175,z],[k*15.593,9.907,z],.113,oak,.141,6)
  }
  b.quad([k*15.591,9.916,-.697],[k*15.591,9.916,.029],[k*8.086,9.178,.029],[k*8.086,9.178,-.697],jade)
  for(let x of [2.016,7.672,11.84,13.619]){
   culm(b,[x*k,7.262,-1.603],[x*k,7.262,1.116],.182,rope)
   culm(b,[x*k,9.717,-1.628],[x*k,9.717,1.186],.16,emerald)
   for(let d of [-1,1]){
    let z=d*1.222-.264
    jewel(b,x*k,7.43,z,.23,.263,.227,red,8,4)
    jewel(b,x*k,7.43,z+.15*d,.127,.127,.11,gold,6,4)
   }
  }
  for(let j of [2.054,11.87,13.771]){
   const x=j*k
   for(let k of both){
    let z=k*1.343-.26
    carved(b,[[x,8.637,z*.677],[x,9.54,z*.746],[x,9.937,z],[x,10.493,z*1.108],[x,10.574,z]],gold,.096,6,2)
   }
  }
  const top=(u,v)=>[(1.686+12.985*u)*k,10.142+.222*cos(u*TAU*3)+.226*cos(u*TAU)+.674*(.5-abs(v-.5))+.42*cos(v*TAU),-2.071+3.694*v]
  relief(b,top,32,10,(u,v)=>Math.round(32*u)%2?emerald:grove,skin.tile)
  for(let d=0;d<=28;d++)chain(b,Array.from({length:9},(_,j)=>top(d/28,j/8)),rope,.063,4)
  for(let z of [0,1])chain(b,Array.from({length:29},(_,j)=>top(j/28,z)),gold,.081,5)
  // A pair of hand-woven rice tassels, outside the usable lanes.
  for(let j=0;j<3;j++){
   const x=k*(10.332+.63*j),y=5.571+.387*abs(j-1)
   b.pole(x,1.124,y,7.31-y,.041,ink)
   jewel(b,x,y,1.124,.221,.301,.228,red)
   for(let d=0;d<4;d++)jewel(b,x-.123+.042*d,y-.358-.211*d,1.11,.143,.205,.149,gold,6,4)
   b.pole(x,1.124,y-1.928,.832,.115,red,.059,7)
  }
 }
}
// A bound half-pipe opens towards positive z when it tips.
function rocker(b){
 const point=(v,u,f=1)=>{
  let a=mix(-.574,.599,u)*PI
  return [(v-.5)*5.31,-.919*cos(a)*f,.919*sin(a)*f]
 }
 for(let k of [1,.9])relief(b,(u,v)=>point(u,v,k),10,16,(u,v)=>k===1?Math.floor(v*16)%3?rope:emerald:oak,skin.wood)
 for(let j=0;j<=14;j++)beam(b,point(0,j/14),point(1,j/14),.048,oak,.049,5)
 for(let x of [0,.061,.259,.52,.739,.932,1]){
  chain(b,Array.from({length:20},(_,i)=>point(x,i/19,1.027)),x===0||x===1?gold:mahogany,.068,6)
 }
 for(let x of [0,1]){
  let d=2*x-1
  for(let j=0;j<16;j++)b.quad(point(x,j/16),point(x,(j+1)/16),[(x-.5)*5.31,.094,0],[(x-.5)*5.31,.094,0],rope)
  beam(b,[2.372*d,0,0],[2.986*d,0,0],.231,mahogany,.193,9)
  beam(b,[2.894*d,0,0],[3.056*d,0,0],.226,gold,.243,9)
 }
 b.quad([-2.632,.069,-.874],[2.632,.069,-.874],[2.632,.069,.874],[-2.632,.069,.874],jade)
}

function grain(g){
 g.translate(256,247)
 spot(g,0,0,212,'#42342683',0,1.04)
 for(let d of both){
  g.save();g.scale(d,1)
  arcPen(g,0,0,216,-1.27,1.63,gilt,18)
  arcPen(g,0,0,199,-1.08,1.12,cream,5)
  pen(g,[[0,161,.23],[76,87,6],[107,-36,8],[47,-141,.5]],gilt)
  for(let j=0;j<8;j++){
   let a=.307*j-1.29,x=107*cos(a),y=146*sin(a)
   g.save();g.translate(x,y);g.rotate(a)
   press(g,[[5,4,1],[29,-6,26],[55,-21,.6]],cream)
   pen(g,[[-2,16,.63],[-15,5,17],[-23,-12,.7]],gilt)
   g.restore()
  }
  g.restore()
 }
 press(g,[[0,-116,.7],[-40,-41,68],[0,28,66],[48,-46,63],[0,-116,.2]],gilt)
 spot(g,0,-28,40,cream,-PI*.478,.57)
 ruyi(g,0,126,1.21)
}
function pond(g){
 let G=g.createRadialGradient(256,256,63,256,256,237)
 for(let [v,c] of [[0,'#125852ba'],[.61,'#479588aa'],[1,'#3e827700']])G.addColorStop(v,c)
 g.fillStyle=G;g.fillRect(0,0,512,512)
 let R=rng(729)
 for(let k=0;k<44;k++){
  let t=TAU*R()
  arcPen(g,256,256,84+152*R(),t,t+R()*2.4,k%2?'#caf9e8c7':sea,1.91+7*R())
 }
}
function sluice(o,v,k,j,slot,rice,pool,brush){
 const x=k*sluiceX,y=8.747,p=o.t.sample(v.s)
 const q=local(p,x,y,-.351),yaw=-p.heading
 const turn=articulate(o,slot,q,yaw)
 let tide={value:new T.Vector3(0,TAU/v.period,1)}
 let spring=cascade(o,2917+j*32+k,tide),R=spring.random
 // The mouth is horizontal, the foam follows the crossfall of the cobbles.
 const water=(t,u,z=0)=>{
  let w=x+u*(v.w*.427+.369*t*t)
  return coord(local(p,w,mix(y-.699,.068+p.bank*w,t*(.332+.668*t)),.204-.37*t+.172*sin(u*7.86+2*t)+z))
 }
 spring.panel((t,u)=>water(t,u),18,14,.854,.742,'#289991',.91)
 for(let i=0;i<41;i++){
  let a=2*R()-1,d=i%4?.023+.055*R():.108
  let z=.08+R()*.144
  spring.panel((t,u)=>water(t,a+u*d+.012*sin(4.138*t+i),z),2,9,i%4?.84:.54,.637+.594*R(),i%3?'#bcf9ec':'#f7ffeb')
 }
 for(let c=0;c<5;c++){
  let dx=-.918+.439*c
  spring.panel((t,u)=>water(t,dx+.219*u,-.185),5,9,.793,.656,'#309476',1.257)
 }
 spring.beads((u,R)=>water(1,u*2-1,R()-.5),166,1.12,'#d6fff2',1.08)
 spring.beads((u,R)=>water(1,u*2-1,R()-.5),56,.706,'#d4fff9',1.584,1)
 spring.seal()
 const sun=path(o,rice,v.s,x,v.w*1.181,12.734),waterline=path(o,pool,v.s,x,7.713,8.392)
 const approach=[0,1,2].map(i=>path(o,brush,v.s-16.47-12.192*i,x,v.w*.976,12.57))
 return (time,car)=>{
  tide.value.x=(time/v.period+v.phase)*TAU+(k===1?0:PI)
  const ds=abs(mod(car.s,o.t.L)-v.s)
  tide.value.z=.103+.897*smooth(ds,1.29,14.55)
  const wet=stream(v,time,k),soon=stream(v,time+1.12,k)
  turn(q,yaw,1,0,.981*soon-.024)
  sun.visible=wet<.921
  sun.material.opacity=1-smooth(wet,.016,.92)
  waterline.visible=wet>.017
  waterline.material.opacity=wet
  for(let i=0;i<3;i++){
   const m=approach[i],a=stream(v,time+.272+.207*i,k)
   m.visible=a<.963
   if(m.visible)m.material.opacity=(1-smooth(a,0,.96))*(.822+.174*sin(time*5.841+2*i))
  }
 }
}
export function bambooClock(o){
 let t=o.t,stand=buildPart(o,'longjiAqueduct',frame),barrel=buildPart(o,'longjiBucket',rocker)
 const marks=[leaf(grain),leaf(pond),flightMark(gilt,cream)]
 const lines=flumes.map((v,j)=>{
  let p=t.sample(v.s)
  o.at(stand,p,-p.heading)
  for(let k of both){
   let q=local(p,k*19.475,3.272,-2.113)
   if(!o.clear.rim(q,7.86,0))continue
   o.at('wheelBed',q,-p.heading,.968)
   o.at('waterWheel',q,-p.heading,.968)
  }
  return both.map(k=>sluice(o,v,k,j,barrel,...marks))
 })
 const foam=wake(o,'#d7fffa',89),straw=wake(o,'#ffe494',43)
 return r=>{
  for(let v of lines)for(let tick of v)tick(r.t,r.me)
  let act=r.me.roadArt?.signal,dt=act?.key==='sluice'?r.t-act.t:90
  foam(r,act?.stage!=='dry'?dt:90,act?.stage==='cut'?1.201:.836)
  straw(r,act?.stage!=='wet'?dt:90,.792)
 }
}

