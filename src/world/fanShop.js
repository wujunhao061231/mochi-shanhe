import {TAU,PI,color} from '../util.js'
import {rng} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {beam,chain,relief,jewel} from './toolkit.js'
import {walkHeight} from './frontage.js'

const wood='#885a32',black='#302426',oak='#633425',ink='#243632',flax='#cda36d',gold='#af7a36',moss='#516239'
const sides=[-1,1],n=19
function pt(j,u,offset=0){
 let a=2.377*(j/n-.5)
 return [u*Math.sin(a),u*Math.cos(a),offset+((j&1)?.046:-.046)*u]
}
export function fanModels(make,p,id){
 if(id!==4)return
 make('paperBamboo',b=>{
  for(let j=0;j<=n;j++){
   let inside=!!(j&&j<n),R=inside?.021:.042
   beam(b,pt(j,-.094,.04),pt(j,inside?.536:1,inside?-.012:0),R,inside?wood:oak,R*(inside?.91:1.286),5)
   if(inside)beam(b,pt(j,.456,-.041),pt(j,.991,-.029),.011,wood,.007,3)
   if(j)beam(b,pt(j-1,.979,.017),pt(j,.979,.017),.008,gold,.009,3)
  }
  jewel(b,0,0,.078,.061,.061,.042,flax,7,4)
  beam(b,[0,-.04,.068],[0,-.221,.087],.014,black)
  beam(b,[0,-.214,.089],[.023,-.369,.089],.025,'#b83420',.047)
 })
 make('paperShelf',b=>{
  for(let k of sides){
   b.clad(skin.wood,3.161*k,-1.619,.011,.298,6.044,.264,black)
   b.prism(3.161*k,.041,0,.462,.347,2.136,oak)
   b.prism(k*3.228,4.019,.012,1.91,.181,2.41,oak)
   b.lantern(k*3.541,3.227,.836,'#d76f36',.83)
   beam(b,[3.161*k,2.733,0],[k*2.234,4.029,0],.079,wood)
   let roof=(u,v)=>[8.43*(u-.5),5.126-1.191*v+.337*v*v+.387*(2*u-1)**4,k*1.632*v]
   relief(b,roof,12,5,ink,skin.tile)
   chain(b,Array.from({length:13},(_,j)=>roof(j/12,1)),black,.121,6)
  }
  b.clad(skin.lintel,0,3.872,0,7.14,.574,.451,wood)
  b.prism(0,4.416,0,7.784,.139,.473,black)
  b.clad(skin.lattice,0,.76,-.211,6.344,3.362,.142,ink)
  for(let h of [.628,2.22])b.prism(0,h,.242,6.354,.102,.692,oak)
  b.prism(0,.087,.017,6.46,.573,.977,wood)
  for(let i=-2;i<=2;i++){
   b.prism(i*1.271,.132,.519,1.226,.324,.07,oak)
   jewel(b,i*1.271,.374,.59,.051,.082,.064,flax,5,3)
  }
  b.prism(0,.526,.842,5.47,.071,.62,ink)
  for(let k of sides)for(let i=0;i<6;i++){
   let x=k*(.471+.367*i)
   beam(b,[x,.692,.763],[x*.957,.982,1.161],.063,i%3?black:oak,.118,6,skin.paper)
   beam(b,[x*.957,.982,1.161],[x*.946,1.054,1.217],.118,flax,.121,6)
  }
 })
}
// Folded paper has a crease at every rib. Both the image and its tonal
// modulation follow each facet so the fan stays readable at a low angle.
export function fanMarket(o){
 const {at,t,drawings,lights,mark}=o,R=rng(4275891)
 for(let k=0;k<4;k++){
  let v=[],c=[],uv=[],ix=[],dye=color(['#f5d9b3','#afcfb7','#f7cf83','#c6dfe1'][k])
  for(let j=0;j<n;j++){
   let index=v.length/3
   for(let [l,u] of [[j,.42],[j+1,.42],[j+1,1],[j,1]]){
    let q=pt(l,u),shade=j%2?.687:1.206
    v.push(...q);c.push(dye.r*shade,dye.g*shade,dye.b*shade)
    uv.push(...drawings.atlas(k,q[0]*.519+.5,.031+(q[1]-.122)*1.069))
   }
   ix.push(index,index+1,index+2,index,index+2,index+3)
  }
  drawings.asset('paperFold'+k,v,ix,uv,c)
 }
 function shop(s,k,d,sz=1,f=0){
  let a=t.sample(s,0,0,{},f),p=t.sample(s,k*(edge(a,k)+d),0,{},f)
  p.y=walkHeight(a,k,d)+.041
  let yaw=-p.heading-k*PI*.5,x0=Math.cos(yaw),z0=-Math.sin(yaw)
  const pt=(x,y,z)=>({x:p.x+sz*(x*x0-z*z0),y:p.y+y*sz,z:p.z+sz*(x*z0+z*x0)})
  at('paperShelf',p,yaw,sz)
  mark(p,3.931*sz)
  lights.push(pt(k*3.541,3.223,.852))
  for(let i=0;i<2;i++)for(let j=-1;j<2;j++){
   let p=pt(j*1.921,.987+1.627*i,.416),roll=.271*(R()-.5)
   for(let key of ['paperBamboo','paperFold'+((i+j+5+Math.round(s))%4)]){
    at(key,p,yaw,sz*.92,sz*.962,sz*.95,roll,-.079)
   }
  }
  if(R()<.653)at(R()<.54?'resident5':'resident3',pt(-1.31+R()*1.961,0,2.147),yaw+3.389,.931*sz)
 }
 for(let args of [[3895,-1,4.75,1.08],[3937,-1,4.716],[3951,-1,5.289,1.193],[4042,1,3.946,.899],[4082,1,3.641,.987],[4091,1,3.42,.807],[4253,-1,4.651],[4274,-1,5.236,1.112],[4323,-1,4.196,1.087],[4333,-1,4.432,1.151],[6697,-1,3.447,.854,5],[6723,-1,3.446,.781,5],[6967,1,3.61,.831,5]])shop(...args)
}
