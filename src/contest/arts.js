import {clamp,smooth} from '../data.js'
import {ivory,gold,honey,sides} from './paper.js'
import {glint,light,droplet,rise,curl,envelope,sparkDust} from './filaments.js'
import {bud,petal} from './ornament.js'
import {variation} from './gestures.js'
const {cos,sin,PI,abs,min,max}=Math
const newLeaf=[.672,.874,.343],willow=[.341,.678,.369],jade=[.295,.87,.741],frost=[.831,.992,.897],pine=[.092,.384,.372]
const rouge=[.974,.454,.458],shell=[1,.855,.764]

// 折柳. Bend towards the departing lane. The twig and each successive
// leaf react later than the chassis; retain the direction at button-down.
function willowSwitch(p,a,t,g){
 const [dark,deep,mid,pale,rim]=p.w
 const delta=a.dodgeDir||1
 const follow=rise(t,.011,.375)*(1-.64*smooth(t,.539,1))
 const speed=1-smooth(t,.319,.777)
 for(let k of sides){
  const sx=k*.819,sy=.348,sz=-1.667
  const n=p.low?9:17
  for(let j=0;j<(p.low?2:4);j++){
   const lead=j===0
   for(let i=0;i<=n;i++){
    const u=i/n,q=u*follow
    const v=.118*j,w=(lead?.113:.056)*(.144+sin(PI*u))*(1-u*.744)
    const curve=sin(q*PI*1.217+v)
    const x=sx-delta*q*(2.742+v+g.levels[j+1]*.12)+k*curve*.381
    const y=sy+.329*q+q*(.527+.066*j)*curve+.208*sin(u*7.216-4*t+v+g.phase)+v
    const z=sz-u*(1.426+v*1.617)+.53*sin(PI*u+.557*t)
    const c=lead?dark:j===1?newLeaf:j===2?mid:ivory
    p.edge(x,y,z,w*.421,w*(.549+.388*curve),w*1.474,c,.94*(1-.391*u),u*1.57,lead?7:j===2?0:2,i===0)
   }
  }
  for(let j=0;j<(p.low?6:12);j++){
   const u=j/12+.054,q=u*follow,curve=sin(q*PI*1.217)
   const x=sx-delta*q*(2.742+g.levels[1]*.12)+k*curve*.381
   const y=sy+.329*q+q*.527*curve+.208*sin(u*7.216-4*t+g.phase)
   const z=sz-u*1.426+.53*sin(PI*u+.557*t)
   const dir=(delta>0?PI:0)+delta*((j%2?1:-1)*(.49+.33*sin(u*9.935+g.phase))+1.19*t)
   const w=.631+.163*sin(j*2.39+g.phase)
   bud(p,x,y,z-.03,w,dir,j%2?willow:newLeaf,.96,.112,honey,.061)
   if(j%4===1&&!p.low)glint(p,x,y,z-.06,.166,honey,speed,.193*delta)
  }
 }
 if(!p.low)for(let i=0;i<16;i++){
  const u=clamp((t-i*.023)*1.62)
  if(!u||u===1)continue
  const x=-delta*(.239+(1.44+.156*i)*rise(u,0,1))
  const y=.26+sin(PI*u)*(.482+.112*(i%9)),z=-2.064-1.827*u+.81*cos(i*3.18)
  p.oval(x,y,z,.147,.037,i%3?newLeaf:mid,sin(PI*u),delta*(4.93*u+i),5.44*u,11,5)
 }
}

