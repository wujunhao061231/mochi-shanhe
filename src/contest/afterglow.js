import {smooth,clamp,mod} from '../data.js'
import {washes,gold,honey,cinnabar} from './paper.js'
const {min,max,abs,sin,PI}=Math
const size=6
const jade=[.224,.957,.811],ice=[.459,.918,1],bamboo=[.593,.812,.364],scarlet=[1,.364,.132]
const item=[jade,ice,honey,[.274,.667,.948],bamboo,scarlet]
const tincture=washes.map(([soot,deep,colour,pale,rim,spark],id)=>{
 let pigment=colour.map((c,i)=>.391*c+.426*spark[i]+.183*rim[i])
 let peak=max(...pigment)
 return id===62?jade:pigment.map(c=>.83*(c/peak)**2+.129*c)
})

// No dynamic lights, screen bloom or extra pass. The nearby pigment is
// evaluated in the road's own material, using its grain and wetness. The
// vertical term keeps a passing stroke off the deck underneath a bridge.
export const reflectDye=`
  if(inkCount>0 && overhead>.0){
   vec3 wetDye=vec3(0.);
   vec3 aim=normalize(cameraPosition-pRoad);
   float irregular=.818+.364*stroke+.428*(dry-.51);
   for(int i=0;i<6;i++){
    if(i>=inkCount)break;
    vec4 lamp=inkPlace[i],tone=inkTone[i];
    vec3 offset=pRoad-lamp.xyz;
    float range=dot(offset,offset)+offset.y*offset.y*.68;
    float reach=lamp.w;
    float lit=max(0.,1.-range*reach);
    float streak=max(0.,dot(offset,aim));
    float r2=max(0.,range-.739*streak*streak);
    float gleam=max(0.,1.-r2*reach*(2.831+1.397*flake));
    wetDye+=tone.rgb*(lit*lit*(.417+.482*stroke)+gleam*gleam*irregular*(.277+wet*.817));
   }
   diffuseColor.rgb+=wetDye/(vec3(1.)+wetDye*1.473)*overhead*(.667+.574*irregular);
  }
`
export function reflectedInk(){
 const uniforms={inkCount:{value:0},inkPlace:{value:new Float32Array(size*4)},inkTone:{value:new Float32Array(size*4)}}
 const eligible=new Float32Array(size)
 const pos=uniforms.inkPlace.value,dye=uniforms.inkTone.value
 const sample={}
 let map,me,n,slot,lowest
 function next(){
  lowest=eligible[0];slot=0
  for(let i=1;i<size;i++)if(eligible[i]<lowest){lowest=eligible[i];slot=i}
 }
 function drop(o,x,z,h,r,c,intensity,priority=1){
  let k=o.route?map.forks[o.route-1]?.scale||1:1
  let s=o.s+z/k
  let d=mod(s-me.s+map.L*.5,map.L)-map.L*.5
  if(d<-18||d>73||intensity<.005||!c)return
  let rating=priority*intensity/(1+.00132*d*d)
  if(n===size&&rating<=lowest)return
  let f=o.route&&map.forks[o.route-1],on=mod(s,map.L)
  if(f&&(on<f.s||on>f.e))return
  const q=map.sample(s,o.x+x,0,sample,o.route)
  if(q.gap)return
  const j=n<size?n++:slot
  const i=j*4
  pos[i]=q.x;pos[i+1]=q.y+h;pos[i+2]=q.z;pos[i+3]=1/(r*r)
  for(let a=0;a<3;a++)dye[i+a]=c[a]*intensity
  eligible[j]=rating
  if(n===size)next()
 }
 return {uniforms,update(r,prefs){
  n=0;uniforms.inkCount.value=0
  if(!r?.duel||!prefs?.fx||!prefs.quality)return
  map=r.map;me=r.me
  for(const a of r.actors){
   if(a.done||a.out||a.scatter||a.h>3.2)continue
   const user=a===me,b=a.focus
   let h=a.h+.635
   if(a.skill&&b){
    let id=a.id,blade=id===62
    let dwell=blade?1-smooth(b.age,b.launch+.466,b.launch+1.101):1-smooth(b.age,.567,1.478)
    let peak=blade?0:smooth(b.glow||0,0,.57)
    if(blade)for(let j=0;j<3;j++)peak+=max(0,1-abs(b.age-b.launch-j*.326+.061)*5.76)**2
    let tone=tincture[id],w=smooth(b.age,0,.264)*smooth(a.skill,0,.39)
    const power=w*(.035+.082*dwell+.151*peak)*(.929+.064*sin(b.age*14.12))
    const glow=blade?dwell*power:power
    if(user){
     const spread=blade?1.974:1.297
     for(let side=-1;side<=1;side+=2){
      drop(a,spread*side,blade?-1.313+2.51*peak:-1.228,h,3.054+peak*.412,tone,glow,1.67)
     }
    }else drop(a,0,-.73,h,4.273,tone,glow)
   }
   if(a.parryArc||a.ward||a.sail){
    let moment=a.parryArc?1:a.ward?smooth(a.ward,0,.181):smooth(a.sail,0,.403)
    drop(a,0,-1.015,h,3.991,a.sail?jade:gold,(a.parryArc?.127:.061)*moment)
   }
  }
  for(const m of r.duel.shots){
   if(m.wind>0||m.spent)continue
   const strength=m.mode==='sword'?.21:.117
   drop(m,0,-.613,.583,2.356,tincture[m.id],strength*smooth(m.life-m.age,0,.214),1.15)
  }
  if(r.runes){
   for(let m of r.runes.things)drop(m,0,0,.471,min(4.56,2.07+.376*m.radius),item[m.type],.124*smooth(m.age,0,.134)*smooth(m.until-m.age,0,.207))
   for(let f of r.runes.fx)if(f.owner){
    let u=clamp(f.age/f.life)
    drop(f.owner,0,-1.146,.489+f.owner.h,3.648,item[f.type],.138*sin(PI*u),1.29)
   }
  }
  for(let q of r.duel.drops){
   let u=smooth(q.age/q.life,0,.593)
   if(u>=1||q.kind==='rail'||q.kind==='nick')continue
   let c=q.kind==='deflect'||q.kind==='catch'?jade:item[q.tool]||tincture[q.id]||honey
   const hit=q.kind==='impact',impact=hit&&(q.source===0||q.owner===me)
   drop(q,0,q.speed*q.age/(1+1.97*q.age),.438,(impact?3.798:2.611)+1.381*u,c,(1-u)*(impact?.761:.324)*q.power,impact?3.13:1.45)
  }
  uniforms.inkCount.value=n
 }}
}
