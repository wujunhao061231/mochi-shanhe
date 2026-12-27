// Impact signatures are short lived and attached to the point of contact.
// Detached trails follow the victim only for a few tenths of a second.
// No new textures, render passes, timers or simulation random draws.
import {clamp,smooth} from '../data.js'
import {TAU} from '../util.js'
import {sides,honey,ivory,milk,ink,gold} from './paper.js'
import {glint,curl,light,droplet,rise} from './filaments.js'
import {bud} from './ornament.js'
const {cos,sin,PI,abs,min,max}=Math
const sea=[.376,.928,.834],plum=[.876,.296,.314],dawn=[1,.524,.173]
const glass=[.471,.912,.971]
const school=new Uint8Array(64)
;[[0,9,29,53],[6,13,27,62],[2,12,19,30,35,38,44],[1,3,16,21,31,32,36,43],[15,40,48,50,51,52],[4,56]]
 .forEach((ids,k)=>{for(let i of ids)school[i]=1+k})

// A breaking curl that carries a darker rim for inkstone and brush.
function surf(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?10:23
 const stand=q.id===29||q.id===53
 const hue=stand?dark:mid,froth=stand?rim:milk
 for(let j=0;j<(p.low?1:2);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,th=u*TAU+k*.386
   const r=d*(.737+.144*cos(5*th+t*2.172)+.086*cos(9*th))
   const h=(.419+.451*sin(th*3.5+t*.732)**4+.36*cos(th*5)**4)*min(1,f*2)*q.power
   const dx=cos(th),dz=sin(th)
   const g=j?.946:.561,w=j?.058:.512
   p.edge(dx*r*(.589+.421*g),.058+g*h,dz*r*(.696+.36*g),dx*r*.424*w,h*w,r*dz*.39*w,j?froth:hue,.841*f,u*3.371,7,i===0)
  }
 }
 for(let s of sides){
  const x=s*.697*d
  curl(p,x,.634,.144,d*.513,.595,s,4.252+t*1.812,7.193,.123,hue,.927*f,7,15,.149,froth)
  for(let j=0;j<(p.low?2:7);j++){
   const u=clamp(t*(1.37+j*.118)),h=sin(PI*u)
   const y=q.h*(1-u)+h*(.584+.174*j)
   const x=s*(.387+.211*j)*d
   droplet(p,x,y,d*.628*sin(j*2.917),j%2?.068:.091,s*(2.626*u-.814),1.842,j%3?froth:hue,h)
  }
 }
}
function slash(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 const cut=q.id===13||q.id===27,sword=q.id===62
 const count=cut?2:sword&&!p.low?3:1
 const angle=.571+.083*sin(q.n*.791)
 for(let j=0;j<count;j++){
  const side=(cut&&j?-1:1)*k
  const dx=side*d*(1.526-j*.213)
  const dy=d*(angle+.174*j),hz=-.421-.197*j,y=q.h+.283+j*.287
  const warped=.21*sin(2.351*q.n+j)
  const w=(.126-.029*j)*(1-.581*t)
  p.curve(-dx*.74,y-dy,hz+.373,dx*warped,y+.114,hz,dx,y+dy,hz-.517,
   w*1.647,deep,f,0,0,.072,.039,12)
  p.curve(-dx*.786,y-dy,hz+.291,dx*warped,y+.154,hz-.037,dx*1.043,y+dy,hz-.538,
   w,j===0?rim:mid,.982*f,7,0,.028,.012,12)
  p.curve(-dx*.829,y-dy+.066,hz+.19,dx*warped,y+.177,hz-.054,dx*1.149,y+dy,hz-.59,
   w*.284,sword?milk:honey,f,2,0,.143,.041,11)
  glint(p,dx*.817,y+.76*dy,hz-.594,.287,sword?glass:honey,f,angle*side)
 }
 if(!p.low)for(let i=0;i<8;i++){
  const u=t*(1.42+.079*i),v=clamp(u)
  const dx=(i%2?1:-1)*d*(.263+i*.114),y=q.h*(1-v)+sin(PI*v)*(.836+1.447*abs(cos(5.881*i)))
  const c=i%3?gold:rim
  if(q.id===6)bud(p,dx,y,-.846,.427,k*(i+4.41*v),c,f,.119,ivory)
  else{
   const angle=v*7.136+i,ex=cos(angle)*.32,ey=sin(angle)*.32
   p.path([[dx-ex,y-ey,-.714,.014],[dx,y,-.812,.064],[dx+.436*ex,y+.436*ey,-.884,.011]],c,f,6)
   p.path([[dx-ex,y-ey,-.786,.008],[dx,y,-.851,.014],[dx+.436*ex,y+.436*ey,-.93,.006]],ivory,f,2)
  }
 }
}
function peal(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 let tone=q.id===19||q.id===35?dawn:q.id===44?ivory:gold
 let n=q.id===12?7:3
 if(p.low)n=2
 for(let j=0;j<n;j++){
  let u=clamp(t*1.604-.044*j),r=(.286+.833*(1-(1-u)**3))*(1-j*.069)*2.141
  if(u===0||u===1)continue
  let y=.144+.181*j+.578*u,z=-.318-j*.047
  let w=sin(u*PI)*f
  let tilt=1.183+.194*sin(u*3.336)+.038*j
  p.ring(0,y,z,r,r*.841,n>3?.029:.107,j===0?deep:j%2?tone:mid,w,tilt,k*.37,u*k*3.77+j*1.642,5.85,j%2?2:7,21,true)
  if(!p.low&&n===3)p.ring(0,y+.118,z,r*.966,r*.821,.019,ivory,w,tilt,k*.37,u*k*3.77+j*1.642,5.646,2,22,true)
 }
 if(!p.low)for(let s of sides){
  const x=s*(.626+d*.471),h=q.h+.191
  p.curve(x,.241,-.193,x+s*.662,h,-.437,x+s*.151,1.397,-.269,.083,tone,f,7)
  p.curve(x+.134*s,.371,-.379,x+s*.817,h,-.524,x+s*.316,1.511,-.327,.028,ivory,f,2)
 }
}