// 燕起. A forked tail holds the launch arc; outer primaries peel away
// one by one when the car starts to rise.
function swifts(p,a,t,g){
 const [dark,deep,mid,pale,rim]=p.w
 const spread=rise(t,0,.241)
 for(let k of sides){
  const pulse=t*3.651+g.phase*.097+k*g.run
  const hinge=.731+.637*cos(pulse)
  const x=k*(1.143+.482*spread),y=.691+.238*sin(pulse),z=-1.675
  const n=p.low?4:7
  for(let i=0;i<n;i++){
   const f=i/n
   const length=(1.767-.914*f)*spread*g.reach
   const tx=x+k*length*(.526+.514*cos(f*1.27+hinge*.419))
   const ty=y+length*(hinge*.751-f*.627)-t*t
   const tz=z-1.617*f-.436-.612*t
   const mx=(x+tx)*.5,my=(y+ty)*.5+.439*(1-f)
   p.curve(k*.916,y-.156,z+.19,mx,my,(z+tz)*.53,tx,ty,tz,
    .187-.093*f,i===0?dark:i%2?deep:mid,.961,7,0,.411,.012,9)
   p.curve(k*.916,y-.112,z+.17,mx,my+.034,(z+tz)*.53-.054,tx,ty,tz-.044,.028,
    i%2?gold:ivory,.919,2,0,.134,.04)
   if(i%2===1&&!p.low)glint(p,tx,ty,tz-.039,.172,honey,.883,.312*k)
  }
  for(let i=0;i<2;i++){
   const tx=x+k*(.431+.824*i)*spread,ty=.211-1.391*t,tz=-4.182
   p.curve(k*.387,.427,-2.131,x,.129,-2.519,tx,ty,tz,.161,i?deep:dark,.932,0,0,.351,.008)
   p.curve(k*.412,.463,-2.147,x,.185,-2.576,tx,ty,tz,.027,i?rim:honey,.961,2,0,.46,.103)
  }
  if(!p.low)for(let j=0;j<10;j++){
   const u=clamp((t-.046*j)*1.61)
   if(!u||u===1)continue
   const px=x+k*u*(.691+.128*j),py=y+(.121+.069*j)*sin(PI*u)-1.627*u*u
   const pz=z-2.163*u
   bud(p,px,py,pz,.491+.083*g.levels[j],1.52+k*u*2.038,j%2?ivory:pale,sin(PI*u),.121,honey)
  }
 }
}

// 化劲. Two opposed brush heads carry one another's colours. In the
// calm interval only the fine edge and its reflection remain visible.
function yielding(p,a,t){
 const [dark,deep,mid,pale,rim]=p.w
 const start=rise(t,0,.147)
 const hit=smooth(a.guardBeat||0,.083,.499)
 const energy=max(1-smooth(t,.116,.311),hit)
 const xrad=1.201+(.213+.289*energy)*start,zrad=2.296+.449*start
 const theta=t*7.572+.468*start
 const span=PI*(.877+.166*energy)
 const n=p.low?12:26
 for(let k of sides){
  const phase=theta+(k>0?0:PI),base=k>0?deep:ivory,edge=k>0?honey:dark
  for(let j=0;j<(p.low?2:4);j++){
   const band=j>0,shift=j===1?-.779:j===2?.836:j===3?1.62:0
   for(let i=0;i<=n;i++){
    const u=i/n,angle=phase+u*span,V=sin(u*PI)
    const xx=cos(angle),zz=sin(angle)
    const depth=.151+.24*energy
    const h=depth*(.171+.918*V**.539)*(.326+.817*u)
    const d=h*shift
    const y=.374+(1+cos(angle*2+theta))*.143+.127*energy
    const w=band?.024+.017*energy:h
    p.edge((xrad+d*.342)*xx,y+d*.747,(zrad+d*.342)*zz,
     w*.46*xx,w*.957,w*.46*zz,band?j===1?edge:j===2?gold:mid:base,
     (.475+.471*energy)*(.217+.831*V**.472),u*2.917,band?2:7,i===0)
   }
  }
  const end=phase+.841*span
  const x=xrad*cos(end),y=.374+(1+cos(end*2+theta))*.143+.127*energy,z=zrad*sin(end)
  const r=.091+.041*energy
  p.oval(x,y,z-.031,r,r,edge,.941,end,.173,6,9)
  p.oval(x,y,z-.062,r*.579,r*.588,base,.973,end,.217,1,8)
  glint(p,x,y,z-.111,.136+.196*energy,honey,.553+.377*energy,end)
  if(hit>.051&&!p.low){
   for(let i=0;i<9;i++)sparkDust(p,i,1.01*k,.308,-1.557,(i*.114+t*3.876)%1,.39+.114*i,.64+.069*i,i%3?jade:honey,hit,k)
  }
 }
}

