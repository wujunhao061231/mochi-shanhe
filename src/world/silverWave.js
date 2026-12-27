import {ivory,gold,honey,milk,sides} from '../contest/paper.js'
import {clamp,mod,smooth,mix} from '../data.js'
const {abs,sin,cos,max,min,PI}=Math
const jade=[.163,.696,.697],ink=[.029,.274,.317],green=[.598,.996,.842],copper=[.998,.303,.087]

// Fish rise out of the wheel wash, dart forward, flex their split tails and
// disappear into the next crest. Their motion depends on distance earned.
function fish(p,t,k,scale,z0,amber){
 let weight=smooth(t,0,.081)*(1-smooth(t,.759,1))
 if(weight<.017)return
 const run=2.97+2.713*t+z0
 const leap=v=>.037+5.617*v*(1-v),dx=v=>k*(1.23+1.271*sin(v*2.961))
 let center=dx(t),lift=leap(t),tilt=1-2*t
 let c=amber?copper:jade,g=amber?gold:green
 const head=(u,h=0,side=0)=>{
  let a=scale*(u-.37),bend=.216*cos(t*14.7-u*4.84)*u*u
  return [center+k*(.741*a+scale*(bend+side)),lift+h*scale-.576*tilt*a-.189*a*a,run-1.16*a]
 }
 for(let j=0;j<=13;j++){
  let u=j/13,r=sin(PI*u**.657)**.76*scale
  const a=head(u)
  p.edge(...a,.047*r*k,.226*r,.163*r,amber?honey:ivory,weight*.962,u,1,!j)
 }
 for(let i=0;i<3;i++)for(let j=0;j<=11;j++){
  let v=j/11,u=v*.857+.084
  let r=sin(PI*v)**.734
  const a=head(u,(.121-.107*i)*r,.026)
  p.edge(...a,.013*k*r,.062*r*scale,.071*r,[c,g,i?ivory:green][i],weight*.883,u,i===0?0:1,!j)
 }
 for(let i of sides){
  const a=head(.837),b=head(1.177,i*.086,-.094),c=head(1.391,.302*i,.18*i)
  p.curve(...a,...b,...c,scale*.11,g,weight,1,0,.46,.023,8)
  p.curve(...a,...b,...c,scale*.066,i>0?ivory:ink,weight*.72,2,0,.46,.028,8)
  p.curve(...head(.238,-.047),...head(.34,.064*i,i*.19),...head(.638,.197*i,i*.24),.074*scale,g,weight*.941,1,0,.51,.073,7)
 }
 p.oval(...head(.144,.032,.037),.039*scale,.046*scale,ink,weight,0,0,1,5)
 for(let i of sides){
  let stop=max(0,t-.264)
  for(let j=0;j<=13;j++){
   let v=j/13,u=mix(stop,t,v),q=head(1.238)
   let a=v*weight
   const x=dx(u)+v*(q[0]-center)+i*(1-v)*.362
   const y=leap(u)+v*(q[1]-lift)+sin(PI*v)*.133
   p.edge(x,y,q[2]-(t-u)*9,.013,.038*a,.031*a,i>0?g:milk,a*.872,v,2,j===0)
  }
 }
}
export function riverFoam(p,r,hood,small){
 const a=r.me,d=mod(a.s,r.map.L)
 if(!a.wave||d<7441||d>7966||a.route||a.air||a.scatter||a.v<9)return
 const u=clamp(a.wave),light=smooth(u,.073,.69)*smooth(a.v,7,43)
 if(light<.02||p.n>40600)return
 p.low=small;p.at(r.map,a,a.id,0,a.yaw*.424,light)
 const m=a.surfed||0,phase=mod(m*.00976+.072,1)
 for(let k of sides){
  let h=hood?1.263:-2.024
  p.curve(k*1.051,.032,h+2,k*1.691,.315,h,k*2.21,.232,h-2.34,.262,ink,.483,14,1,.211,.06,12)
  p.curve(k*1.014,.019,h+2,k*1.463,.423,h,k*2.59,.171,h-2.67,.187,green,.712,14,2,.297,.023,13)
  p.curve(k*1.05,.076,h+1.593,k*1.673,.723,h,k*2.291,.146,h-1.962,.048,milk,.967,2,0,.222,.013,11)
  for(let i=0;i<(small?10:26);i++){
   let v=mod(r.t*(2.26+sin(i)*.276)+i*.611+k*.122,1)
   let x=k*(1.074+v*(.413+.294*(i%6)))
   let y=.03+v*(1-v)*(.824+(i%7)*.477)
   let z=h+.718-3.812*v+cos(i*4.2)*.767
   let w=(.028+(i%4)*.009)*(1-.676*v)
   p.oval(x,y,z,w,w*2.173,i%5?ivory:gold,sin(PI*v),-k*v*.631,1-v,13,3)
  }
 }
 if(small)return
 if(phase<.631)fish(p,phase/.631,-1,.992,hood?3.68:.94,false)
 if(phase>.285&&phase<.831)fish(p,(phase-.285)/.546,1,.817,hood?3.263:.233,true)
 if(phase>.436)fish(p,(phase-.436)/.564,1,.566,hood?1.33:-1.029,false)
}