// Loose weft curls in the wake. A knot breaks very differently from a
// spray of fragments or a trail of blossom, even at a similar distance.
function fray(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 for(let j=0;j<(p.low?3:7);j++){
  const x=j%2?k:-k
  const a=j*1.624+q.n*.967
  const n=p.low?6:11
  for(let i=0;i<=n;i++){
   const u=i/n,phase=7.318*u-10.278*t+a
   const v=d*(.19+.118*j)*(.527+.749*u)
   const height=(.957+.741*sin(a))*sin((.041+.811*t)*PI)
   const y=q.h*(1-t)+height*u+.199*sin(phase)+.13
   const w=(.094+.081*cos(a))*(.243+.757*sin(PI*u))*(1-.74*t)
   p.edge(x*v+.191*cos(phase),y,u*sin(a)*1.538-1.891*t,
    w*.41,w*cos(phase),w*sin(phase),j%3===1?rim:j%3?deep:gold,f,1.23*u,j%3?11:2,i===0)
  }
 }
}
function scatterStone(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 const meteor=q.id===15,bead=q.id===48||q.id===52
 const n=p.low?5:13
 for(let i=0;i<n;i++){
  const a=2.399*i+q.n,phase=sin(i*6.917+.673)
  const u=clamp(t*(1.427+.369*phase))
  const x=d*cos(a)*(1.13+.241*phase),z=d*sin(a)-.327
  let y=q.h*(1-u)+sin(PI*u)*(.711+.927*abs(sin(5*a)))
  const w=.117+.068*phase,angle=u*(i%2?-5:3)+a
  const c=i%3===0?rim:i%2?mid:deep
  if(bead){
   p.oval(x,y,z,w,w*(q.id===48?.59:.886),i%2?ink:q.id===48?milk:mid,f,angle,angle*.481,6,8)
   p.oval(x-.27*w,y+.419*w,z-.031,w*.58,.019,ivory,f,angle,angle*.472,2,6)
  }else if(meteor){
   // Derive the streak from the *previous* point of this fragment's
   // parabola. A drop just leaving the earth trails down, not up.
   const delay=.063+.114*abs(sin(a*2.391))
   const prev=max(0,t-delay),v=clamp(prev*(1.427+.369*phase))
   const r=(.315+1.257*rise(prev,0,.738))*(.647+.461*min(q.power,1.3))
   const tx=r*cos(a)*(1.13+.241*phase),tz=r*sin(a)-.327
   const ty=q.h*(1-v)+sin(PI*v)*(.711+.927*abs(sin(5*a)))
   const tone=i%5===0?honey:i%2?glass:pale
   p.curve(tx,ty,tz,(x+tx)*.5,(y+ty)*.511,(z+tz)*.5,x,y,z,w*.184,tone,.777*f,2,0,.021,.718,6)
   const ex=cos(angle)*w,ey=sin(angle)*w
   p.path([[x-ex*.874,y-ey*.87,z,.006],[x,y,z-.116,w*.563],[x+ex*.513,y+ey*.513,z+.073,.013]],
    i%3===0?deep:mid,f,10)
   p.path([[x-ex*.779,y-ey*.779,z-.071,.006],[x,y,z-.152,.022],[x+ex*.649,y+ey*.649,z-.069,.009]],tone,f,2)
   if(i%3===1)glint(p,x,y,z-.146,w*1.461,tone,f,angle)
  }else{
   const dx=w*.89*cos(angle),dy=w*.89*sin(angle)
   p.path([[x-dx,y-dy,z,.024],[x,y,z-.128,w*.679],[x+dx,y+dy,z-.069,.027]],c,f,6)
   p.path([[x-dx,y-dy,z-.043,.013],[x,y,z-.151,.026],[x+dx,y+dy,z-.091,.006]],gold,f,2)
  }
 }
}
function blossom(p,q,t,f,d,k){
 const [dark,deep,mid,pale,rim]=p.w
 const fox=q.id===56
 for(let i=0;i<(p.low?6:14);i++){
  const a=2.399*i+q.n,u=clamp(t*(1.171+.141*sin(i)))
  const x=d*.947*cos(a+u*.883),z=d*sin(a)-.113
  const y=q.h*(1-u)+sin(PI*u)*(.393+.941*abs(cos(a)))
  const w=.138+.059*sin(i*6.87)
  const c=i%3===0?ivory:fox?rim:i%3===1?plum:mid
  bud(p,x,y,z,w*2.36,u*5.411+a,c,f,.261,honey,.286)
  if(!p.low&&fox&&i%3===1)light(p,x,y,z,w*3.61,rim,.481*f)
 }
 for(let s of sides){
  const x=s*.611*d
  curl(p,x,q.h,-.47,d*.581,.679,s,3.574+t*4,6.813,.189,fox?mid:deep,f*.763,8,17,.139,ivory)
 }
}
const draw=[null,surf,slash,peal,fray,scatterStone,blossom]
export function impactSignature(p,q,t,rest){
 if(t>.773)return
 const style=q.mode==='reply'?2:school[q.id],s=q.side||1
 const charge=min(q.power,1.3)
 const f=1-smooth(t,.183,.773)
 const d=(.315+1.257*rise(t,0,.738))*(.647+.461*charge)
 const bright=(1-smooth(t,.062,.314))*min(1,charge)
 const [dark,deep,mid,pale,rim]=p.w
 const accent=style===2?glass:style===5||style===3?honey:style===1?sea:ivory
 light(p,0,q.h,-.464,1.422*charge,accent,.684*bright)
 glint(p,0,q.h,-.462,1.241*charge,ivory,bright,.47*s)
 if(rest){
  // Each strand keeps the palette of its caster. Two highlights meet
  // at a point before the strokes break outwards.
  for(let k of sides){
   const w=k<0?rest:p.w,x=k*d*1.316,y=q.h+.62*d
   p.curve(-x*.748,.056,.511,x*.116,q.h,-.437,x,y,-.671,.222,w[1],f,0)
   p.curve(-x*.723,.069,.423,x*.092,q.h+.139,-.496,x,y+.153,-.711,.096,w[4],f,7)
   p.curve(-x*.796,.013,.315,x*.076,q.h+.146,-.553,x,y+.249,-.736,.026,ivory,f,2)
   if(!p.low)glint(p,x*.814,y-.023,-.688,.272,w[3],f,k*.316)
  }
 }else if(style)draw[style](p,q,t,f,d,s)
}
export function carried(p,h){
 const t=h.age/h.life,k=-h.side||1
 const [dark,deep,mid,pale,rim]=p.w
 const style=h.mode==='reply'?2:school[h.id]
 const hot=1-smooth(t,.079,.631),fade=1-smooth(t,.339,1)
 const e=rise(t,.081,.719),x=k*(.891+.483*e)
 const n=p.low?4:11
 for(let j=0;j<n;j++){
  const r=(j+.443)/n,ph=r*5.261+h.n
  const u=clamp(t*(1.131+.382*cos(ph)))
  const y=.437+.241*cos(ph),v=x+k*u*(.39+.919*r)
  const z=-1.318-2.171*u-.507*sin(ph)
  const w=.048+.09*r
  const ht=y+sin(PI*u)*(.41+.391*r)
  const c=j%4===0?dark:j%3===1?rim:j%2?mid:gold
  if(style===1)droplet(p,v,ht,z,w,k*2.39*u,1.439,c,fade)
  else if(style===6)bud(p,v,ht,z,.317,ph+3.472*t,c,fade,.236,ivory)
  else p.curve(x,y,-1.361,(x+v)*.5,y+.691*u,z+.534,v,ht,z,
   w*.623,c,fade,style===4?11:style===2?2:0,0,.719,.023,6)
 }
 glint(p,x,.577,-2.018,.418,honey,hot,.423*k)
}
