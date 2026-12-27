import {clamp,mix,rng,smooth} from '../data.js'
import {sides,honey,ivory,milk,gold,ink,cinnabar} from './paper.js'
import {glint,light} from './filaments.js'
import {spine} from './passage.js'

const {sin,cos,abs,sqrt,floor,ceil,min,max,PI}=Math
const sea=[.48,.946,.992],bamboo=[.779,.985,.481],ember=[1,.591,.162],vermilion=[1,.314,.168]
const jade=[.342,1,.789],ash=[.976,.833,.706],pink=[1,.643,.799],sky=[.674,.81,1]
const smoked=[.06,.155,.188],spruce=[.039,.284,.217],umber=[.371,.128,.076]
const theme={
 kick:[jade,honey,umber],flock:[ember,honey,smoked],bow:[honey,ivory,spruce],lance:[vermilion,honey,umber],surge:[sea,milk,smoked],
 spool:[sky,pink,smoked],silk:[ivory,honey,spruce],
 dragon:[sea,milk,smoked],sword:[jade,honey,spruce],leaf:[bamboo,ivory,spruce],
 reply:[honey,milk,cinnabar],knot:[vermilion,honey,umber],bead:[honey,ivory,umber],
 type:[ivory,ember,ink],ball:[pink,honey,umber],arc:[sea,honey,ink],tiger:[ember,honey,umber]
}
const shine={1:ember,3:honey,4:pink,9:sea,12:honey,13:vermilion,15:sky,16:pink,19:ember,21:sea,29:sea,32:vermilion,35:ember,36:pink,40:ash,44:jade,50:cinnabar,56:pink}
const random=rng(3748253)
const seeds=Array.from({length:277},(_,i)=>{
 const angle=2.3999632*i+random()*.441
 return {x:cos(angle),y:sin(angle),a:random(),b:random(),c:random(),d:random(),e:random(),f:random()}
})
// A cut drop with a tapered tail. Both edges have the same local UVs
// even if hundreds of other brush strokes are culled on the next frame.
export function fleck(p,x,y,z,tx,ty,tz,w,c,a){
 if(a<.029||w<.0028)return
 const t=w/sqrt(tx*tx+ty*ty+.00001)
 const u=-ty*t,v=tx*t
 p.edge(x-tx,y-ty,z-tz,u*.73,v*.73,0,c,a,0,13,true)
 p.edge(x+tx,y+ty,z+tz,u*1.224,v*1.224,0,c,a,1,13)
}
// Height at the sampled instant, not the current height of the head.
// A dragon and a ball shed their pigment from different trajectories.
function altitude(m,t,ph){
 switch(m.mode){
  case 'kick':return 1.04+.934*sin(PI*clamp(t/m.reach))
  case 'flock':return 1.264+.164*sin(t*13.89+ph)
  case 'bow':return 1.461+.356*sin(PI*clamp(t/.842))
  case 'spool':return 1.073+.246*sin(8.03*t)
  case 'lance':return 1.373
  case 'silk':return .914+.14*sin(t*10.832)
  case 'surge':return .674+.196*sin(t*13.32+2*m.side)
  case 'sword':return 1.134+.342*(1-smooth(t,0,.271))
  case 'dragon':return .534+(.586+.219*cos(3.727*t+ph+.34*m.side))*smooth(t,0,.109)
  case 'ball':return 1.09+.182*sin(t*6.39)
  case 'bead':return 1.044+cos(t*9.42)*.16
  case 'leaf':return .942+.193*cos(t*7.14+ph)
  case 'type':return 1.234+.181*cos(t*9.619+m.i*1.389)
  case 'tiger':return 1.127
  case 'slice':return .711+.311*sin(t*6.267)
  case 'back':return .414+.193*sin(t*8.371)
  case 'fan':return m.id===12?.817:m.id===19?.957:.597
  case 'reply':return .937
 }
 return 1.031
}
const interval={kick:.292,flock:.256,bow:.29,spool:.33,lance:.25,silk:.39,surge:.341,sword:.332,leaf:.306,dragon:.398,ball:.423,knot:.328,bead:.337,fan:.272,arc:.271,tiger:.288,type:.301,slice:.245,reply:.329,back:.396}
function profile(p,m,range,n,length,span,elapsed,direction){
 const q=p.passage,L=q.tape
 const dots=q.center||(q.center=new Float32Array(32*8))
 const k=m.side||direction||1,id=m.id,mode=m.mode
 const ph=(p.inkTail?.phase||0)+m.i*.729
 const wave=mode==='fan'||mode==='back'
 const blade=mode==='sword'||mode==='bow'||mode==='lance',silk=mode==='silk'||mode==='spool'||mode==='ball'||mode==='knot'||mode==='slice'
 const spread=silk?.587:mode==='dragon'?.777:blade?.277:mode==='bead'?.593:.414
 const track=wave?direction*.866:0
 for(let i=0;i<=n;i++){
  const u=i/n,delay=u*length,age=m.age-delay,f=clamp((delay+elapsed)/span)
  const at=i*6,j=i*8,wind=ph+age*(blade?15.895:silk?12.143:17.824)
  const sw=spread*(blade?.347:.238)+spread*f
  const dx=track*L[at+5]+sw*sin(wind)*k
  const y=altitude(m,age,ph)
  const tail=sin(u*PI),bend=wave?0:tail*(.911+.242*k*cos(5.97*age+ph))
  const rise=mode==='dragon'?.364:blade?.443:silk?.681:.421
  const z=L[at+2]+dx*L[at+4]-(wave?.716:.347)
  const depth=range+z
  const open=p.tailRear?smooth(-depth,-4.6,3.4):smooth(depth,-3.72,3.537)
  dots[j]=L[at]+dx*L[at+3];dots[j+1]=L[at+1]+max(.173,y+sw*cos(wind)+rise*bend)
  dots[j+2]=z
  dots[j+3]=open*(1-smooth(f,.17,1))*smooth(age,0,.053)
  dots[j+4]=f;dots[j+5]=wind
  dots[j+6]=L[at+1];dots[j+7]=dx
 }
 return dots
}

