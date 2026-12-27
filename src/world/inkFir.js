import {TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {beam,chain,carved} from './toolkit.js'
import {spear} from './saplings.js'
import {skin} from '../craft.js'
const {sin,cos}=Math
const old='#352631',heart='#291e25',wet='#544349'
const down='#1b3039',mid='#294854',tip='#466670'
const ice='#9cbbd3',milk='#d3e3ed'
// A branch grows out, drops under the snow, then turns up at the end.
// Use a different outline for every little group of needles. The snow
// sits on those groups, leaving the tapered ends and dark fans exposed.
function spray(b,R,o,a,r,lean,pale,high){
 const u=cos(a),v=sin(a)
 const pt=(s,x,h)=>[o[0]+r*(u*s-v*x),o[1]+r*(lean*s+h),o[2]+r*(v*s+u*x)]
 let rim=[],cap=[],top=[]
 const n=high?14:10,c=pt(.37,.02,.39),foot=pt(.235,0,-.201)
 let extent=.58+R()*.261
 for(let i=0;i<n;i++){
  let theta=(i+.227*R())*TAU/n,d=.823+R()*.313-(i%2)*.27
  let f=cos(theta)*d,l=extent*sin(theta)*d
  let h=.147*R()-.069+.194*f
  const m=.633+.172*R()+.146*sin(theta*2+.581*a)
  rim.push(pt(.332+f,l,h))
  cap.push(pt(.335+f*m,l*m,h*.57+.21+.117*R()))
  top.push(pt(.337+.426*f,.481*l,.369+.129*h))
 }
 // A closed underside is important from the driver's eye.
 for(let i=0;i<n;i++){
  let j=(i+1)%n,k=.803+.263*R()
  b.quad(foot,rim[j],rim[i],foot,down,k,41,[.5,.112,.978,.227,.022,.167,.5,.112])
  b.quad(rim[i],rim[j],cap[j],cap[i],i%3?mid:tip,k,41,[.057,.241,.912,.302,.883,.774,.081,.658])
  let shade=pale?i%4?ice:'#82a3bb':tip
  b.quad(cap[i],cap[j],top[j],top[i],shade,.845+.19*R(),47)
  b.quad(top[i],top[j],c,c,pale?milk:'#72909a',.881+.169*R(),47)
 }
 b.detail=true
 for(let i=0;i<n;i+=2){
  const end=rim[i],theta=(i+.091)*TAU/n,x=cos(theta),l=sin(theta)
  const p=pt(.331+.59*x,.454*l,.043+.121*x)
  if(high&&!(i%4))beam(b,o,p,r*.036,heart,r*.017,3)
  const count=high?6:4
  for(let j=0;j<count;j++){
   const angle=a+theta-.97+1.839*j/(count-1)
   const origin=j%2?end:p
   const length=(j%2?.179+.172*R():.452+.284*R())*r
   spear(b,...origin,angle,length,length*(.578*R()+(j%2?.317:-.29)),.041+.061*R(),j===1?tip:j%3?mid:down,.83+.41*R())
  }
  // Tiny overlapping snow tongues, some of them catching the light.
  if(!pale||i%6===2)continue
  const t=cap[i],s=top[(i+1)%n],dist=.157+.253*R()
  const a1=pt(.33+x*(.61+dist),l*extent*(.62+dist),.203+.144*x)
  b.quad(t,top[i],s,a1,milk,.848+.136*R(),47)
  if(R()>.712)beam(b,t,[t[0],t[1]-.12-r*.211*R(),t[2]],.017,ice,.001,4,47)
 }
 b.detail=false
}
function arm(b,R,[x,y,z,r],a,length,rise,crown,sharp){
 const u=cos(a),v=sin(a),bow=R()*.502-.251
 const p=(s,h,w,k=0)=>[x+length*(u*s-v*k),y+h*rise,z+length*(v*s+u*k),w]
 let size=Math.min(crown?.135:.098,r*.722)
 let base=p(0,0,size),seat=p(.336,.366,size*.67,bow*.673),hook=p(.52,.243,size*.568,bow)
 let middle=p(.756,.478,size*.437,bow*.736),end=p(.876,.856,.021,bow*.344)
 let axis=[base,seat,hook,middle,end,p(1,1,.009)]
 carved(b,axis,old,size,crown?5:4,crown?2:1,skin.wood)
 let radius=(sharp?.723:.906)*(.72+.47*R())
 for(let s of [-1,1]){
  const from=s>0?middle:hook,delta=s*(.647+.441*R()),near=s<0&&R()<.267
  const group=p(s>0?.883:.736,.639+R()*.311,.009,bow+(s>0?.19:.281)*s)
  const spring=p(s>0?.865:.689,.461+R()*.185,.022,bow+(s>0?.116:.196)*s)
  chain(b,[[...from.slice(0,3),.04],spring,group],wet,.026,3,skin.wood)
  spray(b,R,group,a+delta,radius*(.687+.374*R()),sharp?.196:-.011,!near,false)
 }
 if(!sharp&&length>2.732){
  b.detail=true
  const a1=p(.631,.656,.033,bow-.062)
  const b1=p(.617,1.085,.014,bow+.038)
  chain(b,[[...seat.slice(0,3),.056],a1,b1],old,.026,4,skin.wood)
  // A blue rim of snow along the upper edge of the near limb.
  const line=axis.slice(0,4).map(([x,y,z,r])=>[x,y+.889*r,z,.461*r])
  chain(b,line,ice,.047,4,47)
  b.detail=false
  spray(b,R,b1,a+2.047,.594*radius,.071,true,false)
 }
 spray(b,R,end,a,radius,sharp?.343:.123,true,crown)
}
export function winterPine(b,sharp){
 const R=rng(sharp?349056:1241704)
 let axis=sharp?
 [[-.03,-2.38,.14,.628],[.24,.31,.03,.481],[.07,1.817,-.17,.412],[-.369,3.616,.183,.347],[-.337,5.681,.27,.301],[.028,7.24,.13,.273],[-.19,8.36,.154,.218],[-.342,9.847,-.187,.171],[-.673,11.89,.24,.119],[-.91,13.17,.147,.078],[-.773,14.292,.213,.025]]:
 [[.52,-2.17,.11,.773],[.219,-.146,.07,.531],[.438,.879,-.071,.437],[.293,1.682,-.33,.421],[-.137,2.64,-.35,.387],[-.334,3.463,-.313,.327],[-.211,4.174,-.283,.326],[.262,5.138,-.087,.272],[.224,5.474,.067,.241],[-.475,6.369,.232,.233],[-.873,6.66,.131,.184],[-1.337,7.39,-.053,.136],[-1.911,7.568,.163,.094],[-2.243,8.21,.112,.026]]
 carved(b,axis,old,.36,9,2,skin.wood)
 for(let i=0;i<7;i++){
  let a=TAU*(i+R()*.387)/7
  const root=(s,h,r,k=0)=>[axis[1][0]+cos(a+k)*s,h,axis[1][2]+sin(a+k)*s,r]
  chain(b,[root(.121,.735,.282),root(.487,.193,.223),root(.91,-.16,.164,R()*.346),root(1.684+R(),-.737,.012)],i%2?old:heart,.12,5,skin.wood)
 }
 if(!sharp){
  // One open side and a long arm above a hanging lower branch.
  for(let [i,a,l,h] of [[4,3.923,3.832,.637],[5,.18,4.519,1.352],[6,2.761,3.143,1.028],[7,5.434,3.576,.861],[8,1.687,3.277,1.442],[9,-.091,2.746,1.07],[9,4.063,2.721,1.453],[11,2.961,2.509,1.063],[11,.894,1.651,1.113],[12,4.376,1.492,.972]]){
   arm(b,R,axis[i],a,l,h,true,false)
  }
  let a1=axis[3],w=[1.042,2.244,-.19,.104],w1=[1.132,2.603,-.02,.042]
  chain(b,[[...a1.slice(0,3),.154],w,w1,[1.461,2.68,.069,.012]],heart,.147,5)
  beam(b,w,[1.45,2.342,-.33],.057,old,.017,5)
 }else{
  for(let j=0;j<14;j++){
   let k=3+j/2,i=Math.floor(k),q=axis[i].map((v,l)=>mix(v,axis[i+1][l],k-i))
   arm(b,R,q,j*2.361+.323*R(),2.41-.118*j+R()*.416,.926+R()*.946,false,true)
  }
 }
 const head=axis.at(-1)
 for(let j=0;j<3;j++)spray(b,R,head,j*2.184+.611,sharp?.613:.946,sharp?.972:.167,true,true)
}
