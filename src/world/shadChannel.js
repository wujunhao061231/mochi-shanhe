import * as T from 'three'
import {mod,smooth,clamp} from '../data.js'
import {depth,sandLine,lee,gravel,reedBank,shoalLifetime,afterflow} from '../shadRun.js'
const {min,max,floor,abs,sin,cos}=Math
const width=96,step=12/width
const n=(reedBank-gravel)/2+1
// Forward distance is encoded in lane stations, lateral distance in metres.
// The green channel locates the bow crests. The hollow in their centre
// uses precisely the same cross-section as the tyre model.
export function riverTexture(shimmer){
 const data=new Uint8Array(width*n*4)
 const map=new T.DataTexture(data,width,n,T.RGBAFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 let record=null,time=-1
 const level=new T.Vector4()
 Object.assign(shimmer.uniforms,{shallowWake:{value:map},fishRun:{value:level}})
 function read(r,now){
  data.fill(0)
  for(let row=0;row<n;row++){
   const j=row*2,d=gravel+j
   let y=sandLine(d,now)
   let base=4*row*width
   let value=Math.round(255*(.5+y*.125)),l=Math.round(255*depth(d))
   for(let q=0;q<width;q++){data[base+4*q+2]=value;data[base+4*q+3]=l}
   if(r)for(let line of r.shoal){
    let age=r.t-line.at[j]
    if(age<.043||age>shoalLifetime)continue
    const from=line.x[j],intensity=afterflow(age,line.pressure[j])
    const half=1.221+.797*age
    for(let i=max(0,floor((from+2.37)/step));i<=min(width-1,(from+9.61)/step);i++){
     const x=(i+.5)*step-6-from
     const foam=1-smooth(abs(abs(x)-half),.041,.472)
     const c=base+i*4
     data[c]=max(data[c],Math.round(255*lee(x,age)*intensity))
     data[c+1]=max(data[c+1],Math.round(255*foam*intensity))
    }
   }
  }
  map.needsUpdate=true
 }
 read(null,4.611)
 return {
  tick(r){
   let a=r.me,s=mod(a.s,r.map.L)
   if(s>1054&&s<r.map.L-127)return
   const q=a.ford
   let k=a.route===1&&q?.awarded&&q.lap===floor(a.s/r.map.L)
   level.set(r.t,s,k?r.t-q.at:12,q?.shelter||0)
   if(r.shoal!==record||r.t-time>.0293||r.t<time){
    record=r.shoal;time=r.t
    if(record)read(r,time)
   }
  },
  release(){map.dispose();record=null}
 }
}
export const fishWater=`
 if(d< -376.&&d> -716.){
  float s=-d,u=survey.z;
  vec4 wv=texture2D(shallowWake,vec2(.5+u/12.,(s-375.)/342.));
  float t=fishRun.x;
  float zeta=.83*t+.631*sin(.086*s)+.73*dry;
  float noise=.441*dry+.32*paper+.239*flake;
  float off=u-(wv.b-.5)*8.-.192*(noise-.51);
  float bank=abs(off);
  float shelved=1.-smoothstep(.732,1.917,bank);
  float rock=.554*noise+.12+.164*sin(.62*s+11.*paper+2.74*u)+.152*cos(zeta*.21+8.*u+1.1*s);
  float crag=smoothstep(.16,.89,rock);
  vec3 deep=mix(vec3(.031,.139,.166),vec3(.187,.451,.388),crag)*(.731+.471*paper);
  vec3 shallow=mix(vec3(.27,.209,.083),vec3(.69,.559,.271),crag);
  float stream=s+.638*sin(2.11*u+.116*s-1.18*t)+.312*cos(1.4*t+.71*s+.87*u);
  float a1=.629*sin(.141*s+.736*t+u*2.77);
  float ripples=.41+.223*cos(1.991*stream+u*1.881+cos(u*4.081+.73*t)-3.1*t)+.192*sin(3.37*stream+off*6.32-t*5.71+noise*4.);
  float turn=off+.138*sin(.247*s+1.33*t);
  float lace=abs(abs(turn)-1.039-.125*sin(.219*stream+3.421*t)-.172*(dry-.42));
  float run=(1.-smoothstep(.022,.142,lace))*(.341+.461*paper+.258*a1);
  float laceb=abs(abs(turn)-.867+.126*cos(.26*stream+t)-.191*(dry-.45));
  float flank=(1.-smoothstep(.023,.121,laceb))*smoothstep(.253,.872,rock);
  float splash=.5+.5*cos(u*3.172+.723*sin(u*4.9)+1.682*stream+2.99*noise-t*4.722);
  float splash2=.5+.5*cos(u*6.33+2.46*stream-1.61*t+2.*noise);
  float spray=smoothstep(.691,1.,splash)*smoothstep(.661,1.,splash2);
  vec3 ground=mix(deep,shallow,shelved*.86);
  ground=mix(ground,vec3(.011,.212,.201)*(.657+.713*paper),wv.r*(.921-.37*shelved));
  ground=mix(ground,diffuseColor.rgb,.224);
  ground+=vec3(.372,.561,.542)*(pow(max(0.,ripples),4.)+.462*spray);
  ground+=vec3(.859,.626,.224)*(run+.79*flank+.47*spray*shelved);
  ground+=vec3(.672,.93,.837)*wv.g*(.304+.673*splash);
  float crest=abs(s-fishRun.y-75.*fishRun.z+1.792*a1+2.*sin(2.*u+.139*s));
  float echo=(1.-smoothstep(.5,6.63,crest))*(1.-smoothstep(.612,1.338,fishRun.z));
  ground+=vec3(.688,.601,.393)*echo*(.647+.326*paper+.523*spray);
  float amt=smoothstep(.0,.853,wv.a+.131*(noise-.41))*(1.-smoothstep(.872,.971,v));
  diffuseColor.rgb=mix(diffuseColor.rgb,ground,amt);
 }`