function brush(p,m,line,n,lit,paper,base,amp){
 const k=m.side||1,mode=m.mode
 const sword=mode==='sword'||mode==='bow'||mode==='lance',wave=mode==='fan'||mode==='back'
 const silk=mode==='silk'||mode==='spool'||mode==='ball'||mode==='knot'||mode==='slice'
 const leaf=mode==='leaf'
 const layers=p.low?2:sword||silk?5:4
 const thick=sword?.296:wave?.302:mode==='arc'?.472:silk?.371:.319
 const grain=(p.inkTail?.grain||0)*2.618
 // Screen-facing nib follows the tangent projected into the chase
 // camera. Camera pitch keeps the long, flat parts of the line open.
 for(let j=0;j<layers;j++){
  let old=0,oldY=0
  for(let i=0;i<=n;i++){
   const idx=8*i,b=max(0,idx-8),e=min(n*8,idx+8)
   const u=i/n,f=line[idx+4],wavelet=line[idx+5]
   const x=line[idx],y=line[idx+1],z=line[idx+2]
   let dx=line[e]-line[b],dy=line[e+1]-line[b+1]+.307*(line[e+2]-line[b+2])
   const r=1/sqrt(dx*dx+dy*dy+.000001)
   let nx=-dy*r,ny=dx*r
   if(old*nx+oldY*ny<0){nx=-nx;ny=-ny}
   old=nx;oldY=ny
   const pulse=.824+.11*sin(wavelet*2.34-k*.553)+.109*cos(wavelet*4+grain)
   const w=thick*(1-.678*f)*pulse*(.567+.433*smooth(f,0,.213))
   let width=j===0?w*1.892:j===1?w*.822:j===2?w*.316:j===3?.042:.022
   const drift=j===0?0:j===1?.089:j===2?.274+.179*sin(wavelet*1.15):j===3?-.524-.657*sin(wavelet):1.193+.726*sin(wavelet)
   let amount=drift*w*k
   if(silk&&j>=2)amount+=.281*sin(j*2.648+wavelet)
   if(leaf&&j>1)amount+=.145*cos(wavelet)
   const c=j===0?base:j===1?lit:j===2?paper:j===3?lit:ivory
   let alpha=amp*line[idx+3]*(j===0?.731:j===1?.969:j===2?.882:.778)
   if(j===4)alpha*=.56+.44*cos(wavelet)
   p.edge(x+nx*amount,y+ny*amount,z-j*.016,nx*width,ny*width,0,c,alpha,f*2.863+grain,
    j===0?8:j===1?12:j===2&&silk?11:2,!i)
  }
 }
}

