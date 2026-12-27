import {clamp,mix,smooth,rng,mod} from '../data.js'
import {impactSignature} from './coda.js'
import {washes,ivory,milk,gold,honey,cinnabar,ink,sides} from './paper.js'
const {min,max,sin,cos,PI,abs,sqrt}=Math
const rand=rng(61159)
const flicks=Array.from({length:89},(_,i)=>{
 const theta=i*2.39996+rand()*.37
 return {dx:cos(theta),dz:sin(theta),v:rand(),w:rand(),h:rand(),life:.52+rand()*.473,drag:.38+rand()*.93,spin:(rand()-.51)*18}
})
const stains=[
 null,null,null,
 [[.049,.147,.21],[.123,.231,.482],[.192,.59,.83],milk,[.76,.93,.96],honey],
 [[.032,.148,.114],[.091,.318,.159],[.242,.577,.241],milk,[.636,.803,.244],honey],
 [[.37,.097,.057],[.658,.144,.073],[.923,.292,.086],milk,[.998,.642,.286],honey]
]
const jade=[.367,.829,.727],shadow=[.048,.162,.204]
// Inherit the velocity of the vehicle only once, on contact. Impacts
// stay with that spot in the world as the driver changes direction.
export function spill(p,t,q){
 const f=q.age/q.life,age=q.age,side=q.side||1
 const slide=q.kind==='rail',edge=slide||q.kind==='bump',nick=q.kind==='nick'
 const brush=q.kind==='bump'
 const smash=q.kind==='scatter',cross=q.kind==='part',caught=q.kind==='catch'||q.kind==='deflect'
 const k=q.power
 const t0=age/(1+age*(edge?1.45:1.97))
 const s=q.s+t0*q.speed/q.k
 let a=q.route&&t.forks[q.route-1],position=mod(s,t.L)
 if(a&&(position>=a.e||position<a.s))return
 const point=p.impact||(p.impact={})
 point.s=s;point.x=q.x;point.route=q.route
 p.at(t,point,q.id,0,0,1-smooth(f,.58,1))
 const tool=stains[q.tool]
 const [dark,deep,mid,pale,rim,accent]=tool||p.w
 const rest=q.peer===undefined?null:washes[q.peer]
 const struck=q.kind==='impact'||cross
 const count=slide?(p.low?3:4+Math.round(k*6)):p.low?9:struck?24:nick?17:smash?53:brush?15:cross?35:39
 const lift=caught?1.476:smash?1.398:brush?.56:slide?.29:1.157
 const wide=(nick?.442:slide?.48:brush?.93:smash?2.265:1.64)*(.44+k*.65)
 const weight=1-smooth(f,.02,.59)
 // A tear in the wash, with a pigmented edge on the receiving side.
 if(struck)impactSignature(p,q,f,rest)
 else if(slide){
  // 贴着碰撞一侧拖出一笔浅飞白，不把碎片抛高到视线里。
  const x=-side*wide,z=-.41-1.77*smooth(f,0,.63)
  if(weight>0)p.curve(0,q.h,0,x*.36,q.h+.051,z*.49,x,.22,z,.083*k,rim,.71*weight,1)
 }
 else if(brush&&weight>0){
  // A low double sweep of the entrants' own colours. No elevated rain
  // of amber shards, which belongs to breaking the wooden guard.
  for(let dir of sides){
   const tone=dir>0&&rest?rest[2]:mid
   const x=dir*(.114+.57*smooth(f,0,.51)),z=-(.51+f*3.462)
   p.curve(0,q.h,.02,x*.516,q.h+.139,z*.337,x,.157,z,.152*k,tone,.92*weight,0)
   p.curve(0,q.h,.02,x*.421,q.h+.164,z*.367,x*.889,.214,z*.91,.041*k,ivory,.94*weight,1)
  }
 }else if(tool&&weight>0){
  // Pigment from the object remains at the point of contact. Split it
  // low across the asphalt and follow the wake with two fine highlights.
  for(let dir of sides){
   let z=q.tool===4?1:-1
   let x=dir*wide*(.241+1.234*smooth(f,0,.447))
   p.curve(0,q.h,.071*z,x*.499,.131,z*1.271,x*1.52,.043,z*.983,.197*k,deep,.907*weight,0,1,.481,.013,12)
   p.curve(0,q.h-.06,.102*z,x*.621,.216,z*1.245,x*1.43,.057,z*.841,.081*k,rim,.908*weight,1)
   p.curve(.09*dir,q.h,.119*z,x*.532,.189,z*1.241,x*1.57,.09,z*.904,.036*k,honey,.919*weight,2)
   for(let j=0;j<(p.low?2:5);j++){
    let delta=flicks[(q.n*3+j*2+(dir<0?7:0))%89]
    let w=delta.w*1.147+.466,ht=delta.h+f*.625
    p.curve(.04*dir,.476,.071*z,x*.683,ht*.781,z*.43,x*w,ht,z*(.871+delta.v),.097*k,j%3?mid:dark,.812*weight,0,0,.913,.031,7)
   }
  }
 }else if(!nick&&weight>0){
  for(let j of sides){
   let length=wide*(.293+1.19*smooth(f,0,.53)),x=j*length
   let dir=cross?-j:side
   let z=edge?-1.149:dir*.64
   let y=q.h+lift*(.716+f+k*.221)*(j===side?.79:1)
   const base=j===1&&rest?rest[1]:caught?shadow:deep
   p.curve(0,q.h*.82,-.264,.518*x,y*.46,z*.36,1.106*x,y,z,.285*k,base,.934*weight,0,0,.719,.021,8)
   p.curve(0,q.h,-.346,.53*x,y*.59,z*.36,1.047*x,y,z,.092*k,caught?jade:rim,.938*weight,1)
   p.curve(.063*j,q.h,-.327,.557*x,y*.513,z*.462,1.172*x,y,z,.039*k,honey,weight,2)
   if(!edge&&!p.low)p.curve(.1*j,q.h,-.099,x*1.02,.75*lift,-1.068,x*.882,.114,-.927,.533*k,mid,.486*weight,3)
   if(cross)p.curve(-x*.84,.094,.594,x*.24,.677,.34,x*1.42,y*1.17,-.611,.122,honey,.94*weight,2)
  }
 }
 for(let i=0;i<count;i++){
  const v=flicks[(q.n*13+i)%89]
  if(f>=v.life)continue
  const u=f/v.life,alpha=slide?.55*(1-smooth(u,.19,.78)):1-smooth(u,.576,1)
  let dx=slide?-side*abs(v.dx):v.dx
  if(nick)dx=-side*(.3+abs(dx)*.763)
  const radius=wide*(.718+.819*v.v),dist=(1+v.drag)*u/(1+v.drag*u)
  const x=radius*dx*dist,z=radius*v.dz*dist-(nick?4.14:edge?2.61:.72)*u
  const vel=(.21+v.h**1.46*5.18)*lift*(.714+k*.337)
  let y=q.h+age*(vel-age*10.63),thin=i%4===1||i%5===2
  let c=brush?(thin?ivory:(rest&&i%2?rest[2]:mid)):thin?i%2?honey:ivory:i%5===0?dark:caught?i%3?jade:ink:rest&&i%2?rest[2]:i%3===1?rim:mid
  let w=(.022+.112*v.w**2)*(.69+k*.31)*(1-.56*u)
  if(y<.051){
   p.oval(x,.032,z,w*1.247,w*(1+v.v*3),c,.679*alpha,v.spin,PI/2,0,5)
   continue
  }
  if(thin||i%7===0){
   const l=.061+v.w*.198,h=(vel-age*21.26)*l*.236
   const tail=nick?1.31:edge?.784:.337
   p.curve(x-dx*radius*l,y-h-l*.39,z+tail,x-.51*dx*radius*l,y-.44*h,z+tail*.51,x,y,z,
    w*.492,c,.972*alpha,thin?2:1,0,.028,.416,4)
  }else{
   const angle=v.spin*age+v.dz
   p.oval(x,y,z,w*.709,w*(1.067+v.v*1.644),c,.924*alpha,angle,angle*.317,1,5)
   if(i%4===0&&!p.low)p.oval(x*.818,y*.913,z*.88,w*.378,w*.605,ink,.827*alpha,angle,.31,0,4)
  }
 }
}
export function exchange(p,a,t,kind,side){
 const [dark,deep,mid,pale,rim]=p.w
 const charged=kind==='catch',wait=kind==='brace'
 const slip=kind==='riposte',golden=kind==='borrow'
 const rise=1-(1-t)**3,shine=wait?1-smooth(t,.729,1):sin(t*PI)**.68
 for(let j of sides){
  let d=j===side?1:.67
  if(wait||charged){
   const x=j*(1.659-.473*rise),y=.319+rise*(charged?1.253:.576)
   p.curve(2.36*j,.24,-.254,x*1.498,y,-2.823,j*.13,y+.158,-2.779,.178,shadow,shine*d,0)
   p.curve(2.21*j,.28,-.413,x*1.447,y+.074,-2.848,j*.18,y+.061,-2.783,.069,charged?jade:honey,shine*d,2)
   p.curve(j*1.327,.15,1.051,2.116*j,.342,-1.467,1.06*j,.761,-2.784,.11,charged?ivory:rim,shine)
   if(charged){
    for(let i=0;i<4;i++){
     let f=rise*.91+i*.169,u=1.488+.487*sin(i*2.743+rise*6.67)
     p.oval(j*u,.202+f+.651*rise,-2.167-.44*f,.103,.201,i%2?honey:jade,shine,-j*(.476+f),.621,1,7)
    }
   }
  }else if(slip||golden){
   let s=j*(1.783+1.796*rise),z=golden?-6.667:3.768
   p.curve(.176*j,.35,-2.011,s*1.037,.159,-2.661,s*.685,1.36,z,.221,deep,shine)
   p.curve(.22*j,.31,-2.136,s*1.066,.211,-2.796,s*.655,1.61,z,.072,golden?honey:jade,shine,2)
   for(let i=0;i<5;i++){
    let v=(t+i*.198)%1
    p.oval((1.181+v*.876)*j,.376+.492*v,-2.447+z*v,.041,.218,i%2?rim:ivory,shine,-.613*j,.4,2,5)
   }
  }
 }
}
