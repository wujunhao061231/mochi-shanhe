import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {mix,rng,smooth,clamp} from '../data.js'
import {beam,chain,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {songPaint} from './royalTile.js'
const {min,max,abs,ceil,floor,sin,cos}=Math
const {rock,stone,stoneLip,wood,blue,ebony,teal,roof,gold}=songPaint
const beds=['#9a7b6b','#996f57','#b49274','#a7816c','#a6846d']
const green=['#64734c','#666043','#686246','#474e36','#716446']

// The footway is cut to the fork rather than projected along the
// viaduct above it. Both edges stop short of the approaching carriageway.
const runs=[
 [0,111,455,1,14],[0,156,463,-1,13],[0,459,798,1,14],[0,767,1068,-1,13],
 [0,1102,1334,-1,13],[0,2142,2439,1,14],[0,2237,2429,-1,8,1],
 [0,2507,3076,-1,14],[0,2544,2977,1,8,1],[0,2977,3113,1,14],
 [2,2493,3064,1,13],[2,2563,3038,-1,13],
 [0,4506,4949,1,17],[0,4714,5021,-1,13],[3,4652,4931,-1,14],
 [3,4685,5002,1,7,1],[0,5842,6114,-1,13],[0,6047,6338,1,17],
 [4,6049,6342,-1,15],[4,6039,6383,1,13],[0,6427,6576,-1,14]
]
function pave(o,lane,a,z,k,reach,grass){
 const {t}=o
 const pieces=ceil((z-a)/92),R=rng(a*42.51+k+lane*982)
 const measure=(s)=>{
  const p=t.sample(s,0,0,{},lane)
  let rim=edge(p,k)
  let w=reach*(.22+.78*smooth(min(s-a,z-s),0,12))
  if(rim>p.width+1.13)w=0
  while(w>1){
   let c=t.sample(s,k*(rim+w*.5),0,{},lane)
   if(o.clear.rim(c,w*.504+1.697,lane))break
   w-=.944
  }
  const at=(x,h)=>{
   let r=k*(rim+x)
   return [p.x+r*p.right,p.y+k*p.bank*(rim+min(x,1.621))-.251+h,p.z+r*p.sin]
  }
  return {w,p,rim,at,W:clamp(w/5.37)}
 }
 const sections=Array.from({length:pieces+1},(_,j)=>mix(a,z,j/pieces))
 for(let j=0;j<pieces;j++){
  let l=sections[j],r=sections[j+1],n=ceil((r-l)/2.451)
  piece(o,'cityQuay'+a+'_'+k+'_'+j,b=>{
   let A=measure(l)
   for(let i=1;i<=n;i++){
    const B=measure(mix(l,r,i/n))
    if(A.w>1.523&&B.w>1.523){
     const a=(x,y)=>A.at(x*A.W,y),g=(x,y)=>B.at(x*B.W,y)
     const quad=(x,y,v,h,c,slot,u=1,d=.953)=>b.quad(a(x,y),g(x,y),g(v,h),a(v,h),c,d,slot,[0,0,.811,0,.811,u,0,u])
     quad(.123,-8.233,.123,.128,rock,skin.brick,2.938)
     quad(.123,.128,.562,.128,stoneLip,skin.wall,.176)
     quad(.562,.128,.562,.039,wood,skin.wood,.11)
     quad(.562,.039,.908,.049,rock,skin.rail,.142)
     quad(.908,.049,.933,.155,stone,skin.wall,.104)
     quad(.933,.155,1.242,.155,stoneLip,skin.wall,.144)
     quad(1.242,.148,3.114,.104,beds[i%5],skin.wall,.739)
     quad(3.114,.104,3.431,.137,rock,skin.rail,.14)
     quad(3.431,.137,5.332,.113,grass?green[i%5]:beds[(i+j)%5],grass?skin.rock:skin.brick,.849)
     let p=A.at(A.w,.04),q=B.at(B.w,.04)
     b.quad(a(5.332,.113),g(5.332,.113),q,p,grass?green[(i+j)%5]:beds[(j+2)%5],.871+.108*R(),grass?skin.rock:skin.brick,[0,0,.381,0,.381,.551,0,.551])
     b.quad(p,q,B.at(B.w,-10.318),A.at(A.w,-10.318),rock,.91,skin.brick)
     if(i%2)beam(b,a(1.226,.15),a(3.32,.123),.025,'#62554a',.026,4)
     if(i%5===1)for(let j=1;j<5;j++){
      const at=(v)=>a(v,.063).map((p,m)=>mix(p,g(v,.063)[m],j*.074+.357))
      beam(b,at(.582),at(.912),.032,ebony,.031,4)
     }
     if(grass&&A.w>5.37&&i%2===0){
      for(let j=0;j<11;j++){
       let x=3.78+R()*.997
       let v=R(),root=a(x,.111).map((p,k)=>mix(p,g(x,.111)[k],v))
       for(let m=0;m<4;m++){
        let dx=R()*.44-.23,dz=R()*.44-.23,h=.092+.294*R(),[x,y,z]=root
        b.quad(root,[x+.111,y,z+.088],[x+dx*.68,y+.62*h,z+.611*dz],[x+dx,y+h,z+dz],green[(j+m)%5],.96+.327*R())
       }
      }
     }
    }
    A=B
   }
  })
 }
}
export function cityCurb(o){
 if(o.t.id!==1)return
 for(let args of runs)pave(o,...args)
}