function grains(p,m,line,n,span,length,elapsed,density,lit,paper,base,amp,dir){
 const mode=m.mode
 const blade=mode==='sword'||mode==='bow'||mode==='lance',water=mode==='dragon'||m.id===9||mode==='arc'
 const silk=mode==='silk'||mode==='spool'||mode==='ball'||mode==='knot'||mode==='slice'
 const leaf=mode==='leaf'
 const baseSeed=(m.n*59+floor(277*(p.inkTail?.grain||0))+(dir<0?71:0))%277
 const t=m.age+elapsed
 const step=span/density,last=floor(m.age/step),first=max(0,ceil((m.age-length)/step))
 for(let j=last;j>=first;j--){
  const v=seeds[(baseSeed+j*19)%277],born=(j+v.a*.776)*step
  const back=m.age-born
  if(back<0)continue
  const life=span*(.531+v.d*.511),age=t-born,f=age/life
  if(f<=0||f>=1)continue
  const q=min(n-.0001,n*back/length),i=floor(q),l=i*8,u=q-i
  const a=mix(line[l+3],line[l+11],u)
  const alpha=a*amp*smooth(f,0,.077)*(1-smooth(f,.486,1))
  if(alpha<.033)continue
  const x=mix(line[l],line[l+8],u),y=mix(line[l+1],line[l+9],u),z=mix(line[l+2],line[l+10],u)
  const below=mix(line[l+6],line[l+14],u)+.06
  const k=v.x>=0?1:-1
  const drift=(.189+f*(.826+1.311*v.c))*(water?1.393:blade?.836:leaf?1.336:1.147)
  const tangent=2.5*(v.a-.5)
  const lift=.378+.497*age+v.e*1.504
  const dx=v.x*drift+(silk?.264*f*sin(8.93*f+v.b*4.16):0)
  const dy=v.y*drift+lift*f-9.51*age*age
  const px=x+dx,py=y+dy,pz=z+.534*v.x+age*(v.c*6.18+1.771)
  if(py<below)continue
  const thin=v.f<.329,grain=v.b**2
  const radius=(.046+.114*grain)*(1-.298*f)*(blade?.951:leaf?1.241:1)*(1+.437*smooth(Math.abs(z),2,21))
  const gleam=(.717+.283*sin(26.171*age+v.b*7.16)**2)
  const colour=thin?(v.c>.4?paper:ivory):v.d<.179?base:v.c<.241?p.w[2]:lit
  if(thin||blade&&v.f<.623){
   // Fresh filings inherit a part of the local travel direction, then
   // curl away. A few bright tips fragment into dry grains.
   const tx=line[l]-line[l+8],tz=line[l+2]-line[l+10]
   const ty=line[l+1]-line[l+9]
   const rate=(blade?1.367:water?.612:.954)*(.619+v.b)*(.376+.624*(1-f))/max(.385,sqrt(tx*tx+ty*ty+tz*tz))
   const sx=tx*rate+.118*v.x,sy=ty*rate+.073*v.y-.094*f,sz=tz*rate
   const w=radius*(blade?.552:.461)
   fleck(p,px,py,pz,sx,sy,sz,w,colour,alpha*gleam)
   if(!p.low&&grain>.407)fleck(p,px+sx,py+sy,pz+sz,.052,.017,0,w*.914,milk,alpha)
  }else if(leaf&&v.f>.754&&!p.low){
   const th=4.537*f*k+v.e*5.58,tx=cos(th)*radius*2.402,ty=sin(th)*radius*2.402
   fleck(p,px,py,pz,tx,ty,.124*v.y,radius,colour,alpha)
   fleck(p,px,py,pz-.016,tx*.922,ty*.921,.117*v.y,radius*.169,paper,alpha)
  }else{
   const fy=v.y*.577+.746-1.916*age
   const w=radius*(water?1:.836)
   fleck(p,px,py,pz,w*(v.x+tangent*.364),w*fy,w*v.y,w*.973,colour,alpha*gleam)
   if(!p.low&&v.e>.746){
    if(water)fleck(p,px-.022,py+.033,pz-.05,.017,.034,0,w*.344,ivory,alpha)
    else light(p,px,py,pz,w*2.737,lit,alpha*.411)
   }
  }
 }
}
export function flowing(p,m,range,player,elapsed=0){
 const mode=m.mode,span=interval[mode]
 if(!span||!m.trace||elapsed>=span||p.n>27440)return
 const distance=abs(range),own=m.from===player
 if(distance>(own?99:64)||!own&&p.quiet&&distance>22)return
 const small=p.low||(!own&&distance>16)||p.n>20590
 const low=small||p.quiet||p.n>15360
 const n=low?10:mode==='dragon'||mode==='leaf'||mode==='bead'?30:mode==='sword'?23:19
 const length=spine(p,m,span,n)
 if(!length)return
 const family=theme[mode],w=p.w
 const lit=family?.[0]||shine[m.id]||w[4]
 const paper=family?.[1]||honey
 const base=family?.[2]||w[1]
 const wave=mode==='fan'||mode==='back'
 const amp=(own?1:p.quiet?.389:.691)*smooth(length,0,.043)*(1-smooth(distance,own?48:28,own?105:66))
 const density=low?(own?33:12):wave?45:mode==='sword'?57:mode==='dragon'?112:86
 for(let k=wave?-1:1;k<=1;k+=2){
  const dots=profile(p,m,range,n,length,span,elapsed,k)
  brush(p,m,dots,n,lit,paper,base,amp)
  if(!wave)curling(p,m,dots,n,lit,paper,base,amp)
  grains(p,m,dots,n,span,length,elapsed,density,lit,paper,base,amp,k)
  if(!elapsed&&!low){
   const f=amp*smooth(m.age,0,.093)*(1-smooth(m.age,.183,.481))
   const x=dots[0],y=dots[1],z=dots[2]
   light(p,x,y,z,1.379,lit,f*.592)
   glint(p,x+.024,y,z-.056,.539,paper,f,k*.176)
  }
 }
}

