import {driftSweep} from './driveCues.js'
import {brushStream} from './brushStream.js'
import {color,PI} from './util.js'
import {clamp,smooth,CARS,rng} from './data.js'
import {inks} from './washField.js'
const {sin,cos,abs,max,sqrt}=Math
const gold=color('#ffd268'),cyan=color('#45efd9'),milk=color('#fbffe9')
const kohl=color('#11292c'),pearl=color('#ecfffb')

// 轮缘积墨、落笔拨水、回锋飞白。除雨雪等专用路面以外，
// 只有在轮胎真正侧滑、加速或追到燕子时才会出现。
export function strokeDrive(scene,r,cloud){
 const pen=brushStream(scene,547)
 const R=rng(41191),a=r.me,t=r.map
 const dye=CARS[a.id],light=color(dye.fx),heavy=color(inks[a.id]?.[0]||'#16323c')
 const mid=color(inks[a.id]?.[2]||dye.fx).lerp(light,.26)
 const pollen=color(dye.fx).lerp(pearl,.614)
 let beat=null,shoulder=null,now=-1,loaded=0,flank=0
 function open(events,prefs){
  const reset=r.t<now||!prefs.fx||a.out||a.scatter||a.h>.2
  now=r.t
  if(reset||a.hit||a.wall||a.rubbing){
   beat=shoulder=null;loaded=flank=0
   return
  }
  for(const e of events){
   if(e.type!=='driveCue')continue
   if(e.name==='onSwallow')beat={t:e.time,name:e.style,side:e.side}
   if(e.name==='onDriftShift'||e.name==='onDriftStart'){
    const splash=e.style==='switch'&&flank===-e.side?smooth(loaded,3.17,8.74):0
    shoulder={t:e.time,name:e.style,side:e.side,splash}
    loaded=0;flank=e.side
   }
   if(e.name==='onExitBoost'&&!e.swift&&!a.boost&&(!beat||now-beat.t>.531))beat={t:e.time,name:'out',side:e.side}
  }
  if(a.driftTime&&flank&&abs(a.slipAngle)>.24)loaded=max(loaded,a.vx*flank)
  else if(!a.driftTime){flank=loaded=0}
 }
 // 外轮滑过去的扇面有一笔重墨、两根分开的笔毫和几滴将断的飞白。
 // 在轮下及车尾外侧铺开。收手、回正或车轮离地时随受力消失。
 function feather(p,k,load,wake,quality,velocity){
  if(wake<.094)return
  const u=p.sin,w=p.right,pitch=sin(p.pitch),scale=load*Math.sqrt(wake)
  const spread=(1.28+.67*wake)*(.814+.076*sin(now*9.21+3*k)+.058*sin(now*17.43))
  const stains=quality?10:3
  for(let j=0;j<stains;j++){
   const t=now*(j>2?3.91+.076*j:.848)+.258*j+1.721*k
   const age=t-Math.floor(t),cut=j>2
   const col=j===0?heavy:j===1?light:j===2?pollen:j%2?pearl:mid
   const n=cut?7:quality?20:11,hair=sin(t*6.2831853),phase=j*1.213+t*6.2831853
   const begin=cut?.238+.626*age:0,end=cut?begin+.061+.037*hair:1
   pen.lift(now*.0767+.113*j+.331*k)
   for(let i=0;i<=n;i++){
    let s=i/n,z=begin+(end-begin)*s,bow=sin(z*PI),mark=sin(s*PI)
    const taper=mark**.55*(cut?sin(age*PI):1)
    // 浪舌的顶点比根部靠后，末端向内卷。水滴离开弧线后单独下落。
    const d=z*(cut?1.631+.163*j+.156*hair:2.769+.227*j+.243*hair)+.12*z*z
    const fray=(.052*sin(15.1*z+phase)+.072*sin(5.364*z-phase*1.1))*bow
    const fan=spread*(1.63*z-.537*z*z)+.055*bow*j+fray
    const x=k*((.029+fan)*scale+(cut?.761*age:.013)) - d*velocity/max(a.v,25)*.573
    const h=.069+scale*(.087+bow*(.184+.046*j+.173*z+.062*sin(phase-6*z))+.043*z+
      (cut?.71*age-.793*age*age:0))
    const width=(cut?.026+j*.003:j===0?.188:j===1?.123:.038)*taper*(.912+.162*hair+.274*sin(phase+13*z))*scale
    pen.tip(p.x+w*x-u*d,p.y+h+p.bank*x-d*pitch,p.z+u*x+w*d,
     (k*w-.365*u)*width,.87*width,(k*u+.365*w)*width,
     z-.641*now,col,(cut?.968:j===0?.777:.943)*taper*scale)
   }
  }
 }
 // 反打时轮胎先抵消原来的横向动量。车尾真正扫向另一侧才向外甩出墨锋。
 // 一束主毫、几根分毫和后落的碎墨共用原来的缓冲区，不额外建立网格或粒子池。
 function reverseBrush(p,k,load,quality){
  if(!shoulder||shoulder.name!=='switch'||shoulder.side!==-k||!shoulder.splash)return
  const age=(now-shoulder.t)/.476
  if(age<0||age>=1)return
  const velocity=-k*a.vx
  if(velocity<1.61)return
  const draw=smooth(age,.053,.393),release=smooth(age,.39,1)
  const strength=shoulder.splash*load*draw*(1-release)*smooth(velocity,1.61,8.7)
  if(strength<.007)return
  const w=p.right,u=p.sin,slope=sin(p.pitch),seed=shoulder.t*13.39
  const width=1.529+.821*draw+.728*release+.162*cos(seed)
  const swing=.589+.238*draw-.215*release
  const qty=quality?12:4
  for(let j=0;j<qty;j++){
   const split=j>=4,n=split?6:quality?23:11,phase=j*2.17+seed
   const hair=sin(phase),r=split?.398+.483*(.5+.5*hair):0
   const tail=split?.035+.076*(.5+.5*cos(phase*4)):clamp(1-.031*j+.081*hair)
   const col=j===0?heavy:j===1?mid:j===2?light:j===3?pollen:j===4?gold:j%4===2?milk:j%2?mid:pollen
   const weight=split?.049+.034*cos(phase):j===0?.226:j===1?.176:j===2?.091:.036
   pen.lift(.031*age+.283*j+.177*seed)
   for(let i=0;i<=n;i++){
    const v=i/n,z=r+v*tail,tip=sin(PI*v),arch=sin(z*PI)
    const spread=split?.342+.241*hair+.302*age:(j-1)*.097
    const fray=arch*(.034*sin(phase+12*z)+.066*sin(phase+6*z))
    const dx=k*(.115+width*z*(1.415-.49*z)+spread*z+.19*arch+fray)
    const d=z*(1.39+.583*draw+.962*release+.426*z+.242*hair)+.188*age
    const h=.088+swing*(.68*arch+.186*z+.492*spread*arch)+.114*hair*z+fray+(split?.423*arch+.062:0)
    const radius=weight*sqrt(max(0,tip))*(.826+.174*cos(23*z+phase))
    pen.tip(p.x+w*dx-u*d,p.y+h+p.bank*dx-slope*d,p.z+u*dx+w*d,
     (k*w*.59+.163*u)*radius,radius,(k*u*.59-.163*w)*radius,z+.419*age,col,(j<2?.63:.938)*strength*sqrt(max(0,tip)))
   }
  }
 }
 function wheel(p,k,dt,prefs,floor=1){
  if(!prefs.fx||!a.driftTime||a.h>.112||a.rubbing||a.scatter||a.hit||a.wall)return
  const load=floor*clamp(a.normal??1,.03,1.1)*smooth(abs(a.slipAngle),.055,.485)*smooth(a.v,9,41)*a.drift
  if(load<.059)return
  const side=Math.sign(a.slipAngle),outer=side*k<0,quality=prefs.quality
  const v=a.v,u=p.sin,w=p.right,pitch=sin(p.pitch)
  const sweep=clamp(abs(a.vx)/13),velocity=clamp(a.vx,-14,14)
  const gap=shoulder?now-shoulder.t:9
  const bite=1-smooth(gap,.06,.461)
  const wake=driftSweep(a)
  if(outer){
   feather(p,k,load,wake,quality,velocity)
   reverseBrush(p,k,load,quality)
  }
  const lift=outer?.918+.263*wake:.368-.106*wake
  const weight=load*lift*(1+.54*bite+.26*sweep)
  const flakes=Math.floor((quality===0?87:quality===1?208:276)*dt*weight+R())
  for(let i=0;i<flakes;i++){
   const d=dt*v*(i+R())/flakes
   const dx=k*(1.17+7.61*R()+1.62*bite)-side*(2.032+2.871*wake)+velocity*.248
   const fwd=v*(.22+R()*.358),h=.083+R()*.076
   const vertical=.627+R()**1.36*(outer?4.79+.773*wake:3.125)+.591*bite
   const ttl=clamp(.117+.151*R()+.027*vertical,.068,.374)
   let c=R(),fill=c<.296?'#10242b':c<.531?'#f7ffef':c<.647&&a.driftTier>=2?'#ffd66c':dye.fx
   const scale=(.026+R()**2*.121)*(1+.17*bite)
   cloud.push(p.x-u*d,p.y+h-d*pitch,p.z+w*d,dx*w+fwd*u,vertical+pitch*fwd+dx*p.bank,dx*u-fwd*w,ttl,scale,.977,fill,1)
  }
  if(R()<dt*49*weight){
   let dx=k*(outer?3.92:1.918)-side*1.601,fwd=.364*v
   cloud.push(p.x,p.y+.101,p.z,dx*w+fwd*u,.866+pitch*fwd+dx*p.bank,dx*u-fwd*w,.237+R()*.145,.44+.45*R(),.317*weight,R()>.43?'#eeeee0':dye.fx,0)
  }
  // 外轮翻起一尖漆浪，内侧只有短促的细丝。刹车、反打时给一笔略宽的回锋。
  if(!outer&&(!quality||load<.62))return
  const n=quality?16:9,qty=outer?quality?3:2:1
  const strength=load*(outer?1-.244*wake:.518)
  for(let j=0;j<qty;j++){
   pen.lift(j*.137+k*.081+now*.093)
   const line=j===0?outer?mid:light:j===1?pollen:heavy
   const phase=now*11.7+j*1.673+k
   const length=(outer?3.21-.245*wake:1.843)*(.71+.32*load+.138*bite+.112*sin(phase))
   for(let i=0;i<=n;i++){
    const z=i/n,crest=sin(PI*z),mark=sqrt(max(0,crest))
    const depth=z*length*(1-j*.073)
    const x=k*(.032+(.94+.21*j+.41*bite+.318*sweep)*z+.21*sin(phase+3*z)*crest)*strength-depth*velocity/max(23,v)
    const h=.085+(.153+strength*(.27+.19*j+.224*bite))*crest+z*(.15+.061*j)+.163*crest*sin(4.27*z-phase)
    const width=(j===0?.231:j===1?.059:.121)*mark*(.33+strength*.777)*(.936+.146*cos(phase+z*7))
    pen.tip(p.x+x*w-depth*u,p.y+h+x*p.bank-pitch*depth,p.z+x*u+depth*w,w*k*width*.61,width,u*k*width*.61,z-.911*now,line,strength*(j===0?.885:.774)*mark)
   }
  }
 }
 function finish(dt,prefs){
  if(beat&&prefs.fx&&a.h<.21&&!a.hit&&!a.rubbing&&!a.wall&&!a.scatter){
   const kind=beat.name,catching=kind==='catch',lift=kind==='rise',plain=kind==='out'
   const time=(now-beat.t)/(catching?.384:lift?.543:plain?.345:.484)
   if(time>=1)beat=null
   else if(time>=0){
    const q=smooth(time,0,.099)*(1-smooth(time,.415,1))
    const f=lift?cyan:plain?pollen:gold,n=prefs.quality?22:12
    const t0=t.sample(a.s,a.x,0,{},a.route),u=t0.sin,w=t0.right,pitch=sin(t0.pitch)
    const grade=plain?.481:catching?.696:1
    for(let k of [-1,1]){
     const acc=clamp(1-(1-time)**2.17)
     const height=lift?.761:catching?.344:.473
     const far=1.25+(plain?1.47:catching?1.775:2.713)*acc
     const wing=1.047+.42*sin(4*time+k)
     const quantity=prefs.quality?(plain?2:4):2
     for(let j=0;j<quantity;j++){
      pen.lift(.17*k+time*.112+j*.241)
      const hue=j===0?f:j===1?milk:j===2?(plain?heavy:lift?cyan:gold):kohl
      for(let l=0;l<=n;l++){
       const z=l/n,angle=z*PI*.864,curl=sin(angle)
       const taper=Math.pow(max(0,sin(PI*z)),.698)
       const wave=.076*j*(sin(3.91*z+j)+.51)
       const x=k*(.35+far*(.33*z+.727*curl)+wave-.107*j)
       const d=(.853+acc*(lift?1.33:2.06))*(1-.858*z)+.46*curl+.27*j-z*wing
       const h=.165+height*(curl*curl*(.646+.237*j)+acc*z+(lift?.432*z:.169)*sin(5*z+2*time))+.124*wave
       const radius=(j===0?.271:j===1?.063:j===2?.119:.096)*taper*grade*(.55+q*.48)
       const depth=d-pitch*h
       pen.tip(t0.x+w*x-u*depth,t0.y+h-depth*pitch+t0.bank*x,t0.z+u*x+w*depth,
        (w*k*cos(angle)*.766-u*.554)*radius,radius*(.65+.24*curl),(u*k*cos(angle)*.766+w*.554)*radius,
        z-.374*time,hue,(j===3?.597:.983)*taper*q)
      }
     }
     const particles=Math.floor((prefs.quality?159:83)*grade*q*dt+R())
     for(let j=0;j<particles;j++){
      const c=R(),x=k*(.782+c*(far-.822)),d=1.13+R()*1.79
      const dx=k*(2.23+8.175*R()),ahead=a.v*(.57+.323*R()),zu=lift?1.519:.84
      const tint=R()<.439?'#fffbe1':lift?'#45ffd6':plain?dye.fx:'#ffcf51'
      cloud.push(t0.x+x*w-d*u,t0.y+.236+R()*.398+t0.bank*x-pitch*d,t0.z+x*u+d*w,
       dx*w+u*ahead,(1.007+3.661*R())*zu+pitch*ahead+t0.bank*dx,dx*u-w*ahead,.167+R()*.226,.047+.135*R()**1.741,.919,tint,1)
     }
    }
   }
  }
  pen.finish()
 }
 return {open,wheel,finish}
}