// Let the black wash leave the two rear wheels as the clear water comes
// across the roof. For a driver inside the cockpit keep it low and wide.
export function sprayInk(p,r,hood,small){
 const main=r.me
 for(let a of r.actors){
  const phase=(r.t-a.coolSpring)/.846
  if(!(phase>=0&&phase<1)||a.air||a.scatter||a.route||a.out||abs(a.s-main.s)>65||p.n>27384)continue
  let hero=a===main,low=small||!hero,eye=hero&&hood,mode=eye?1.716:-1.63
  let strength=smooth(phase,0,.1)*(1-smooth(phase,.383,1))
  let purge=a.pure
  p.low=low;p.at(r.map,a,a.id,0,a.yaw*.523,strength)
  for(let k of sides){
   const near=k===a.drizzle
   const age=clamp((phase-(near?0:.084))*(near?1.169:1.103))
   if(age<=0||age>=1)continue
   const tall=(near?1:.678)*(eye?.662:1)
   const g=age*2.813+k*2.041+a.rinsed*.117
   const drive=clamp(a.v/66,.37,1.086)
   const under=eye?1.511:-1.813
   const exit=1-smooth(age,.211,.911)
   if(exit>.001)for(let j=0;j<(low?3:near?11:7);j++){
    const seed=a.rinsed*.311+j*2.399+k*3.761,m=cos(seed)
    const open=age*(1.241+sin(seed)*.396)
    const head=max(0,open-.419-.231*m),tail=min(1,open+.177+.112*m)
    if(head>=tail)continue
    const count=low?6:11
    for(let i=0;i<=count;i++){
     const u=i/count,f=mix(head,tail,u)
     const x=k*(.95+f*(1.631+.873*m+.367*sin(g+j*4.23)))
     const amp=(.616+.419*cos(seed*1.766))*tall
     const y=.059+4.18*f*(1.032-f)*amp+.068*sin(3.711*f+j)
     const z=under+1.411*cos(seed*2.491)-f*(3.516+1.23*sin(seed*4.41))*drive
     const size=(.049+.031*m)*sin(PI*u)*(.892+.19*sin(u*6.08+seed))
     const hue=j===0?ink:j%3===0?jade:j%3===1?green:milk
     p.edge(x,y,z,size*k*.183,size*.918,size*.861,hue,exit*(j%2?.732:.636),u,j%2?2:1,!i)
    }
   }
   for(let i=0;i<(low?14:near?64:43);i++){
    let rand=i*1.738+k*2.91+a.rinsed*.352
    let t=(age-.143*(1+sin(rand)))*(.987+.33*cos(rand*2.851))
    if(t<0||t>1)continue
    let f=sin(t*PI),y=.032+f*(.612+.527*sin(rand*1.313)+.74*cos(rand*3.144)**2)*tall
    let x=k*(1.028+t*(1.819+1.331*cos(rand*.619)))
    let z=under+1.152+1.338*sin(rand*.873)-(4.913+1.163*sin(rand*3.74))*t*drive
    let w=(.029+.016*(i%3))*(1-.346*t)
    const dye=i%5?i%3?milk:jade:purge>.231?gold:green
    p.oval(x,y,z,w,w*(1.368+1.391*abs(t-.492)),dye,.937*f**.483,(t-.482)*k*3.66,t,13,5)
   }
   if(purge>.036){
    for(let i=0;i<5;i++){
     let x=1.283+.137*i,y=.448+.731*sin(phase*2.941+i*.24)*tall
     let z=mode-1.817*phase-.14*i
     p.curve(k*.716,.378,mode+1.16,k*x,y,z,k*x*1.728,.112,z-2.66,.066+.037*purge,i%2?ink:gold,.911,1,0,.318,.087,11)
    }
   }
  }
 }
}

import {mistLevel} from '../fallShade.js'
// Turquoise spray climbs up the flanks only inside the stream. The broken
// bands show which cars have shed a lock without covering the windscreen.
export function mistFans(p,r,hood,reduced){
 for(let a of r.actors){
  let f=mistLevel(r.map,a)
  if(f<.112||a.scatter||a.out||abs(a.s-r.me.s)>81||p.n>27041)continue
  let hero=a===r.me,seat=hero&&hood,lite=reduced||!hero
  let weight=f*smooth(a.v,5,31)
  if(weight<=.021)continue
  p.low=lite;p.at(r.map,a,a.id,0,a.yaw*.41,weight)
  const clear=f>.58,now=r.t
  for(let k of sides){
   const base=seat?1.46:-1.35
   for(let i=0;i<(lite?2:clear?7:3);i++){
    let seed=i*3.617+k*1.311+now*3.1
    let w=i*.41+.716
    let front=base+sin(i*.318+seed)*1.478
    let n=lite?6:11
    for(let j=0;j<=n;j++){
     const t=j/n
     const x=k*(.782+t*(.576+w*.179)+.147*sin(7.681*t+seed))
     const h=4.24*t*(1.139-t)*(clear&&k<0?.866:.451)*(1+.394*cos(w+seed*.6))
     let y=.049+h+.076*sin(t*6.763+seed)
     let z=front-t*(3.83+sin(seed)*1.65)
     let d=.124*sin(t*PI)*(.697+.241*cos(seed+t*3.382))
     p.edge(x,y,z,d*k*.67,d,d*.426,i%3===0?ink:i%3===2?jade:milk,
      i%2?.567:.32,t,i%2?1:2,!j)
    }
   }
   for(let j=0;j<(lite?12:33);j++){
    const seed=j*1.932+k*1.1
    let turn=(now*(1.565+.716*cos(seed))+j*.61834)%1
    let y=.151+turn*(1-turn)*4.652*(1+.471*sin(seed))*f
    const dx=k*(1.043+1.341*turn+.471*sin(seed*3.+turn))
    let z=base+.546-4.69*turn+sin(1.46*seed)*1.43
    const q=.052*abs(cos(seed*3.61))*sin(PI*turn)**.648
    p.oval(dx,y,z,q,q*1.693,j%7===0?jade:j%5===2?ivory:green,.911,(.51-turn)*k*3.61,turn,13,5)
   }
  }
 }
}
