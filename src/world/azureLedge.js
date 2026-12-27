import {rng,clamp,smooth,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {piece} from './fabrication.js'
import {skin} from '../craft.js'
import {beam,chain,relief} from './toolkit.js'
import {spear} from './saplings.js'
const pair=[-1,1]
const {cos,sin,min,max,abs}=Math

export const ridgePoint=(q,x,y)=>[q.x+q.right*x,q.y+q.bank*x+y,q.z+q.sin*x]
export const ridgeAt=(t,d,x,y)=>ridgePoint(t.sample(d),x,y)

export function cragModels(make){
 for(let k=0;k<3;k++)make('cliffIvy'+k,b=>{
  const R=rng(407785+k),leaves=['#1c4135','#487342','#658440','#9eac53','#ad762f']
  for(let i=0;i<7;i++){
   let h=.411+R()*.729,u=R()*2.538-.92
   let a=R()*TAU
   const tip=v=>[sin(1.893*v+a)*.227-.148*v,-v*h,u+.32*sin(v*3.12+a)]
   for(let j=0;j<6;j++){
    let p=tip(j/6),q=tip((j+1)/6)
    beam(b,p,q,.012,'#645738',.007,3)
    if(j===4&&i%2)continue
    const c=leaves[(R()*4.176)|0]
    for(let t of pair){
     let x=.083+R()*.081
     spear(b,...p,t*1.428+.366*R(),.103+.231*R(),-.109,x,c,.621+.207*R(),0)
    }
   }
  }
 })
}

// The rock rises from the cutting on the high side of each banking. A low
// stratum tilts into the hillside, another projects into a thin ledge. Each
// ledge also supplies the exact roots of the clumps growing out of it.
function cutting(o,side,start,end,height,offset,seed){
 const {at,t,wetStone,clear}=o
 const R=rng(195312+seed)
 let count=Math.ceil((end-start)/1.072),segments=[]
 const tier=[[-36,3.58],[-6,1.31],[-1.135,1.186],[-.011,.187],[.024,.334],[.041,1.143],
  [.107,1.484],[.2,.816],[.235,.073],[.25,1.289],[.302,1.616],[.411,.629],
  [.437,.356],[.45,1.36],[.616,1.146],[.737,2.625],[.801,2.451],[.838,3.168],[1,6.436],[.977,10.883],[.437,19.343],[-28,26]]
 const lo=[.736,.732,.83,.716,1.163,.893,.826,.915,1.158,.78,.739,.936,1.117,.716,.823,.959,1.169,.941,.983,1.123,.85,.694]
 for(let j=0;j<=count;j++){
  let f=j/count,s=mix(start,end,f),q=t.sample(s)
  const field=.421*sin(s*.155+1.3)+.653*cos(.221*s)+.178*sin(.877*s)+.088*R()
  let margin=smooth(Math.min(s-start,end-s),0,39)
  let h=height*(.758+.152*cos(s*.071)+.142*field+.07*sin(s*.56)+.057*R())*(.3+.7*margin)
  let delta=2.16+1.382*field+1.391*sin(.157*s)+.18*R()
  const wheel=1-smooth(abs(s-6844),9,23)
  let v=Math.max(.272,delta)+(1-margin)*16.4+4.723*wheel
  const shelf=(y,i)=>.747*sin(.231*s+seed+y*.576)+.284*sin(.91*s+i*.763)+.22*R()
  let row=[]
  for(let i=0;i<tier.length;i++){
   let [y,out]=tier[i]
   const split=.461*sin(.137*s+i*.103)+.47*sin(.398*s-i*.171)+.221*sin(.981*s)
   const step=sin(.059*s+seed+max(0,y)*8.371)
   let x=offset+v+out+max(0,1.762*step)+max(0,.916*split-.327)+.421*R()
   let h0=y<-.6?y:y*h+split*1.084+shelf(y,0)*.347+.074*h*step
   let d=(R()-.5)*.246+(y>0?1.519*y+.328*step:0)
   let w=t.sample(s+d,side*x,h0)
   row.push([w.x,w.y,w.z])
   if(y<0||s<start+7||s>end-6||j%2)continue
   if(i===5||i===9||i===13||i===17){
    let yaw=-q.heading+(R()-.5)*.771
    let face=R(),u=R()*.796+.64
    if(face<.283&&i>=9){
     let root={...w,y:w.y+.167}
     at('cliffIvy'+(j+seed)%3,root,yaw,side*.691,u+1.07,u*.78)
    }else if(face<.651&&i===5||i===9&&face>.89)at('arborFern'+(seed+j)%3,{...w,y:w.y-.128},yaw,u,u*.824,u)
    else if(i===17&&face<.43&&j%10===0){
     let size=4.61+3.714*R()
     at('arborPine'+(j+seed)%4,{...w,y:w.y-.161},yaw,side*size,.947*size,.913*size)
    }
   }
  }
  segments.push(row)
 }
 for(let base=0;base<count;base+=86){
  piece(o,'blueCut'+start+'-'+base,b=>{
   for(let i=base;i<min(count,base+86);i++){
    const a=segments[i],q=segments[i+1],n=a.length
    for(let j=1;j<n;j++){
     let c=j===5||j===9||j===13||j===17?'#8f9b56':j<4?'#204d57':j>13?'#40a898':'#477981'
     b.quad(a[j-1],q[j-1],q[j],a[j],c,lo[j]+R()*.173,skin.rock)
    }
   }
   if(!base||base+86>=count){
    const a=segments[base===0?0:count]
    for(let j=1;j<a.length-1;j++)b.quad(a[0],a[j],a[j+1],a[0],'#357b72',.846,skin.rock)
   }
  },wetStone)
 }
}

function outliers(o){
 const {at,t,terrain,clear}=o,R=rng(64214)
 // Leave a long diagonal view across the ridge at the turn. Large
 // vertical strokes punctuate the low bank, with overhanging pines.
 const groups=[
  [6074,98,43,68,46,1],[6092,-92,38,101,39,2],[6141,-65,29,53,25,0],
  [6135,54,23,21,22,2],[6176,72,27,64,31,1],[6191,111,39,94,42,2],
  [6218,-113,42,91,44,0],[6243,51,23,12,23,2],[6275,-62,30,58,28,1],
  [6314,101,48,110,45,0],[6340,-77,42,83,36,2],[6353,56,24,37,25,2],
  [6407,-46,19,29,19,1],[6428,54,24,28,26,1],[6439,85,37,75,41,2],
  [6462,-122,52,105,50,0],[6493,-81,31,58,31,1],[6507,74,38,96,37,2],
  [6586,-59,29,27,28,0],[6610,64,25,64,28,1],[6632,-97,44,76,36,0],
  [6697,101,48,89,46,1],[6777,49,22,33,20,2],[6779,-69,26,79,31,1],
  [6796,-98,34,62,39,2],[6843,-56,24,46,28,0],[6871,106,39,73,47,1],
  [6921,-101,47,73,43,0],[6958,-66,28,64,31,2],[7037,-78,34,58,33,1],
  [7103,54,23,47,27,2],[7167,92,36,71,44,0],[7236,73,28,43,29,1],
  [7262,-60,28,29,27,3],[7286,53,23,24,24,0],[7365,57,29,37,29,2],
  [7863,104,52,63,52,2],[7921,83,35,29,37,0],[8001,-97,43,56,46,1],
  [8061,-66,29,49,28,0],[8116,-52,23,32,23,2],[8196,84,38,69,39,1],[8301,61,31,52,34,2]
 ]
 for(let [s,x,w,h,d,k] of groups){
  for(let i=0;i<4;i++){
   const alpha=R()*TAU,l=i?w*(.984+.279*R()):0
   const size=i?.197+.287*R():1,type=i?Math.floor(R()*4):k
   let dx=x+l*sin(alpha),p=t.sample(s+l*cos(alpha),dx),y=terrain.at(p.x,p.z)
   if(!clear.rim(p,max(w,d)*size*1.433))continue
   p.y=max(-8,y-h*.28-1.06)
   let yaw=-p.heading+1.642*R()
   let height=h*size+y-p.y
   height=min(2.411*size*w+2.6,height)
   if(height<1.2)continue
   at('spireJiang'+type,p,yaw,w*size,height,d*size)
   const o=[.125,-.26,-.188,.092][type]*w*size
   let pos={x:p.x+cos(yaw)*o,y:p.y+height-.361,z:p.z-sin(yaw)*o}
   if(!i&&[6176,6353,6632,6871,7103,8001].includes(s))at('pagoda',{...pos,y:pos.y-2.27},yaw,s===6353?.725:.94)
   else{
    let u=clamp(w*size*.378,2.141,11.74)
    at('arborPine'+(i+k)%4,pos,yaw,u,.859*u,u)
   }
  }
 }
}
export function longCliffs(o){
 outliers(o)
 for(let args of [[-1,6062,6391,34,15.584,7],[1,6364,6747,38,12.836,11],[-1,6717,7066,29,13.719,19],[1,7051,7286,26,15.8,2]])cutting(o,...args)
}
