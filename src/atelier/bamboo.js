import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,STOP,LIGHT,WASH,TRACE,WINDOW} from './quill.js'
import {seam,lights,signature,baseWash} from './bones.js'
import {BRANCH} from './life.js'

// A bamboo culm is hollow, slightly pinched just above each node.
export function culm(b,A,B,count,r,c,pale,joint){
 const at=t=>A.map((x,i)=>x+t*(B[i]-x))
 for(let i=0;i<count;i++){
  const pt=(t,w)=>[...at((i+t)/count),w*r*(1-i/count*.28)]
  b.line([pt(0,1.13),pt(.075,.9),pt(.416,.837),pt(1,1)],c,r,{shade:pale,m:b.lod?4:9})
  b.line([pt(-.015,1.09),pt(.029,1.185),pt(.047,1.012)],joint,r)
 }
}
// A hollow cockpit is also used by the other open racers.
export function seat(b,x,y,z,col,edge,strap,person=false){
 const black='#112931',blue='#2e5760'
 b.oval([x,y-.173,z],[.238,.126,.357],black)
 b.oval([x,y,z+.221],[.222,.308,.108],col)
 b.oval([x,y+.209,z+.228],[.144,.136,.061],edge)
 for(let i of [-1,1]){
  b.line([[x+.111*i,y+.311,z+.241,.028],[x+.22*i,y+.189,z+.236,.04],[x+.206*i,y-.07,z+.179,.044],[x+.184*i,y-.12,z-.233,.003]],strap)
  if(!person)b.line([[x+.107*i,y+.198,z+.124],[x+.119*i,y+.148,z+.102],[x+.051*i,y-.081,z+.101]],edge,.02)
 }
 if(x<0||x===0){
  b.line([[x,y+.022,z-.581],[x,y+.086,z-.418]],black,.038)
  b.line(Array.from({length:23},(_,i)=>{
   let a=i*TAU/22;return [x+.147*Math.cos(a),y+.087+.136*Math.sin(a),z-.418-.037*Math.sin(a)]
  }),black,.018)
 }
 if(!person)return
 b.oval([x,y+.045,z+.011],[.208,.237,.138],black)
 for(let i of [-1,1]){
  b.line([[x+.148*i,y+.18,z+.087],[x+.069*i,y-.057,z-.105]],strap,.023)
  b.line([[x+.151*i,y+.15,z-.01,.064],[x+.207*i,y-.014,z-.147,.052],[x+.134*i,y+.105,z-.398,.043]],col)
  b.oval([x+.137*i,y+.11,z-.401],[.057,.062,.053],black)
 }
 b.oval([x,y+.331,z-.022],[.165,.182,.174],edge)
 b.oval([x,y+.337,z-.099],[.161,.069,.14],black,{mode:WINDOW})
 b.ribbon([[x,y+.383,z-.157,.012],[x,y+.506,z-.1,.051],[x,y+.511,z+.04,.051],[x,y+.402,z+.14,.022]],col,{mode:DRY,shade:blue})
}
export function bamboo(b,driver){
 const [soot,ink,green,pale,gold]=inks[6],chalk='#ebf6d7',dew='#a0d8ad'
 baseWash(b,.594,.36,2.141)
 b.ridge([[-2.314,.173,.472,-.102,.011],[-2.089,.579,.568,-.211,.193],[-1.65,.681,.706,-.146,.069],[-.859,.669,.743,-.11,.006],[-.374,.604,.728,-.141,.051]],green,{shade:pale,shape:2.8})
 b.ridge([[.684,.556,.653,-.174],[1.633,.63,.766,-.142],[2.177,.477,.639,-.082],[2.258,.216,.474,-.038]],green,{shade:ink})
 for(let s of [-1,1])seat(b,.29*s,.644,.186,ink,dew,gold,s<0&&driver)
 // A short cut-glass windscreen with an empty upper section.
 const arc=(u,z,y,h,d)=>[u*.605,y-h*u*u,z+d*u*u]
 b.add(36,8,(u,v)=>arc(u*2-1,-.485+.336*v,.718+.212*v,.061,.143),green,{mode:WINDOW})
 b.line(Array.from({length:21},(_,i)=>arc(i/10-1,-.109,1.012,.116,.143)),soot,.019)
 b.line(Array.from({length:21},(_,i)=>arc(i/10-1,-.124,1.027,.116,.143)),gold,.006)
 b.pair(s=>{
  b.line([[.599,.667,-.365],[.616,.717,-.177],[.605,.91,.039]],ink,.028)
  b.ribbon([[.544,.786,.46,.01],[.296,1.069,.568,.136],[.317,1.091,.923,.219],[.357,.846,1.56,.237],[.305,.662,2.105,.028]],pale,{shade:green,bow:.388})
  seam(b,[[.534,.628,.414],[.477,.946,.512],[.32,1.082,.496],[.148,1.011,.509],[.062,.678,.468]],soot,.031)
  for(let k of [-1,1]){
   // The paired guards are broad ink leaves curving over the wheel.
   const blade=[[.237,.289,2.251,.013,.01],[.747,.486,2.136,.208,-.15],[.897,.788,1.797,.196,.06],[.819,.887,1.39,.249,.143],[.743,.802,1.034,.187,.16],[.618,.63,.508,.114,.29],[.687,.579,.033,.001,.178]]
   b.ribbon(blade.map(([x,y,z,w,a])=>[x,y,k*z,w,k*a]),k<0?pale:green,{shade:k<0?green:pale,bow:-k*.234,life:BRANCH,range:.236})
   seam(b,[[.604,.601,2.174*k],[.911,.821,1.811*k],[.872,.939,1.322*k],[.739,.774,.772*k]],ink,.021,{life:BRANCH,range:.235})
   b.ribbon([[.196,.247,2.253*k,.009],[.742,.341,2.21*k,.075],[1.013,.554,1.973*k,.115],[1.081,.841,1.562*k,.007]],green,{axis:'y',shade:ink,mode:DRY})
   b.ribbon([[.576,.382,.1*k,.004],[.731,.392,.522*k,.16],[.822,.677,.929*k,.072],[.793,.766,1.19*k,.001]],ink,{axis:'y',shade:green})
  }
  culm(b,[.875,.216,-.847],[.891,.346,.997],5,.064,ink,green,gold)
  culm(b,[.794,.365,-.932],[.752,.786,1.082],6,.041,soot,green,pale)
  b.ribbon([[.69,.577,-.831,.024],[.651,.536,-.522,.17],[.651,.565,.305,.192],[.733,.62,.678,.11],[.833,.771,1.253,.008]],pale,{axis:'y',shade:dew})
  b.line([[.673,.706,-.693],[.673,.735,.022],[.71,.778,.54],[.692,.793,.995]],gold,.012)
  // Asymmetrical clusters of lanceolate leaves, growing out of two joints.
  function sprig(x,y,z,dx,dy,dz,f=1){
   let phase=b.r()*4
   let opts={life:BRANCH,phase,range:f}
   let branch=[[x,y,z,.023],[x+dx*.33,y+dy*.51,z+dz*.404,.014],[x+dx*.843,y+dy*.921,z+dz*.713,.009],[x+dx,y+dy,z+dz,.002]]
   b.line(branch,soot,.012,opts)
   for(let i=0;i<6;i++){
    let t=.242+i*.126,[a,h,m]=curve(branch)(t)
    let r=.84+b.r()*.45,d=i%2?1:-1,l=d*r*(i%3?.139:.212),len=r*dz*.519
    b.ribbon([[a,h,m,.003],[a+.056,h+.088+l*.32,m+len*.42,.054*r],[a+.1,h+.072+l*.68,m+len*.73,.04*r],[a+.112,h+l,m+len,.001]],i%3===1?green:ink,{mode:DRY,axis:'y',shade:i%3===1?ink:soot,life:BRANCH,phase:phase+i*.146,range:f})
   }
  }
  sprig(.827,.385,-.68,.02,.102,.928,.824)
  sprig(.684,.806,1.335,.286,.281,.79,1.28)
  b.ribbon([[.729,.846,1.427,.001],[.559,.958,1.67,.16],[.414,.872,2.138,.097],[.727,.692,2.391,.001]],dew,{life:BRANCH,shade:ink,range:.65,mode:DRY,axis:'x'})
  b.ribbon([[.036,.525,2.217,.023],[.321,.567,2.215,.141],[.723,.491,2.214,.109],[1.045,.677,1.97,.017]],ink,{axis:'y',shade:green})
  b.line([[.035,.262,2.179],[.432,.197,2.13],[.707,.234,2.176],[1.026,.434,2.076]],ink,.042)
  seam(b,[[.037,.482,-2.323],[.156,.651,-1.871],[.26,.747,-1.511],[.308,.772,-.814]],chalk,.013)
 })
 lights(b,[[.102,.363,-2.361],[.481,.436,-2.266],[.737,.538,-2.181],[.918,.748,-1.987]],
 [[.147,.594,2.28],[.537,.529,2.27],[.838,.523,2.195],[1.022,.721,1.964]],chalk,'#ff4421')
 signature(b,.399,2.31,.244)
 return {lamps:[.731,.542,2.222],exhausts:[[-.547,.287,2.219],[.547,.287,2.219]],shift:.006}
}