// A strand of spray turns back under the wave. Its transverse component
// reads from directly behind, where perspective can hide a long streak.
// Keep small clusters of grains near the torn edges of the same strand.
function curling(p,m,line,n,lit,paper,base,amp){
 const mode=m.mode
 if(p.low||p.quiet||p.n>20207||!['kick','flock','sword','leaf','dragon','ball','bead','knot','arc','type','reply','silk','bow','lance','surge','spool'].includes(mode))return
 const metal=mode==='sword'||mode==='bow'||mode==='lance',water=mode==='surge'||mode==='dragon'||mode==='arc'
 const phase=(p.inkTail?.phase||0)+m.i*1.786
 const dir=m.side||1,f=1+(p.inkTail?.run||0)
 const folds=metal?1:2
 const birth=.163+.837*smooth(m.age,.053,.251)
 amp*=.517+.483*birth
 for(let j=0;j<folds;j++){
  const k=j?-dir:dir
  for(let layer=0;layer<3;layer++){
   for(let i=0;i<=n;i++){
    const idx=i*8,u=i/n,age=line[idx+4]
    const a=u*11.46*f+phase-m.age*(metal?12.481:8.882)+j*2.671
    const billow=sin(u*PI)**.637
    const radius=(water?.921:metal?.511:mode==='leaf'?.596:.743)*billow*birth
    const wr=cos(a),sn=sin(a)
    const x=line[idx]+k*radius*(wr*.763+.363)
    const y=line[idx+1]+radius*(sn*.631+.541)
    const z=line[idx+2]-.281-.124*j
    const thick=(metal?.123:water?.214:.139)*birth*(.336+.714*billow)*(.756+.314*cos(a*2.457))
    const w=thick*(layer===0?1.48:layer===1?.539:.143)
    const offset=layer===0?0:layer===1?.17:-.713
    let c=layer===0?water?p.w[2]:base:layer===1?lit:paper
    const nx=k*wr,ny=sn
    const opacity=line[idx+3]*amp*(.48+.49*billow)
    p.edge(x+nx*offset*thick,y+ny*offset*thick,z-.039*layer,w*nx,w*ny,0,c,opacity,age*2.83,layer===0?0:layer===1?7:2,!i)
   }
  }
  for(let i=1;i<=n-1;i++){
   const idx=i*8,u=i/n
   const a=u*11.46*f+phase-m.age*(metal?12.481:8.882)+j*2.671
   const v=seeds[(m.n*17+i*3+j*71)%277]
   const radius=(water?1.001:metal?.689:mode==='leaf'?.718:.893)*sin(u*PI)**.637*birth
   const dx=k*radius*(cos(a)*.851+.377),dy=radius*(sin(a)*.667+.622)
   const x=line[idx]+dx,y=line[idx+1]+dy,z=line[idx+2]-.453
   const alpha=line[idx+3]*amp
   if(alpha<.075)continue
   if(v.w>.717){
    glint(p,x,y,z,.226+v.w*.144,paper,alpha*(.654+.346*cos(i+m.age*21.484)),a*.069)
   }
   const w=.054+.056*v.a
   fleck(p,x+v.x*.268,y+v.y*.183,z,.038*k+.068*dx,.061*v.y-.084*dy,.081*k,w,i%3?ivory:lit,alpha)
  }
 }
}
