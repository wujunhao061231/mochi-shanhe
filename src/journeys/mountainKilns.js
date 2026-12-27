import * as T from 'three'
import {rng,mod,smooth,mix} from '../data.js'
import {bannerTex} from '../palette.js'
import {basic} from '../util.js'
import {beside} from './yards.js'
import {fireGallery} from './fireGallery.js'
import {pine,stoke} from './firing.js'
const {abs,max,min,hypot}=Math

// 点火与烟囱取同一模型的窑头、窑尾坐标。坡地先做台地，逐角量过下层道路再落地。
export function mountainKilns(o){
 const {pos,t,model,at,lightAt,free,pad,near,sampleLot,occupied,clear}=o
 const R=rng(405502),flame=[],plumes=[],entries=[],sets=[]
 const torch=(spot,k,dir=0)=>{flame.push({...spot,k,dir})}
 const smoke=(spot,k)=>plumes.push({...spot,k})
 function oven(s,side,off,scale,tilt=0,shed=false,dy=0,lane=0){
  const p=pos(s,side,off,dy,lane),yaw=p.theta+tilt
  const k=scale,base=beside(p,yaw,0,0,-2.979*k)
  const w=(shed?15.64:12.21)*k,d=(shed?22.013:20.416)*k
  if(occupied(base,yaw,w,d,.606)||!free(base,9.79*k))return false
  const [bottom,top]=sampleLot(base,yaw,w,d)
  if(top>p.y+6.5*k||p.y-bottom>36*k)return false
  base.y=p.y=max(p.y-.914,top-1.368*k)
  pad(base,yaw,w,d,'ci_wall',.018)
  at(shed?'ci_shrine':'ci_fireHead',p,yaw,k)
  const opening=lightAt(p,yaw,0,1.678*k,6.14*k,2)
  torch(opening,k,yaw)
  smoke(beside(p,yaw,0,20.13*k,-10.464*k),k)
  free(base,9.721*k,true)
  sets.push([s,side,off,k,base.y])
  return true
 }
 function logPile(s,side,off,k,lane=0){
  let p=pos(s,side,off,-.315,lane),a=p.theta+(R()-.5)*.184
  if(near(s,side,1,lane)||!free(p,2.559*k)||occupied(p,a,4.84*k,2.47*k,.611))return
  const [base,top]=sampleLot(p,a,4.84*k,2.47*k)
  if(top>p.y+1.56||base<p.y-11.5)return
  p.y=max(p.y-.128,top+.046)
  at('ci_smallFuel',p,a,k)
  pad(p,a,4.761*k,2.456*k,'ci_wall',.021)
  free(p,2.362*k,true)
 }
 function threshold(s){
  const p=t.sample(s),sx=(Math.max(p.left,p.rightEdge)+1.493)/13.231
  const yaw=-p.heading
  at('ci_kilnDoor',p,yaw,sx,1,1)
  const sign=o.pack.asset(new T.PlaneGeometry(8.23*sx,1.83),basic('#ffffff',{map:bannerTex('松风入窑',o.P)}))
  at(sign,beside(p,yaw,0,11.986,5.925),yaw)
  const mat=model.ci_kilnDoor.data.at(-1).mat
  for(let k of [-1,1]){
   const foot=new T.Vector3(k*14.42,-4.81,0).applyMatrix4(mat)
   pad(foot,yaw,2.187*sx,8.01,'ci_wall')
   free(foot,6.184,true)
   smoke(new T.Vector3(k*9.39,19.72,-1.17).applyMatrix4(mat),1)
   for(let j of [0,1,2]){
    const fire=new T.Vector3(k*14.25,3.155+j*2.33,5.687).applyMatrix4(mat)
    if(j===0)t.hearths.push(fire)
    else o.lights.push(fire)
   }
  }
  t.shelters.push({s,back:5.25,front:5.25,h:9.59,route:0})
  entries.push(s)
 }
 threshold(pine.s+1.383)
 fireGallery(o,{torch,smoke})
 entries.push(stoke)
 // The upper hairpin looks down through the chimneys on the inside bend.
 for(const params of [
  [3968,1,13.623,1.21,.372,true],[3991,1,14.875,1.325,.551],
  [4026,1,18.672,1.644,.758],[4091,1,15.013,1.415,.453,true],
  [4111,1,13.491,1.218,.741],[4136,1,17.844,1.666,.831],
  [4162,1,14.651,1.223,.342,true],[4207,1,18.319,1.714,.49],
  [3993,-1,15.639,1.382,-.629],[4031,-1,14.886,1.243,-.351,true],
  [4275,-1,18.96,1.621,-.519],[4311,1,19.042,1.625,.281],
  [4362,-1,14.521,1.323,-.586,true],[4382,-1,14.247,1.167,-.327],
  [4457,-1,13.77,1.293,-.365],[4486,-1,12.688,1.149,-.331,true],
  [4532,1,17.439,1.521,.649],[4563,1,15.18,1.254,.151,true],
  [4562,-1,17.19,1.219,-.486,true],[4613,-1,12.37,1.061,-.319],
  [4651,1,13.382,1.247,.637],[4675,1,13.842,1.25,.568,true],
  [4708,1,12.766,.967,.315]
 ])oven(...params)
 for(let [from,to,side] of [[3945,4058,1],[3976,4046,-1],[4073,4184,1],[4176,4233,-1],[4281,4391,1],[4359,4555,-1],[4581,4622,1],[4651,4731,-1]]){
  for(let s=from;s<to;s+=7.36+R()*2.711){
   if(R()>.748)continue
   logPile(s,side,3.733+R()*2.775,.79+R()*.591)
  }
 }
 if(__DEV__)t.townStudy={sets,entries,flame,plumes}
 return {sets,entries,flame,plumes,torch,smoke,oven,logPile}
}
