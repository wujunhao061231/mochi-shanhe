import {PI,TAU} from '../util.js'
import {rng,mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved} from './toolkit.js'
import {local} from '../portals.js'
const {abs,min,max,sin,cos,pow}=Math
const bark='#2d242c',wood='#554034'
const dusk=['#18212a','#212e35','#233f3b','#33564b','#667854','#868555']
const azalea=['#341f2b','#501b2f','#7d283c','#b93d51','#d86e79','#eaa9a1']

import {leaves,spear} from './saplings.js'
// The same folded elliptical leaves meet stone, pine and rhododendron
// along the exposed edge. Individual lobes are culled beyond the verge.
export function wuGrove(make,id){
 if(id!==7)return
 for(let j=0;j<6;j++)make('tree_wu'+j,b=>{
  const R=rng(76171+j*1781),flower=j>3
  const paint=flower?azalea:dusk
  b.river=true
  b.shadeFans=[]
  const dye=[paint[0],paint[1],paint[2],paint[3],paint[4]]
  function tuft(p,r,az){
   let [x,y,z]=p
   const h=r*(flower?.626:.317)
   leaves(b,R,p,r*.992,h,az,dye,0,0)
   for(let i=0;i<4;i++){
    const a=az+i*2.3666,dx=x+r*cos(a)*.656,dz=z+r*sin(a)*.594
    const dy=y+(.082+(i%2)*.231)*h
    leaves(b,R,[dx,dy,dz],(.46+.415*R())*r,h*(.69+.346*R()),a,dye,i%2,0)
    b.detail=true
    for(let n=0;n<6;n++){
     const ang=a+.516*n-.847
     const X=dx+.461*r*cos(ang),Z=dz+.469*r*sin(ang),Y=dy+h*(R()*.68+.096)
     const line=flower?.25:.469
     spear(b,X,Y,Z,ang,r*line,h*(R()-.441),flower?.384:.213,flower&&n%3===0?dusk[3]:paint[1+n%5],1.048)
     if(flower&&n<4){
      const w=.119*r
      for(let j=0;j<5;j++){
       let u=j*TAU/5+.18*n
       const end=(a,k)=>[X+k*w*cos(a),Y+k*w*(.47+cos(a)*.83),Z+k*w*sin(a)]
       const l=end(u,.917+.42*R())
       b.quad([X,Y,Z],end(u-.648,.831),l,end(u+.67,.819),paint[3+(n+i)%3],.813+.47*R(),42)
      }
     }
    }
    b.detail=false
   }
  }
  const curves=[
   [[0,-1.37,0,.651],[0,.28,0,.47],[-.63,2.41,-.142,.436],[-.47,2.87,.049,.322],[.72,3.41,.239,.241],[.94,4.019,.138,.2],[1.046,5.13,-.26,.138],[2.11,5.81,-.3,.04]],
   [[0,-1.94,0,.877],[0,.61,0,.549],[1.036,1.216,.44,.437],[2.114,1.15,.13,.34],[3.446,1.58,.317,.264],[4.733,2.56,.217,.21],[4.98,2.969,-.05,.142],[4.631,3.821,-.201,.09]],
   [[0,-2.19,0,.746],[0,.71,.06,.469],[.731,1.946,.135,.371],[.274,3.49,.09,.306],[.112,4.218,-.07,.216],[.519,5.291,-.27,.18],[.74,6.373,-.27,.125],[1.39,7.79,-.443,.036]],
   [[0,-1.67,0,.446],[0,.37,0,.376],[-.25,1.35,.26,.308],[.058,1.819,.35,.218],[1.12,2.816,.32,.149],[1.489,3.637,.301,.115],[1.372,4.239,.119,.097],[1.754,4.927,-.05,.061]]]
  let limbs=curves[flower?j===4?0:3:j]
  chain(b,limbs,bark,.121,8,skin.wood)
  for(let i=0;i<5;i++){
   let a=TAU*i/5,x=1.616*cos(a),z=1.411*sin(a)
   chain(b,[[0,.643,0,.264],[.418*x,.061,.497*z,.18],[.586*x,-.184,.821*z,.131],[x,-.37,z,.023]],wood,.123,5)
  }
  for(let i=2;i<limbs.length;i++){
   let [x,y,z,r]=limbs[i],a=i*2.867+1.56*j,rr=(.663+.667*R())*r/.464
   const w=(flower?2.43:4.12)*(.706+rr*.691)*(.54+R()*.596)
   const c=cos(a),s=sin(a)
   let h=flower?1.21:.413
   const q=[x+w*(c+.246),y+h+.761*R(),z+w*.874*s]
   const middle=[mix(x,q[0],.56),y+.313+.187*R(),mix(z,q[2],.392)]
   chain(b,[[x,y,z,min(.196,r)],[...middle,r*.526],[...q,.04]],bark,.067,6,skin.wood)
   tuft(q,min(2.977,.879+.461*w),a)
   for(let k of [-1,1]){
    let m=[middle[0]+k*.972*s+.572,middle[1]+h*.711+.272,middle[2]-1.432*c*k+.534*s]
    beam(b,middle,m,.073,wood,.029,5)
    if(k<0||flower)tuft(m,.854+.286*w,a+k*.792)
   }
  }
  tuft(limbs[7],2.641,.514)
 })
}

export function ledges(o){
 const {t,at,clear,terrain}=o
 function summit(p,w,top,k=1,yaw=0,d=.834,tree=0,kind=0){
  const r=max(w,w*d)
  if(!clear.rim(p,r*1.583+.353))return
  // Anchor the column below the lower toe of its footprint, including
  // the outside of the bend where the ground may fall away very quickly.
  let h=terrain.at(p.x,p.z),low=h
  if(top<h+.28)return
  for(let i=0;i<9;i++){
   let a=i*TAU/9
   low=min(low,terrain.at(p.x+.787*r*cos(a),p.z+.789*r*sin(a)))
  }
  let bottom=max(-13,min(low-5.73,h-max(5.21,w*.852)))
  let height=top-bottom
  if(height<1.5)return
  if(height>w*11.66){
   const joint=top-w*8.917
   at('wuling3',{...p,y:bottom},yaw+.161,1.041*w,joint-bottom+w*1.572,w*d*1.06)
   bottom=joint;height=top-bottom
  }
  at('wuling'+k,{...p,y:bottom},yaw,w,height,w*d)
  let q={...p,y:top}
  if(tree)at('tree_wu'+kind,{...q,y:top-.153},yaw+.491,tree,tree*.931,tree)
  return q
 }
 function outcrop(s,x,w,h,kind=0,f=0,n=3,m=1.47,profile=.811){
  let q=t.sample(s,x,0,{},f),p=t.sample(s,0,0,{},f),k=Math.sign(x),high=p.y+h
  let R=rng(Math.floor(s*27.46+x*761+f*123)),yaw=R()*TAU
  let a=summit(q,w,high,kind,yaw,profile,m,Math.floor(R()*4))
  if(!a)return
  for(let i=0;i<n;i++){
   const shift=(i%2?1:-1)*w*(.644+.619*(i>>1)+R()*.607)
   let side=x+w*(R()-.214)*k,r=w*(.377+R()*.31)
   let flank=local(q,side-x,0,shift)
   let top=high-w*(.492+R()*1.662)-.517*abs(shift)
   summit(flank,r,top,Math.floor(R()*5),yaw+.523*R(),profile,R()<.67?m*(.567+.283*R()):0,Math.floor(R()*4))
  }
  return a
 }
 for(let j=0;j<6;j++)o.model['tree_wu'+j].reach=228
 o.summit=summit
 o.group=outcrop
}

