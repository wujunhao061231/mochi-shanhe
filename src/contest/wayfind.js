import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {gap,scale} from './brushwork.js'
import {nine} from './scorebook.js'
const celadon=[.266,.736,.593],spring=[.686,.928,.39],tea=[.118,.381,.253],flame=[.897,.241,.091],lavender=[.871,.719,.998]
// Eccentric arrangements, not typeset digits. The same Lo Shu
// markings occur on the nine actual movable plaques behind the car.
const signs=[[],[[0,0]],[[-.72,0],[.72,0]],[[-1,0],[0,0],[1,0]],[[-.74,.74],[-.74,-.74],[.74,-.74],[.74,.74]],[[-.87,.87],[.87,.87],[0,0],[-.87,-.87],[.87,-.87]],[[-1,-.67],[0,-.67],[1,-.67],[1,.67],[0,.67],[-1,.67]],[[-.91,.972],[-.91,0],[-.91,-.972],[0,0],[.91,.972],[.91,0],[.91,-.972]],[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],[[-1,-1],[0,-1],[1,-1],[1,0],[0,0],[-1,0],[-1,1],[0,1],[1,1]]]
export function constellation(p,x,y,z,n,r,f=1){
 if(n<=0||!signs[n])return
 const a=signs[n],l=n%2?ivory:ink,h=n%2?ink:honey
 let u=x,v=y
 for(let i=0;i<a.length;i++){
  const X=x+a[i][0]*r,Y=y+a[i][1]*r
  if(i&&!(n===7&&i===4))p.path([[u,v,z,.079*r],[X,Y,z,.064*r]],l,f,1)
  p.oval(X,Y,z-.021,.421*r,.421*r,h,f,0,0,1,7)
  p.oval(X,Y,z-.042,.286*r,.286*r,l,f,0,0,1,7)
  u=X;v=Y
 }
}
function door(p,x,r,value,f,phase){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al
 const h=2.913
 const w=r*.473
 const guide=f===1?honey:f===2?mint:ivory
 p.curve(x-w,.078,-.179,x,.082,.157,x+w,.078,-.179,.183,deep,.944,0,1,.871,.837)
 p.curve(x-w,.111,-.21,x,.103,.217,x+w,.121,-.21,.067,guide,.967,2,1,.583,.588)
 for(let k of sides){
  const X=x+k*w
  const u=cycle(phase+k*.229),y=1.03+.33*sin(phase*tau)
  p.path([[X-k*.086,.107,-3.317,.019],[X-.163*k,.084,-.911,.159],[X,.106,.293,.071],[X+k*.19,.104,2.116,.008]],guide,.944,14,1)
  p.curve(X,.066,0,X-.071*k,h*.74,0,X+k*.142,h+.091,0,.113,dark,.944,11,0,.471,.297)
  p.curve(X,.183,-.086,X-.147*k,h*.879,-.1,X-k*.278,h+.014,-.098,.044,guide,.961,2)
  p.curve(X+k*.134,h+.161,.008,X-k*.197,h-.133,0,x,h+.392,0,.147,deep,.938,14,0,.748,.397)
  p.curve(X+k*.127,h+.203,-.063,X-k*.191,h+.027,-.089,x,h+.432,-.053,.041,gold,.919,2)
  if(!p.low){
   curl(p,X-.294*k,h-.167,-.124,.236,.211,k,.371,6.363,.048,rim,.922,6,12)
   glint(p,X-.068*k,.211+(h-.372)*u,-.103,.249,guide,sin(PI*u),.283*k)
  }
 }
 const Y=h+.127+.093*sin(tau*phase)
 light(p,x,Y,-.114,.996,guide,.356)
 p.oval(x,Y,-.143,.623,.591,value%2?deep:pale,.963,.02,.017,1,16)
 p.ring(x,Y,-.17,.613,.594,.082,rim,.982,.041,.087,.114,tau,6,19)
 p.ring(x,Y,-.213,.573,.541,.024,guide,.968,0,.061,.013,tau,2,18)
 constellation(p,x,Y,-.231,value,.282)
 if(f){
  // Only the previous column and its two real diagonals can
  // complete a full line. Underline them quietly in their own tint.
  p.ring(x,.166,0,w*.717,1.019,.084,guide,.956,flat,0,2.918,3.643,14,14,true)
 }
 p.al=old
}
function columns(p,r,a,b){
 const m=b.row
 if(!m||b.j>2||m.route!==a.route)return
 const d=m.s-a.s
 if(d<=0||d>128)return
 p.at(r.map,m,79,0,0,.271+.718*smooth(d,.412,7.41))
 const [x,y]=b.inkPath
 for(let j=0;j<3;j++){
  const follow=b.j>0&&x===j&&(b.j===1||y===j)
  const diagonal=b.j===2&&x!==-1&&y===1&&abs(x-j)===2
  door(p,(j-1)*m.w,m.w,nine[b.j][j],follow?1:diagonal?2:0,.596*b.age+.123*j+.347*b.j)
 }
}
function garland(p,r,a,b){
 const q=b.prize
 if(!q||q.route!==a.route||q.s-a.s>119||q.s<a.s)return
 const leaf=a.id===19,k=leaf?1:-1,x=q.half,t=b.age
 p.at(r.map,q,a.id,0,0,smooth(q.s-a.s,.037,2.11))
 // At range a hanging red envelope colours the lettuce, and the
 // white edge of the stream shows exactly where the two banks narrow.
 if(leaf){
  const Y=1.684+.14*sin(7*t)
  const spin=sin(2.12*t)
  for(let j=0;j<10;j++){
   const r=j/10*tau+.291*spin
   const X=.432*cos(r),y=.51*sin(r)
   vane(p,X,Y+y,0,.319,.624,r,r*.761+1.459*t,j%2?spring:tea,mint,.991,11,.411)
  }
  const angle=.083+.16*spin
  p.path([[-.054,Y+.791,0,.011],[0,Y-.346,-.164,.052]],gold,.992,2)
  p.path([[0,Y-.047,-.191,.224],[.177*spin,Y-.711,-.216,.236]],cinnabar,.997,11)
  shard(p,.103*spin,Y-.316,-.254,.172,flat,.008,honey,ivory,.988)
  glint(p,.046,Y-.101,-.293,.431,honey,.961,angle)
 }
 const tone=leaf?gold:crest
 for(let side of sides){
  let X=x*side
  p.curve(X,.15,-4.661,X*.696,.191,.147,X*1.188,.119,4.186,.277,leaf?cinnabar:tide,.941,14,1,.017,.19)
  p.curve(X*.929,.156,-4.186,X*.78,.217,.147,X,.168,3.542,.102,tone,.989,2,1)
  if(leaf){
   p.curve(X,.17,0,X*1.143,1.46,0,side*.699,1.583,0,.076,flame,.949,11)
   curl(p,X*.841,1.522,-.139,.32,.289,side,3.141,6.141,.052,gold,.962,2,12)
  }else{
   stroke(p,X,.317,1.481,X,.127,-.623,X+.553*side,1.311,-.111,.216,tide,mint,.983,7)
   curl(p,X+.51*side,1.377,-.11,.458,.366,side,.173,7.46,.089,crest,.974,7,17)
   for(let i=0;i<4;i++){
    let u=cycle(t*.659+i*.25),z=-14+u*14
    p.curve(X,.136,z,X*.438,.113,z+.544,.077*side,.123,z+1.209,.109,mint,.831,7,1)
    glint(p,X,.166,z,.32,milk,glimmer(u),side*.293)
   }
  }
 }
}
function thread(p,r,a,e,spool,hood){
 if(!e||!a.focus||a.route!==e.route)return
 const d=gap(r,a,e),v=gap(r,r.me,a),b=a.focus
 if(d<.617||d>128||abs(v)>115)return
 const sw=spool&&e.back,own=r.me===a,cut=!spool&&b.slice>.048
 const alpha=spool?.549:.866,other=r.me!==e&&!own
 if(other&&(p.low||v<-6||v>39))return
 p.at(r.map,a,a.id,0,0,(other?.407:1)*alpha)
 const q=p.lineCache||(p.lineCache={}),low=p.low||other,n=low?10:22
 const f=b.age,lift=spool?1.073+.246*sin(8.03*e.age):.721+e.h
 const curve=sw?.368:spool?.843:.184
 const x0=a.x,x1=e.x,begin=a.h+.916
 for(let k of sides){
  const lane=k*(spool?1.184:.753)
  for(let i=0;i<=n;i++){
   const u=i/n,w=sin(u*PI),x=mix(x0+lane,x1,u)+k*w*curve*cos(4.37*f+5.12*u)
   const s=a.s+u*d
   r.map.sample(s,x,0,q,a.route)
   let dx=q.x-p.px,dz=q.z-p.pz,X=dx*p.c+dz*p.s,Z=dx*p.s-dz*p.c
   const offset=q.y+.055-p.py-X*p.bank-Z*p.pitch
   const Y=offset+mix(begin,lift,u)-w*(.393+.117*cos(12.71*u+f*5.611))
   const fade=hood&&own?smooth(u*d,2,6):hood&&e===r.me?smooth((1-u)*d,1,5):1
   const radius=(.027+.034*w)*(cut?1.474:1)
   const pulse=cos(tau*(u*3-f*(sw?-2.81:1.473)))
   const tint=cut?cinnabar:spool?(k>0?lavender:mint):k>0?honey:ivory
   p.edge(X,Y,Z,.409*radius,radius,-.14*radius,tint,fade*(.863+.133*pulse),u*4,2,!i)
  }
 }
}
export function wayfind(p,r,rear,hood,sparse){
 const u=r.me,b=u.focus
 p.low=sparse
 if(u.skill&&b&&!u.scatter&&!rear){
  if(u.id===79)columns(p,r,u,b)
  if(b.prize)garland(p,r,u,b)
 }
 for(let m of r.duel.shots){
  if(m.mode==='spool'&&!m.wind&&m.from.skill)thread(p,r,m.from,m,true,hood)
 }
 for(let a of r.actors)if(a.skill&&a.id===80&&a.focus?.spindle>=0)thread(p,r,a,r.actors[a.focus.spindle],false,hood)
}