// 聚气. The current starts wide and loose, arriving in three packets.
// End all paths at the rear vents rather than on the driver's sightline.
function drawBreath(p,a,t,g){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?8:16
 for(let k of sides){
  const hx=k*.762,hy=.483,hz=-2.142
  for(let j=0;j<(p.low?3:6);j++){
   const start=j*.047+(k*g.k>0?.011:.072)
   const u=clamp((t-start)*1.741)
   if(!u||u===1)continue
   const ph=j*2.367+g.phase
   for(let pass=0;pass<(p.low?1:2);pass++){
    for(let i=0;i<=n;i++){
     const f=i/n,r=clamp(1-u+.441*(1-f)),s=r*r
     const theta=ph+k*5.611*r
     const x=hx+k*r*(2.426+.822*cos(theta))
     const y=hy+r*(.876+.789*sin(theta))+.337*sin(r*PI)
     const z=hz-r*(.411+1.197*cos(theta))-.411*s
     const w=(pass?.031:.141)*(.053+.964*sin(f*PI))*(1-.464*s)
     p.edge(x,y+.048*pass,z-.056*pass,.319*w,.847*w,w*.629,
      pass?honey:j%2===0?mid:jade,(.261+.714*f)*sin(u*PI),f*1.591,pass?2:7,i===0)
    }
   }
   const q=1-u,theta=ph+k*5.611*q
   const x=hx+k*q*(2.426+.822*cos(theta)),y=hy+q*(.876+.789*sin(theta))+.337*sin(q*PI)
   const z=hz-q*(.411+1.197*cos(theta))-.411*q*q
   droplet(p,x,y,z,.138,.634*k,1.25,j%3?frost:rim,sin(u*PI))
   if(!p.low)glint(p,x,y,z-.114,.185,honey,sin(u*PI),-.629*k)
  }
  const pressure=envelope(t,.119,.471,.776,.977)
  light(p,hx,hy,hz-.128,.589,jade,.69*pressure)
  curl(p,hx,hy,hz-.087,.711*(1-t),.643*(1-t),k,5.269*t,7.33,.087,jade,pressure,7,17,.236,frost)
  glint(p,hx,hy,hz-.151,.516*pressure,ivory,pressure,k*.147)
 }
}

// 逐风. Two sections of cloud travel past the flanks. Thin torn
// filaments continue downstream while the second surge is under way.
function gust(p,a,t,g){
 const [dark,deep,mid,pale,rim]=p.w
 const energy=1-smooth(t,.166,.551)
 const n=p.low?11:23
 for(let k of sides){
  for(let j=0;j<(p.low?2:5);j++){
   const ph=g.phase+j*.838,base=1.027+j*.126
   for(let i=0;i<=n;i++){
    const u=i/n
    const turn=sin(4.783*u-7.359*t+ph)
    const v=sin(PI*u),w=(.037+.073*energy)*(1-.114*j)*(.136+.886*v)
    const x=k*(base+.715*u+.351*u*turn+.39*u*u)-.663*u*a.steer
    const y=.234+.081*j+.237*u+.284*u*cos(5.541*u-8.633*t+ph)
    const z=1.461-u*(6.241+.381*j+.737*energy)
    p.edge(x,y,z,w*.931,w*turn,.063,j===0?deep:j%2?ivory:mid,(.557+.434*energy)*v,u*3.42-4.691*t,j%2?2:0,i===0)
   }
  }
  for(let j=0;j<(p.low?1:3);j++){
   const u=(t*3.264+.337*j+.284+g.run*k)%1
   const r=(.281+.246*energy)*(.783+.293*u)
   const x=k*(1.286+.918*u)-a.steer*.527*u,y=.461+.153*j+.137*cos(6.691*u+g.phase)
   const z=1.211-u*6.446
   const w=sin(PI*u)*(.61+.371*energy)
   curl(p,x,y,z,r,r*.619,k,1.416+2.939*u,7.356,.112,mid,w,7,16,.177,ivory)
   for(let l=0;l<2;l++){
    p.curve(x+.11*k,y+.091*l,z,x+k*.472,y-.128+.084*l,z-1.256,x+k*.91,y+.146+.061*l,z-2.341,.061-l*.033,l?honey:rim,w,l?2:8)
   }
   if(!p.low)glint(p,x-.19*k,y+.144,z-.137,.179,honey,w,.414)
  }
 }
}

