import {PI,TAU} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {story} from '../gates.js'
import {beam,chain,jewel,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {buildPart,coord} from './movingPart.js'
import {local} from '../portals.js'
import {vaultedRoad} from './jadeSpan.js'
const {sin,cos,min,max,sqrt,abs,pow}=Math
const both=[-1,1],red='#b84324',lacquer='#922a1c',walnut='#461d15',beamRed='#75351e',ink='#25212c',iron='#504143',stone='#8b7770',clay='#ac8a70',pale='#cfb698',tile='#234447',grey='#52535a',jade='#26595a',gold='#d79a49',light='#ffdf96',lamp='#ff9538'

// A gate through the city wall. All outside courses follow the top road
// and the intrados stays level over the low return through the same wall.
function waterGate(o){
 const {t}=o,at=s=>t.sample(s)
 const centre=6704,half=19.9,offset=10.033
 const colour=[clay,stone,'#aa8976','#988579','#ab8e7a']
 const row=(s,x,y)=>{
  const p=at(s)
  return [p.x+x*p.right,y,p.z+x*p.sin]
 }
 const arch=(u,k,d=0,g=0)=>{
  const a=PI*u
  let s=centre-(half+d)*cos(a)
  return row(s,k*(offset+g),3.874+(9.74+d)*sin(a))
 }
 piece(o,'westFloodway',b=>{
  let N=39
  for(let i=0;i<N;i++){
   let u=i/N,v=(i+1)/N
   let mid=i===19
   let ash=colour[(i*7)%5],deep=mid?1.652:.993
   let a=arch(u,-1),q=arch(v,-1),x=arch(u,1),z=arch(v,1)
   b.quad(a,q,z,x,i%2?stone:clay,.623,skin.brick,[0,0,.41,0,.41,5,0,5])
   for(let k of both){
    let h=mid?.627:i%2?.264:.171
    let A=arch(u,k,0,h),B=arch(v,k,0,h),C=arch(v,k,deep,h),D=arch(u,k,deep,h)
    b.quad(A,B,C,D,mid?gold:ash,mid?1.146:1.017,skin.wall)
    b.quad(A,B,arch(v,k,0,0),arch(u,k,0,0),iron,.691)
    b.quad(A,D,arch(u,k,deep,0),arch(u,k),grey,.815)
    b.quad(B,C,arch(v,k,deep,0),arch(v,k),grey,.801)
    b.quad(C,D,arch(u,k,deep,0),arch(v,k,deep,0),pale,.981)
    beam(b,arch(u,k,.331,h+.035),arch(v,k,.331,h+.035),.067,mid?gold:pale,.067,5)
    beam(b,arch(u,k,.911,.22),arch(v,k,.911,.22),.133,iron,.126,4)
   }
   if(i<4||i>N-6)continue
   for(let l of [0,1]){
    let sx=l?.317:-.317
    let L=arch(u,sx),M=arch(v,sx)
    beam(b,L,M,.117,grey,.123,5)
   }
  }
  for(let k of both){
   const lo=centre-66,hi=centre+67
   const cap=(s,level,x=0)=>{
    let p=at(s);return row(s,k*(offset+x),p.y+k*p.width*p.bank+level)
   }
   for(let i=0;i<133;i++){
    let s=lo+i,h=s+1
    const bott=d=>{
     let norm=(d-centre)/half
     return row(d,k*offset,abs(norm)>1?-4.717:3.86+9.74*sqrt(max(0,1-norm*norm)))
    }
    let p=bott(s),q=bott(h)
    const top1=cap(s,-.918),top2=cap(h,-.918)
    b.quad(p,q,top2,top1,stone,.911,skin.brick,[s*.266,p[1]*.271,h*.266,q[1]*.271,h*.266,top2[1]*.271,s*.266,top1[1]*.271])
    for(let [a,d,x,c] of [[-.217,-1.242,-.203,lacquer],[-1.242,-1.467,.364,gold],[-1.467,-2.116,.153,clay],[-2.116,-2.311,.297,jade]]){
     b.quad(cap(s,a,x),cap(h,a,x),cap(h,d,x),cap(s,d,x),c,1,skin.wall)
     b.quad(cap(s,d,x),cap(h,d,x),cap(h,d,-.261),cap(s,d,-.261),ink,.919)
    }
   }
   for(let a of [lo,hi]){
    let p=at(a)
    b.quad(row(a,-offset,-6),row(a,offset,-6),row(a,offset,p.y-1.067),row(a,-offset,p.y-1.067),stone,.783,skin.brick,[0,0,6,0,6,4,0,4])
   }
   for(let u of [-62,-46,-29,29,46,62]){
    let a=centre+u,p=at(a),q=cap(a,-.78,.124),base=row(a,k*(offset+.124),-5.392)
    let D=1.274
    beam(b,base,q,D,clay,D*.787,8,skin.brick)
    for(let h of [2.481,5.413,p.y-4.34]){
     let x=row(a,k*(offset+.124),h),y=row(a,k*(offset+.124),h+.374)
     beam(b,x,y,D*1.181,pale,D*1.26,8,skin.wall)
    }
   }
   for(let sign of both){
    let s=centre+sign*half
    let lo=row(s,k*offset,-5.416),hi=row(s,k*offset,3.987)
    let edge=(a,y)=>row(s+a*sign,k*offset,y)
    b.quad(lo,hi,edge(.971,3.987),edge(.971,-5.416),clay,1)
    beam(b,edge(.527,-5.5),edge(.527,4.093),.731,grey,.527,7,skin.wall)
    beam(b,edge(.527,3.714),edge(.527,4.336),.84,pale,.931,7)
    if(k<0)b.quad(lo,row(s,offset,-5.4),row(s,offset,4.021),hi,stone,.741,skin.brick,[0,0,6,0,6,3,0,3])
    const sock=arch(sign>0?.686:.314,k,1.541,.34)
    const mount=arch(sign>0?.686:.314,k,1.541,2.039)
    beam(b,sock,mount,.119,lacquer,.118,6)
    b.lantern(mount[0],mount[1]-1.44,mount[2],lamp,2.032)
    o.lights.push({x:mount[0],y:mount[1]-1.44,z:mount[2]})
   }
  }
  for(let l of [-.927,-.643,0,.643,.927]){
   let p=arch(.5,l),h=l===0?2.473:1.739
   b.lantern(p[0],p[1]-1.49,p[2],lamp,h)
   o.lights.push({x:p[0],y:p[1]-1.49,z:p[2]})
  }
 })
}

// Each long span uses three sets of interlocking chords with projecting
// transverse bearers. The centre has enough daylight for the return road,
// dragon prows and their oars, including the diagonal underpass.
function flyBridge(o,left,right,rise,large=false){
 const {t}=o,n=large?12:6
 piece(o,'flyingArch'+left,b=>{
  const point=(u,l,v)=>{
   const p=t.sample(mix(left,right,u))
   let x=p.width*l
   return [p.x+p.right*x,p.y+p.bank*x+v,p.z+p.sin*x]
  }
  const h=(u,j=0)=>-1.789-rise*pow(abs(u*2-1),1.894)+j
  const r=large?.511:.322
  for(let i=0;i<=n*2;i++){
   let u=i/(n*2),w=h(u)
   const a=(x,v)=>point(u,x,v)
   const at=x=>a(x,w)
   if(i%2===0){
    beam(b,at(-1.156),at(1.156),r,beamRed,r,8,skin.wood)
    beam(b,a(-1.048,-1.397),a(1.048,-1.397),r*.762,walnut,r*.762,6)
   }
   for(let k of both){
    let v=(i+1)/(n*2),P=(x,y)=>a(x*k,y),L=(x,y)=>point(v,k*x,y)
    if(i<2*n){
     beam(b,P(1.014,-1.737),L(1.014,-1.737),.347,red,.344,7,skin.wood)
     beam(b,P(1.025,-1.326),L(1.025,-1.326),.077,gold,.077,5)
     beam(b,P(.769,w-.473),L(.769,h(v,-.473)),r,lacquer,r,7,skin.wood)
     beam(b,P(.653,w),L(.653,h(v)),r*.63,beamRed,r*.63,6)
     beam(b,P(.354,w-.401),L(.354,h(v,-.401)),r*.89,beamRed,r*.89,5,skin.wood)
    }
    if(i<n*2-1){
     let v=(i+2)/(n*2),side=i%2?.961:.853
     beam(b,P(side,w-.139),point(v,side*k,h(v,-.139)),r*.891,red,r*.831,7,skin.wood)
     beam(b,P(.216,w+.13),point(v,.216*k,h(v,.13)),r*.92,beamRed,r*.89,6)
    }
    if(i%2===0){
     beam(b,P(1.078,w),P(1.158,w),r*1.043,gold,r*1.013,8)
     for(let x of [.937,.563])beam(b,P(x,w),P(x,-1.27),.281,red,.214,6,skin.wood)
     if(i!==n)beam(b,P(.884,w-.421),P(.522,-1.28),.236,walnut,.194,7)
    }
    if(i<n*2&&abs(u-.5)>.17){
     beam(b,P(.941,w),L(.941,-1.61),.166,beamRed,.142,5)
     beam(b,P(.933,-1.61),L(.933,h(v)),.146,red,.162,5)
    }
    if(i===0||i===n*2){
     for(let x of [.474,.889]){
      let v=P(x,w+.653),low=[v[0],-6.3,v[2]]
      let col=large?.793:.483
      beam(b,low,v,col*1.441,stone,col,8,skin.brick)
      const ring=(height,m,d,c)=>{
       beam(b,[v[0],height,v[2]],[v[0],height+d,v[2]],col*m,c,col*(m+.138),8,skin.wall)
      }
      ring(v[1]-1.25,1.267,.432,jade)
      ring(v[1]-1.782,1.433,.484,clay)
      ring(.311,1.593,.517,pale)
     }
    }
   }
  }
  for(let u of left===1791.3?[1/3,2/3]:[.5])for(let l of [-.783,-.394,0,.394,.783]){
   let v=point(u,l,h(u)-(u===.5?2.741:1.763))
   b.lantern(...v,lamp,u===.5?2.293:1.844)
   o.lights.push({x:v[0],y:v[1],z:v[2]})
  }
 })
}
export function canals(o){
 if(o.t.id!==1)return
 waterGate(o)
 flyBridge(o,1791.3,1861.3,12.036,true)
 vaultedRoad(o,0,6480,6638,5,4.639,2)
 vaultedRoad(o,0,6771,6969,7,4.413,2)
 vaultedRoad(o,0,6969,7148,6,2.187,0)
 vaultedRoad(o,0,7148,7289,4,5.96,0)
 for(let [a,z,r,f] of [[7289,7330,9.44],[7330,7378,11.21],[7378,7478,15.942,true],[7478,7522,11.54],[7522,7569,8.61]])flyBridge(o,a,z,r,f)
 vaultedRoad(o,0,7569,7711,4,5.671,2)
 vaultedRoad(o,0,8047,8332,8,5.461,2)
 vaultedRoad(o,0,8332,8641,9,4.682,2)
}

