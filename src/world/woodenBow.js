import {skin} from '../craft.js'
import {TAU,PI} from '../util.js'
import {mix,rng,smooth} from '../data.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {crown} from './skyPavilion.js'
import {light,brass,teal,jade,oak,shadow,slate,verm,silver,windBell} from './starGate.js'

const both=[-1,1],ebony='#443033',cedar='#653923',pine='#95613f',paint='#943c2f',gilt='#c79e62',stone='#8a8080',roof='#334044',lime='#c5b9a7'
const {sin,cos,abs,max,min}=Math
// Stepped timber arches have their own footings below the crest of
// the upper path. Seen at a shallow angle from the low wet road.
function stand(b){
 b.clad(skin.brick,0,-4.61,0,19.094,4.369,7.249,stone,1,.802)
 b.clad(skin.rail,0,-3.348,0,18.681,.691,7.452,lime)
 b.clad(skin.lintel,0,-.889,0,18.519,.91,7.442,teal)
 for(let k of both){
  for(let d of both){
   let x=6.911*k,z=2.447*d
   b.pole(x,z,-.347,12.984,.656,cedar,.514,8,skin.wood)
   for(let y of [.617,1.728,7.79,11.42])b.pole(x,z,y,.359,.838,y<1?jade:gilt,.829,8)
   beam(b,[x,.527,z],[x,8.017,-z],.367,pine,.449,6,skin.wood)
   beam(b,[x,2.149,z],[-x,11.354,z],.467,ebony,.378,6,skin.wood)
   for(let i=0;i<4;i++)b.clad(skin.wood,x,9.695+i*.702,z,1.756+i*1.339,.852,1.751,i%2?cedar:paint)
  }
  for(let h of [3.017,9.396,12.083])b.clad(skin.lintel,0,h,k*2.522,19.351,.603,1.47,h>11?paint:pine)
 }
}
function openTower(b){
 // The half-open side towers let a driver on the top road look out through
 // a pair of moon windows and see the fall that feeds the road below.
 b.clad(skin.wood,0,-1.623,0,10.713,1.202,11.927,cedar)
 b.clad(skin.lintel,0,-.752,0,11.216,.762,12.551,teal)
 b.clad(skin.wood,0,-.206,0,11.284,.352,12.612,pine)
 for(let k of both){
  beam(b,[-10.617,-9.478,k*4.612],[4.466,-1.348,k*4.612],.521,ebony,.613,7,skin.wood)
  beam(b,[-10.617,-7.487,k*4.612],[-2.41,-1.517,k*4.612],.419,cedar,.415,6)
  b.clad(skin.wood,-2.671,-2.166,k*4.611,17.814,1.175,1.517,cedar)
  for(let d of both){
   let x=4.073*d,z=4.246*k
   b.pole(x,z,0,8.811,.436,paint,.313,9,skin.wood)
   for(let y of [.28,.649,5.941,6.399])b.pole(x,z,y,.164,.521,gilt,.514,8)
   for(let j=0;j<4;j++){
    b.clad(skin.lintel,x,6.661+.272*j,z,j%2?1.121:1.951+j*.794,.394,j%2?1.383+j*.982:1.214,j%2?jade:verm)
   }
   b.lantern(x*1.12,4.863,z*1.117,'#eca557',1.932)
   windBell(b,5.745*d,5.619,5.745*k,1.985)
  }
  let z=k*4.269
  for(let [y,w,c] of [[.646,.155,cedar],[1.427,.175,paint],[7.031,.278,pine],[7.534,.179,light]])beam(b,[-4.487,y,z],[4.418,y,z],w,c,w,6)
  for(let j of [-3,-2,-1,0,1,2,3])beam(b,[j,.124,z],[j,1.476,z],.137,teal,.108)
  ovalArc(b,0,4.167,z,2.61,2.645,teal,.227,0,TAU,29)
  ovalArc(b,0,4.167,z+.174*k,2.724,2.769,light,.088,0,TAU,32)
  for(let d of both){
   for(let x of [2.884,3.35])beam(b,[x*d,1.507,z],[x*d,6.963,z],.091,gilt)
   for(let y of [2.716,4.173,5.62])beam(b,[2.513*d,y,z],[4.022*d,y,z],.12,pine)
  }
 }
 for(let x of [-4.11,4.11])for(let y of [.43,1.446,7.247])
  beam(b,[x,y,-4.282],[x,y,4.282],.181,paint,.19,6)
 b.clad(skin.wood,0,7.735,0,10.296,.734,10.296,ebony)
 crown(b,8.461,9.612,4.78,4,roof,brass)
}
export function bowModels(make,id){
 if(id!==7)return
 make('highCasing',stand)
 make('highBalcony',openTower)
}
export function bowBridge(o){
 const {t,at,terrain}=o,R=rng(29610)
 const sills=[3429,3481,3541,3614,3685,3751,3814,3868]
 for(let [j,s] of sills.entries()){
  let p=t.sample(s)
  const bed=max(-13,terrain.at(p.x,p.z)-8)
  p.y-=14.32
  let yaw=-p.heading
  if(bed<p.y-1.1&&!terrain.below(p)){
   let w=11.926+R()*1.412,d=9.961+R()*2.417
   at('wuling3',{...p,y:bed},yaw,w,p.y-bed,d)
   at('highCasing',p,yaw)
  }
  if(j===2||j===3||j===4){
   let side=j===3?-1:1
   let a=t.sample(s,side*16.239)
   a.y-=.26+side*5.44*a.bank
   at('highBalcony',a,yaw+(side<0?PI:0),.996)
  }
 }
 for(let seg=0;seg<sills.length-1;seg++){
  const start=sills[seg],end=sills[seg+1]
  piece(o,'cloudArch'+seg,b=>{
   const pt=(u,k,x,h)=>{
    const s=mix(start,end,u),p=t.sample(s),a=t.sample(s,k*(min(k<0?p.left:p.rightEdge,10)-x))
    return [a.x,a.y-h,a.z]
   }
   const bend=u=>2.422+11.211*(1-4*u*(1-u))**1.153
   const N=14
   for(let k of both){
    for(let i=0;i<N;i++){
     let a=i/N,q=a+1/N
     for(let [x,h,w,c] of [[.438,1.412,.562,cedar],[.448,2.38,.31,paint],[.609,2.759,.16,gilt]]){
      beam(b,pt(a,k,x,h),pt(q,k,x,h),w,c,w,6,skin.wood)
     }
     for(let x of [1.154,3.547,6.833]){
      for(let j=0;j<2;j++){
       let d=j*1.291,r=.531-j*.113
       const link=(u,y)=>pt(u,k,x,bend(u)+y)
       beam(b,link(a,d),link(q,d),r,j?paint:cedar,r,7,skin.wood)
       if(i&&j===0)beam(b,link(a,.61),pt(a,k,x,1.141),.374,cedar,.316,6,skin.wood)
       if(j===0&&abs(i-7)>1){
        let u=i<7?a:q,v=i<7?q:a
        beam(b,pt(u,k,x,1.407),link(v,.561),.286,pine,.253,5,skin.wood)
       }
       if(j===1&&i%2===0)beam(b,link(a,.854),pt(a,0,0,bend(a)+.854),.351,ebony,.367,6)
      }
     }
     if(i%2===0){
      const y=bend(a)
      beam(b,pt(a,k,2.731,y+.679),pt(a,k,-.831,1.157),.339,paint,.247,6)
      beam(b,pt(a,k,-.466,1.438),pt(a,0,0,1.438),.465,cedar,.41,6)
     }
    }
   }
  })
 }
}