// 回春. Ink follows the seam of the car from rear to front. Each bud
// opens on the outward stroke, losing its petals into the slipstream.
function spring(p,a,t,g){
 const [dark,deep,mid,pale,rim]=p.w
 for(let k of sides){
  const n=p.low?8:17
  const q=rise(t,.026,.51)
  for(let j=0;j<2;j++){
   for(let i=0;i<=n;i++){
    const u=i/n,d=q*u,th=d*3.966+g.phase*.079
    const x=k*(.426+1.148*sin(.146+2.387*d)+.136*j)
    const y=.215+.721*d+.218*sin(th*2)
    const z=-2.531+3.786*d
    const w=(.043+.063*(1-u))*(j?.391:1)
    p.edge(x,y+.051*j,z-.041*j,w*.431,w,.071,j?gold:d<.46?pine:deep,.965,u*1.732,j?2:7,i===0)
   }
  }
  const count=p.low?4:8
  for(let i=0;i<count;i++){
   const d=(i+.741)/count
   const age=clamp((t-.029-.291*d)*1.683)
   if(age===0)continue
   const th=d*3.966+g.phase*.079
   const x=k*(.426+1.148*sin(.146+2.387*d))
   const y=.243+.721*d+.218*sin(th*2),z=-2.562+3.786*d
   const rise0=rise(age,.014,.33),len=(.333+.174*g.levels[i])*rise0
   const dir=k>0?.361+1.277*(i%2):PI-.361-1.277*(i%2)
   bud(p,x,y,z,len,dir,i%2?willow:newLeaf,.97,.226,frost)
   if(i%2===0){
    const v=rise(age,.167,.528)
    const cx=x+k*len*.271,cy=y+.217*rise0,cz=z-.134
    petal(p,cx,cy,cz,(.191+.131*abs(g.levels[i]))*v,dir+age*.74,i%4?shell:rouge,5,.446)
    glint(p,cx,cy,cz-.043,.212,honey,sin(age*PI),dir)
   }
  }
  const f=envelope(t,0,.316,.738,1)
  p.curve(k*.356,.174,-2.548,k*2.669,.143,-1.453,k*1.337,1.112,1.71,.299,jade,f*.692,8)
  if(!p.low)for(let j=0;j<12;j++){
   const u=clamp((t-.193-j*.031)*2.156)
   if(u===0||u>=1)continue
   const x=k*(1.417+.913*u+.462*cos(j*4.37+g.phase))
   const y=.191+(.861+.133*(j%6))*sin(u*PI)
   p.oval(x,y,-1.908-1.471*u+.596*sin(j*3.446),.059,.133,j%2?rouge:shell,sin(u*PI),u*4.73+j,u*4.27,11,6)
  }
 }
}
const designs=[willowSwitch,swifts,yielding,drawBreath,gust,spring]
export function secondary(p,a,hit){
 const g=variation(hit),t=hit.age/hit.life
 p.al*=envelope(t,0,.073,.708,1)*(a.bot?.698:1)
 if(g)p.seq+=g.grain*4.571
 if(p.al>.014)designs[hit.side](p,a,t,g)
}
