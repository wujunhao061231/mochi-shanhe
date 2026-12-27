import * as T from 'three'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {rng,mod,smooth} from '../data.js'
import {beam,relief,chain,carved,jewel} from './toolkit.js'
import {local} from '../portals.js'
import {face} from './mortise.js'
import {piece} from './fabrication.js'

const gold='#d89839',rim='#ffd989',amber='#b27737',burnt='#713c22',bronze='#274d43',jade='#408170'
const dark='#1d2a28',slate='#6d6b59',earth='#86735b',cream='#e3bf7b',scarlet='#ad3714',black='#28201c'
const both=[-1,1],{sin,cos,abs}=Math
function mast(b){
 b.pole(0,0,-3.916,3.593,2.636,slate,2.197,8,skin.brick)
 for(let [y,h,a,d,c] of [[-.422,.526,2.247,2.1,earth],[.104,.396,2.169,2.174,amber],[.5,.22,2.151,1.762,bronze],[.714,.977,1.616,1.196,bronze],[1.668,.28,1.393,1.301,amber],[1.894,.326,1.263,.673,dark],[2.217,4.33,.531,.422,bronze],[6.491,.361,.781,.682,jade],[6.852,1.134,.591,.326,amber],[7.986,.69,.216,.293,dark]]){
  b.pole(0,0,y,h,a,c,d,12)
 }
 for(let i=0;i<12;i++){
  let a=i*TAU/12
  let g=(u,h,d)=>[d*sin(a+u),h,d*cos(a+u)]
  b.quad(g(0,.764,1.648),g(-.122,1.075,1.514),g(0,1.416,1.379),g(.122,1.075,1.514),gold)
  if(i%2===1)continue
  jewel(b,...g(0,1.051,1.557),.137,.135,.137,bronze,6,4)
  let q=(u,y,d,r)=>[...g(u,y,d),r]
  carved(b,[q(0,2.02,.84,.113),q(.045,2.692,.914,.142),q(.134,3.373,.563,.043)],amber,.098,5,3)
  carved(b,[q(0,6.719,.651,.12),q(.041,6.247,1.112,.132),q(.124,5.815,.937,.061),q(.173,5.91,.811,.054)],gold,.094,4,3)
  beam(b,g(0,3.539,.479),g(.446,5.487,.437),.043,jade,.058)
 }
 for(let y of [2.236,3.361,5.472,6.4,7.74]){
  let v=y<4?.57:y>7?.46:.511
  b.pole(0,0,y,.139,v,gold,v-.02,12)
 }
}
function crow(b){
 // Thin pieces of hammered copper are swept along nested tail plumes.
 // The stepped outline and punched apertures remain clear in silhouette.
 let form=[[-3.191,.783,.046,.061],[-2.591,.877,.111,.278],[-1.681,.858,.399,.477],[-.771,.673,.517,.714],[-.22,.72,.639,.841],[.319,.814,.651,.892],[.769,.943,.631,.799],[1.136,1.289,.472,.684],[1.417,1.777,.351,.562],[1.719,2.091,.384,.476],[2.066,2.163,.41,.433],[2.414,2.134,.317,.329],[2.849,2.017,.119,.117],[3.17,1.789,.019,.047]]
 relief(b,(u,v)=>{
  let [z,y,w,h]=form[Math.round(u*(form.length-1))]
  return [w*sin(TAU*v),y+h*cos(TAU*v),z]
 },form.length-1,12,(u,v)=>u>.884?gold:v>.274&&v<.739?amber:bronze,0,(u,v)=>.957+.241*cos(TAU*v))
 for(let k of both){
  jewel(b,k*.356,2.233,2.129,.138,.155,.164,rim,7,4)
  jewel(b,k*.453,2.219,2.195,.057,.096,.113,black,7,4)
  carved(b,[[.22*k,2.391,2.244,.112],[.359*k,2.598,1.941,.126],[.318*k,2.601,1.287,.126],[.273*k,2.914,.776,.046],[.216*k,3.131,.999,.018]],scarlet,.12,6,2)
  carved(b,[[k*.497,1.6,1.287,.061],[k*.612,1.01,.751,.116],[k*.637,.821,-.126,.094],[k*.474,.734,-1.114,.029]],gold,.083,6,3)
  for(let i=0;i<7;i++){
   let t=i/6,d=.173+t*1.137
   let point=(u,v,h=0)=>[
    k*(.396+u*(3.55-1.019*t)+.19*v*sin(PI*u)),
    1.194+d*u+(1.14-.812*t)*u*u+.09*v+h,
    1.086-1.61*t-(1.579+1.962*t)*u+.256*v*(1-u*u)+.391*sin(u*PI)]
   relief(b,(u,v)=>point(u,v*2-1),6,1,i%3===0?gold:i%2?jade:bronze,0,(u,v)=>.68+.69*u)
   chain(b,Array.from({length:7},(_,j)=>[...point(j/6,-1,.018),.057-.035*j/6]),dark,.042,4)
   if(i%2===0)chain(b,Array.from({length:6},(_,j)=>[...point(.211+j*.151,0,.047),.039-.023*j/6]),rim,.028,4)
  }
  for(let i=0;i<3;i++){
   let x=.584+i*.411,z=-5.153+i*.646
   carved(b,[[.142*k,.873,-1.079,.34],[x*.585*k,1.284,-2.872,.237],[x*k,1.736,z,.151],[x*1.139*k,2.654,z-.579,.117],[x*1.141*k,2.882,z+.013,.078],[x*.941*k,2.561,z+.071,.047]],i===1?jade:gold,.183,6,3)
  }
 }
 jewel(b,0,.294,0,.451,.341,.463,dark,10,5)
 b.pole(0,0,-.201,.433,.396,amber,.541,12)
}
export function vaneModels(make,id){
 if(id!==6)return
 make('windpillar',mast)
 make('watchingBird',crow)
}

