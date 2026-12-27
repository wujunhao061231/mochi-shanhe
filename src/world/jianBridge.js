import {skin} from '../craft.js'
import {mix,rng} from '../data.js'
import {edge} from '../forks.js'
import {PI,TAU} from '../util.js'
import {beam,chain,relief,carved,jewel} from './toolkit.js'
import {piece} from './fabrication.js'

const umber='#6a3625',timber='#833f23',dark='#44251c',straw='#b97844',tar='#251d1c',chestnut='#8a3524'
const rock='#5d5f4c',patina='#34534c',bronze='#b68043',silk='#ffe1a2',red='#b73d1a',green='#265450'
const {sin,cos,abs}=Math

// All the joinery follows the actual camber and curvature of the two
// decks. Bents on a bank have two different lengths down to the river.
function alignment({t},f){
 return function at(s,k,h,d=0){
  let p=t.sample(s,0,0,{},f),x=k*(edge(p,k)+d)
  return [p.x+x*p.right,p.y+p.bank*x+h,p.z+x*p.sin]
 }
}
function stanchion(o,b,at,s,f){
 let end=[]
 for(let k of [-1,1]){
  let p=at(s,k,-.874,-1.659)
  let floor=Math.max(-7.741,o.terrain.at(p[0],p[2])-4.816)
  end.push(p)
  if(p[1]-floor<.682)continue
  let w=f?1.54:2.168
  b.pole(p[0],p[2],floor,p[1]-floor,w,rock,w*.682,7,skin.brick)
  for(let dy of [2.175,2.74,6.619,16.13]){
   if(p[1]-dy<floor)continue
   let y=p[1]-dy
   b.pole(p[0],p[2],y-.413,.47,w*.646,rock,w*.982,7,skin.brick)
   b.pole(p[0],p[2],y,.414,w*.978,dy<2.5?straw:patina,w*1.096,7,skin.wall)
   b.pole(p[0],p[2],y+.414,.323,w*1.096,rock,w*.639,7,skin.wall)
  }
  b.pole(p[0],p[2],p[1]-.894,.84,w*.683,rock,w*1.056,7,skin.brick)
  b.pole(p[0],p[2],p[1]-.071,.053,w*1.056,rock,.09,7)
  beam(b,at(s,k,-5.766,-1.66),at(s,k,-1.157,-5.3),.461,timber,.33,5,skin.wood)
 }
 beam(b,...end,.667,dark,.667,6,skin.wood)
}
// Woven timber arches. The members in the upper and lower sets overlap,
// transferring the thrust to the feet of the next pair.
function lattice(o,e,f,plan){
 const at=alignment(o,f)
 for(let n=0;n<plan.length-1;n+=3){
  piece(o,'jiaArch'+e+n,b=>{
   let last=Math.min(plan.length-1,n+3)
   for(let i=n;i<last;i++){
    let a=plan[i],z=plan[i+1]
    stanchion(o,b,at,a,f)
    if(i===plan.length-2)stanchion(o,b,at,z,f)
    let len=(z-a)*(f?o.t.forks[f-1].scale:1)
    let fall=Math.min(12.448,len*.218)
    let roof=(u,k,h=0,d=0)=>at(mix(a,z,u),k,-1.497+h,-1.659+d)
    let chord=(u,k,h=0,d=0)=>roof(u,k,h-fall*(1-2*u)**2-.77,d)
    let half=[-1,1]
    for(let k of half){
     chain(b,[0,.25,.5,.75,1].map(u=>roof(u,k,.322,.775)),dark,.352,4,skin.wood)
     let nodes=[0,.183,.5,.817,1],high=[0,.307,.693,1]
     chain(b,nodes.map(u=>chord(u,k,-.385,.447)),timber,.429,5,skin.wood)
     chain(b,high.map(u=>chord(u,k,.746,-.437)),chestnut,.326,4,skin.wood)
     for(let u of nodes.slice(1,-1)){
      let p=chord(u,k,-.738,.49)
      beam(b,p,roof(u,k,.724,.49),.211,straw,.247)
      if(u<.5||u>.5)beam(b,p,roof(u+.169*(u<.5?-1:1),k,.16,.57),.243,timber)
     }
    }
    for(let u of [.188,.5,.812])beam(b,chord(u,-1,-.334,1.26),chord(u,1,-.334,1.26),.262,umber,.262,4,skin.wood)
   }
  })
 }
}
function throughArch(o,a,z,k,h,i){
 const at=alignment(o,0)
 piece(o,'jiaTruss'+i+'-'+k,b=>{
  const arch=(u,v=0,d=0)=>at(mix(a,z,u),k,h*(1-(1-2*u)**2)-1.83+v,1.297+d)
  for(let l=0;l<2;l++){
   let x=l*1.354
   let nodes=Array.from({length:15},(_,j)=>arch(j/14,0,x))
   chain(b,nodes,l?dark:chestnut,.391,6,skin.wood)
   chain(b,Array.from({length:15},(_,j)=>arch(j/14,.428,x)),l?bronze:straw,.126)
  }
  for(let j=1;j<14;j++){
   let u=j/14,p=arch(u),q=arch(u,0,1.421),s=mix(a,z,u)
   if(j%2===1){
    beam(b,p,at(s,k,-1.434,1.297),.136,umber,.161,6,skin.wood)
    beam(b,q,at(s,k,-1.434,2.64),.152,timber,.168)
    beam(b,at(s,k,-1.196,3.255),at(s,k,-1.196,-3.68),.337,dark,.409,4)
    beam(b,at(s,k,-4.862,-.965),at(s,k,-1.139,2.47),.316,timber,.193)
    for(let v of [-1,1]){
     beam(b,arch(u,-1.242),arch(u+v*.055),.114,dark,.167)
     beam(b,arch(u,-1.374),arch(u,.551),.213,j===7?bronze:umber,.206)
    }
   }
   beam(b,arch(u,0,-.447),arch(u,0,1.878),.169,straw,.166)
   if(j%4===3){
    let p=arch(u,-1.237,-.419)
    b.lantern(...p,'#e35326',1.089)
   }
  }
  for(let s of [a,z]){
   let p=at(s,k,-1.571,1.914)
   b.clad(skin.brick,p[0],p[1]-5.39,p[2],2.34,7.19,2.391,rock,.74,.886)
   beam(b,at(s,k,-2.423,-2.376),p,.441,timber)
  }
 })
}

