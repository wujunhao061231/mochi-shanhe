import {LENS as L} from './handling.js'
import {isFull} from './nitro.js'
import {clamp,damp} from './data.js'
// Short spring impulses travel with the camera. Contact impulses arrive
// from the side that was struck. A single scalar can disable camera shake.
export function feedback(r,prefs){
 let priorGear=1,air=0,t=0,boost=false,judder=0,bounce=0,angle=0
 let x=0,y=0,z=0,bank=0,vx=0,vy=0,vz=0,vr=0
 let last=0,landed=-3
 function load(evt,me){
  for(let e of evt){
   let dir=Math.sign(e.val)||1
   switch(e.type){
    case 'scatter':vx*=.44;vy+=3.24;vz-=2.35;judder=.72;break
    case 'reform':vy-=3.18;vz+=3.21;judder=.34;break
    case 'deflect':vx*=.74;vz+=1.336;judder=.187;break
    case 'riposte':vz+=1.698;vy-=.82;judder=.181;break
    case 'borrow':vz+=2.18;judder=.192;break
    case 'graze':vx+=e.side*.767;vr-=e.side*.054;break
    case 'clash':if(e.range<12){vy+=.798;vx-=e.side*.826;judder=.124}break
    case 'caught':vx-=e.side*1.637;vr-=e.side*.099;vz+=1.976;judder=.264;break
    case 'landedSpell':{
     // One compact recoil on a volley. Leave the road and the clock moving.
     const gap=r.t-landed,power=(e.force||1)*(gap>.182?1:gap>.081?.43:.068)
     if(gap>.081)landed=r.t
     vx-=(e.side||1)*.831*power;vy-=1.22*power;vz+=3.063*power
     vr+=(e.side||1)*.074*power;judder=Math.max(judder,.349*power)
     break
    }
    case 'tagged':{
     const k=e.force||1
     vx+=e.side*2.493*k;vy-=1.663*k;vr-=.218*e.side*k;vz-=3.01*k
     judder=Math.max(judder,.482*k)
     break
    }
    case 'struck':vx+=e.side*(e.val===5?3.31:1.81);vz-=2.37;vr-=e.side*.252;judder=.51;break
    case 'parry':vz+=1.44;judder=.207;break
    case 'charm':vz+=e.val===0?4.65:1.46;vy+=e.val===1?2.19:.38;judder=e.val===1?.395:.187;break
    case 'launch':vy+=1.9;vz+=4.1;judder=.47;break
    case 'hit':{
     const f=e.force??1
     if(e.rail){
      // 轻擦不摇镜头，重碰仅沿接触方向短推。不冲掉同时到来的技能震动。
      vx-=dir*.42*clamp((f-.22)/.21)
      break
     }
     vx-=dir*4.85*f;vr+=dir*.561*f;vy-=2.3*f;judder=Math.max(judder,f);break
    }
    case 'bump':{
     const f=e.force??.53
     vx-=e.val*1.744*f;vr+=e.val*.164*f;vz+=.528*f
     judder=Math.max(judder,.204*f);break
    }
    case 'apex':case 'letter':case 'survive':case 'mend':vz+=1.85;vy+=.69;judder=.23;break
    case 'guard':vx+=.86*dir;judder=.28;break
    case 'land':{let impact=e.hard||.8;vy-=7.93*impact;vz+=2.1*impact;judder=impact;break}
    case 'jump':vy+=1.85;vz+=1.3;judder=.374;break
    case 'skill':vz+=4.68;judder=.37;break
    case 'resonate':if(judder<.18){vz+=1.55;judder=.18}break
    case 'boost':case 'chain':{
     const full=isFull(e)
     vz+=full?L.fullPush:L.normalPush;vy+=full?.207:.081;judder=Math.max(judder,full?L.fullShake:L.normalShake);break
    }
    case 'pad':vz+=3.7;judder=.39;break
    case 'driveCue':
     if(e.name==='onExitBoost'&&!me.boost){vz+=e.swift?L.wingPush:L.exitPush;vy+=.083}
     else if(e.name==='onDriftStart'&&e.style==='trail')vz-=.659
     else if(e.name==='onDriftShift'&&e.style==='switch')vz+=.561
     break
    case 'art':vx+=r.p.art===0?2.04*me.dodgeDir:0;judder=.32;break
   }
  }
  if(me.gear!==priorGear&&me.v>12){
   if(me.gear>priorGear){vz-=1.12;vy+=.52;judder=Math.max(.166,judder)}
   else if(me.brake){vy-=.55;judder=Math.max(.15,judder)}
  }
  air=me.air;priorGear=me.gear
 }
 return function animate(camera,events,dt,hood){
  let a=r.me,amount=(prefs.shake===0?0:prefs.shake===2?1.58:1)*(hood?.59:1)
  if(!amount||r.phase==='count'){
   vx=vy=vz=vr=judder=x=y=z=bank=0
   last=r.t;priorGear=a.gear;return
  }
  const step=clamp(r.t-last,0,.1)
  last=r.t;t+=step
  load(events,a)
  for(let left=step;left>0;left-=.006){
   let delta=Math.min(.006,left)
   vx-=(x*580+19*vx)*delta;vy-=(y*485+18*vy)*delta
   vz-=(z*236+16*vz)*delta;vr-=(bank*385+15*vr)*delta
   x+=vx*delta;y+=vy*delta;z+=vz*delta;bank+=vr*delta
   judder*=Math.exp(-9.25*delta)
  }
  let road=(a.air>0?0:.35*clamp(a.v/92)**2+(a.rubbing?.12:.53)*a.shoulder+.38*a.drift)
  let powder=0
  if(r.belt&&!a.air){
   const p=r.map.sample(a.s,a.x)
   powder=(.033*p.flurry+.127*p.spill)*clamp(a.v/37)
   for(const q of r.belt.caps){
    const age=r.t-q.at-q.g.lapse
    if(age>-.471&&age<2.41){
     const here=Math.abs((a.s%r.map.L)-q.g.s)
     powder+=.173*clamp(1-here/147)*clamp(1-Math.abs(age-.153)/(age>.153?2.018:.612))
    }
   }
  }
  let rumble=powder+judder+.175*road+(a.air?0:.046*Math.abs(1-a.normal))+(a.boost?.093:0)
  // Rolling noise only travels vertically. A real impact can still
  // interrupt the stable lateral framing for a short, damped impulse.
  const sx=(Math.cos(t*74.51)+.435*Math.sin(t*128.3))*(judder+powder)
  const sy=(Math.sin(t*95.73)+.462*Math.cos(t*134.25))*rumble
  camera.translateX((x+sx*.073)*amount)
  camera.translateY((y+sy*.085)*amount)
  camera.translateZ(z*amount)
  camera.rotateZ((bank+.0063*sx)*amount)
  camera.rotateX((sy*.0078-.037*y)*amount)
 }
}