function watch(o){
 let {t,terrain,at,model}=o,R=rng(66347)
 const actors=[],unit=new T.Object3D()
 for(let [s,x,m,h,wind] of [
  [5072,-18.31,1.379,1.71,.83],[5116,16.491,1.141,2.924,-.854],
  [5356,17.648,1.194,.868,-1.036],
  [5491,-17.612,1.184,.926,1.374],[5491,17.176,1.184,3.971,.857]
 ]){
  let p=t.sample(s,x),y=t.sample(s).y+h,k=Math.sign(x),bearing=-p.heading+wind
  const r=2.961*m
  let g=Math.min(y-4.131,terrain.at(p.x,p.z)-5.333)
  p.y=y
  piece(o,'socket'+s+k,b=>{
   b.pole(p.x,p.z,g,p.y-g-.829,r*1.291,slate,r,8,skin.brick)
   b.pole(p.x,p.z,p.y-1.069,.441,r*1.028,bronze,r*.949,10,skin.brick)
   b.pole(p.x,p.z,p.y-.656,.424,r*.957,earth,r*.846,10,skin.wall)
   b.pole(p.x,p.z,p.y-.29,.041,r*.864,stone,.09,10,skin.wall)
  })
  at('windpillar',p,-p.heading,m)
  const base=local(p,0,8.542*m,0)
  at('watchingBird',base,bearing,m)
  let part=model.watchingBird.data.at(-1)
  part.b.radius+=1.61*m
  actors.push({base,bearing,m,s,k,part,phi:R()*TAU})
  o.reserved.push({...p,radius:5.517*m})
 }
 model.watchingBird.animated=true
 model.watchingBird.reach=251
 return r=>{
  const a=r?.me,lap=a?mod(a.s,t.L):0,time=r?.t||0
  for(let {base,bearing,m,s,k,part,phi} of actors){
   const d=lap-s
   if(abs(d)>371)continue
   let wake=a&&!a.route?smooth(a.v,19,72)*smooth(d,-46,11)*(1-smooth(d,18,149)):0
   let yaw=bearing+.452*sin(time*.928+phi)+.171*sin(2.431*time+.351*phi)+wake*k*1.671
   unit.position.copy(base);unit.rotation.set(.024*sin(.786*time+phi),yaw,.016*sin(time*.831+phi),'YXZ')
   unit.scale.setScalar(m);unit.updateMatrix()
   part.mat.copy(unit.matrix)
  }
 }
}
const stone='#7d6755'
function back(o){
 const {t,at}=o
 for(let [s,x,w,dy,k,m,d=.757] of [
  [5086,-42,17,13,0,1.47],[5129,39,17,39,1,1.26],[5217,-39,15,11,3,1.127],[5278,-32,13,18,0,1.41],
  [5368,36,14,25,1,1.36],[5405,50,22,58,0,1.674],[5427,-25,9,4,3,1.237],[5444,-47,21,17,2,1.58],
  [5509,-42,18,5,1,1.63],[5540,39,15,44,0,1.226],[5571,26,10,23,3,1.28],[5602,48,23,75,1,1.747],
  [5621,-25,9,7,2,1.457],[5646,61,26,81,0,1.416],[5664,24,8,27,1,1.148],[5708,29,10,16,1,.877],
  [5733,37,15,42,3,1.297],[5784,54,24,42,0,1.314],[5805,47,21,21,1,1.183]
 ]){
  let p=t.sample(s,x)
  o.buttress(p,w,t.sample(s).y+dy,k,-p.heading+s*.137,d,m)
 }
 face(o,5386,5478,1,0,45.717,7.267,2.167)
 face(o,5536,5642,1,0,61.589,6.271,3.669)
 face(o,5658,5763,1,0,46.581,6.156,1.491)
}
export function birdPath(o){
 back(o)
 return watch(o)
}