export function jianBridge(o){
 const cut=o.t.spans[0]
 suspension(o)
 lattice(o,'m',0,[131,157,192,234,272,326,361,401,441,484,536,587,641,695,749,807,861,912,959,996,1032,1061])
 lattice(o,'x',1,[404,462,522,575,cut.s-2.859])
 lattice(o,'y',1,[cut.e+2.859,742,807,877,941,997,1055])
 for(let [i,a,b,k,h] of [[0,267,327,-1,9.71],[1,265,317,1,9.32],[2,475,537,-1,11.45],[3,529,589,-1,10.72],[4,598,646,1,7.779],[5,883,949,-1,11.737]])throughArch(o,a,b,k,h,i)
}

// The double bevel keeps a light edge on the blade looking both ways.
// Interlaced diamonds are inlaid along the medial rib. The cutwater
// beneath the pommel also carries the outboard cable anchorage.
function shaft(b){
 b.pole(0,0,-4.213,6.136,1.088,rock,.758,8,skin.wall)
 b.pole(0,0,1.775,.816,.849,green,.671,8,skin.lintel)
 b.pole(0,0,2.477,4.758,.558,tar,.648,9,skin.wood)
 for(let j=0;j<7;j++){
  let y=2.731+j*.584
  b.pole(0,0,y,j===0?.284:.118,.689,j===0||j===6?bronze:'#8c6b3c',.682,9)
 }
 for(let k of [-1,1]){
  const q=(x,y,r)=>[x*k,y,0,r]
  carved(b,[q(0,6.949,.462),q(.881,7.032,.323),q(1.849,7.426,.214),q(2.13,7.992,.189),q(1.953,8.337,.185),q(1.771,8.118,.061)],bronze,.261,8,4)
  carved(b,[q(.13,7.284,.287),q(.844,7.479,.196),q(1.236,7.92,.129),q(1.416,8.171,.039)],green,.194,6,4)
  let point=(x,y,z)=>[x*k,y,z]
  for(let d of [-1,1]){
   let blade=(x,y,z)=>point(x,y,z*d)
   let parts=[
    [7.21,1.053,.492],[8.356,.912,.471],[10.702,.853,.431],[15.824,.624,.346],
    [17.729,.443,.282],[19.116,.233,.176],[20.256,.026,.012]
   ]
   for(let j=1;j<parts.length;j++){
    let [y0,x0,z0]=parts[j-1],[y1,x1,z1]=parts[j]
    let outer0=blade(x0,y0,0),outer1=blade(x1,y1,0)
    let rim0=blade(.773*x0,y0,z0*.476),rim1=blade(.773*x1,y1,z1*.476)
    b.quad(blade(0,y0,z0),rim0,rim1,blade(0,y1,z1),k>0?'#216157':'#527369',1,skin.rock)
    b.quad(rim0,outer0,outer1,rim1,k>0?'#efc07b':'#ffecb9')
   }
   for(let j=0;j<7;j++){
    let y=8.38+j*1.441,x=.374-j*.034
    let v=(a,h)=>blade(a*x,y+h,.52-.0227*(y+h-8.38)-.069*a)
    b.quad(v(0,-.616),v(1,0),v(0,.628),v(.524,0),j%2===0?bronze:silk)
   }
   for(let i=0;i<2;i++){
    let x=(1.76-i*.168)*k,z=.282*d
    let y=6.214+.131*i
    beam(b,[x,y,z],[x,7.44,0],.031,straw)
    b.pole(x,z,y-.074,.264,.144,bronze,.114,7)
    b.pole(x,z,y-1.936+i*.464,1.946-i*.464,.112,red,.052,7)
   }
  }
 }
 for(let k of [-1,1])jewel(b,0,6.961,.534*k,.392,.328,.202,'#619581',8,5)
}
export function gateBladeModels(make,id){
 if(id!==6)return
 make('jianSpar',shaft)
 make('jianTie',b=>{
  b.clad(skin.wood,0,-2.335,0,.517,6.27,.538,umber)
  b.prism(0,3.768,0,.677,.325,.679,patina)
  for(let i=0;i<3;i++)b.prism(0,3.342+i*.163,0,.551,.074,.551,bronze)
  b.pole(0,0,4.073,.821,.312,straw,.048,5)
 })
}
function suspension(o){
 let {t,at}=o,sample=alignment(o,1)
 let plan=[[[456,.211],[505,.836],[562,.218],[604,.894]],[[691,.967],[784,.21],[866,.792],[966,.221]]]
 for(let [i,bays] of plan.entries()){
  for(let [s,scale] of bays){
   for(let k of [-1,1]){
    let q=t.sample(s,0,0,{},1)
    let off=(k<0?q.left:q.rightEdge)+(scale>.5?2.283:1.529)
    let u=t.sample(s,k*off,0,{},1)
    if(scale>.5)at('jianSpar',u,-q.heading-.152*k,scale)
    else at('jianTie',u,-q.heading)
   }
  }
  piece(o,'swayCable'+i,b=>{
   for(let k of [-1,1]){
    for(let [s,m] of bays){
     let outer=m>.5?2.283:1.529
     beam(b,sample(s,k,-1.461,-3.772),sample(s,k,-1.475,outer+.946),.437,umber,.467,6,skin.wood)
     beam(b,sample(s,k,-1.294,outer),sample(s,k,-5.045,-1.584),.322,timber,.297)
     if(m>.5){
      for(let side of [-1,1]){
       let d=s+side*8
       beam(b,sample(s,k,m*3.112,outer),sample(d,k,-.529,1.858),.255,patina,.21,6)
       beam(b,sample(d,k,-.576,2.346),sample(d,k,-.676,-2.22),.209,dark)
      }
     }
    }
    for(let j=1;j<bays.length;j++){
     let [a,ma]=bays[j-1],[z,mz]=bays[j]
     let h0=ma>.5?ma*6.87:3.792,h1=mz>.5?mz*6.87:3.792
     let width=(u)=>mix(ma>.5?2.283:1.529,mz>.5?2.283:1.529,u)
     let sag=(u)=>mix(h0,h1,u)-sin(PI*u)*2.656
     let xyz=(u,x=0,h=0)=>sample(mix(a,z,u),k,sag(u)+h,width(u)+x)
     let n=Math.round((z-a)*.672/3.414)
     chain(b,Array.from({length:n+1},(_,i)=>xyz(i/n)),dark,.117,5)
     chain(b,Array.from({length:n+1},(_,i)=>xyz(i/n,.059,.16)),straw,.066,4)
     for(let i=1;i<n;i++){
      let u=i/n
      let q=sample(mix(a,z,u),k,-.664,width(u))
      beam(b,q,xyz(u),.047,dark,.074,4)
      beam(b,xyz(u,0,-.427),xyz(u,0,.19),.096,i%3===1?red:bronze,.096,6)
      beam(b,q,sample(mix(a,z,u),k,-.691,-.712),.174,umber)
     }
    }
   }
  })
 }
}
