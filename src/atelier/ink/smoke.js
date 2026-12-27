import * as T from 'three'
import {jetPigment} from '../../wash/jetPigment.js'
import {TAU,PI,color} from '../../util.js'
import {trailing,clamp,damp,rng,smooth} from '../../data.js'
import {washField} from '../../washField.js'
import {curve} from '../quill.js'

const {cos,sin,min,max,abs,pow,round}=Math
// The flow is drawn from the silhouette backwards. Broad undertones,
// a dry hair, and a small flock of cut paper share each curved spine.
// A second, lower stroke lifts from each rear contact on a skid.
function cuts(kit,light,id){
 const a=[],b=[],h=[],d=[],j=[],R=rng(149414+id*63319)
 const origin=kit.plume,style=origin.kind
 const functions=origin.ink||keys[style]
 if(!functions)throw Error('Unknown brush '+style)
 const [paths,sigil]=functions
 function sketch(side,skid,path,colour,tip,weight,roll,mode,seed,n,offX=0,offY=0){
  const base=a.length/3,sign=side
  let it=curve(path)
  for(let i=0;i<=n;i++){
   const u=i/n
   let [x,y,z,r]=it(u)
   const twist=roll+u*.841+.317*sin(5.11*u+seed)
   for(let q of [-1,1]){
    a.push(x+u*offX,y+u*offY,z)
    b.push(u,q,sign,skid)
    h.push(weight*max(.001,r),twist,seed,mode)
    d.push(colour,tip)
   }
   let k=base+i*2
   if(i<n)j.push(k,k+1,k+2,k+1,k+3,k+2)
  }
 }
 for(let side of [-1,1])for(let low of [0,1]){
  let run=low?foot:paths
  let phase=side*.647+(id%17)*.4613+low*.718
  for(let i=0;i<run.length;i++){
   if(light&&i>3)continue
   let [path,colour,tip,roll=.43,mode=0]=run[i]
   const seed=phase+i*2.419
   let n=light?17:44
   sketch(side,low,path,colour,tip,1,roll,mode,seed,n)
   if(i<3)sketch(side,low,path,i?6:4,i?4:5,.127,roll,1,seed,n,.061,.083)
   if(!light&&i<2){
    for(let k=0;k<5;k++){
     let dx=.846*(R()-.5),dy=.516*(R()-.5)
     sketch(side,low,path,k%3===0?2:k%2?5:6,k%2?4:5,.021+.037*R(),roll,2,seed+k,32,dx,dy)
    }
   }
  }
  for(let i=0;i<(light?29:132);i++){
   let k=a.length/3,x=R(),y=R(),z=R(),tilt=R()*TAU
   let mode=(i%3||light?3:4+sigil)
   const length=.009+.031*R()+.032*(mode>3?1:0)
   const tint=i%5===1?4:i%5===2?6:i%5===3?2:i%5===4?5:7
   for(let w of [-1,1])for(let v of [-1,1]){
    a.push(x,y,z);b.push(w,v,side,low);h.push(length,tilt,x*2.73+z*5.481,mode)
    d.push(tint,i%3?5:4)
   }
   j.push(k,k+1,k+2,k+1,k+3,k+2)
  }
 }
 let g=new T.BufferGeometry()
 for(let [key,x,n] of [['position',a,3],['flag',b,4],['flow',h,4],['pen',d,2]])g.setAttribute(key,new T.Float32BufferAttribute(x,n))
 g.setIndex(j)
 g.boundingSphere=new T.Sphere(new T.Vector3(0,.71,4.1),7.2)
 return g
}
// A stroke is x,y,z,width relative to a trailing edge. X is positive
// outwards on either side, Y is height, Z is aft. Ink stops follow it.
const foot=[
 [[[0,0,0,.01],[.19,.157,.584,.29],[.428,.416,1.204,.25],[1.166,.306,2.613,.167],[1.977,.018,4.37,.01]],1,2,.718],
 [[[0,.068,0,.01],[.168,.281,.614,.17],[.444,.591,1.16,.13],[1.032,.521,1.832,.101],[1.16,.216,2.713,.01]],3,4,.574],
 [[[0,.027,0,.01],[.391,.063,.665,.132],[.912,.141,1.483,.186],[1.281,.139,2.339,.062],[1.97,.085,2.933,.001]],2,3,.138]
]
const fire=[
 [[[0,0,0,.012],[.411,.157,.57,.282],[.731,.28,1.334,.362],[1.13,.265,2.016,.337],[1.441,.384,3.027,.241],[1.62,.365,4.012,.071],[2.04,.068,4.996,.003]],1,3,.581],
 [[[-.17,-.059,-.086,.012],[.313,.034,.57,.217],[.74,.122,1.282,.261],[1.21,-.041,2.111,.221],[1.69,-.221,2.81,.138],[1.912,-.517,4.532,.01]],3,6,.226],
 [[[0,.162,.052,.017],[.367,.316,.417,.16],[.716,.567,1.022,.167],[1.241,.638,1.822,.164],[1.548,.582,2.324,.065],[1.878,.784,2.992,.001]],2,4,.638],
 [[[.153,-.143,-.121,.014],[.634,-.261,.717,.092],[1.129,-.007,1.519,.131],[1.379,-.086,2.124,.127],[2.052,-.38,2.823,.005]],4,3,.697],
 [[[.512,.179,.522,.001],[.988,.328,.815,.081],[1.184,.384,1.423,.105],[1.813,.18,2.034,.021],[2.022,.21,2.481,.003]],4,5,.632],
 [[[.167,.244,.287,.001],[.361,.206,.539,.093],[.792,.486,1.039,.076],[.955,.327,1.238,.051],[.764,.237,1.116,.002]],6,5,.636]
]
export const keys={fire:[fire,0]}


const vertexShader=`
 attribute vec4 flag,flow;
 attribute vec2 pen;
 uniform vec4 launch,trim,shape;
 uniform vec3 shoe,tones[8];
 uniform float clock;
 varying vec3 dye;
 varying vec4 printUV;
 varying vec2 phase; varying float tier;
 void main(){
  bool skid=flag.w>.5;
  bool drop=flow.w>2.5;
  float k=flag.z;
  float power=skid?shape.y*(1.-.29*k*trim.x):shape.x;
  float size=launch.w*(.812+.217*shape.z);
  vec3 origin=skid?shoe:launch.xyz;
  float t=clock*(skid?6.47:5.239)+flow.z;
  float w=flag.x,v=flag.y;
  float scale=flow.x;
  vec3 offset;
  float alpha=clamp(power,0.,1.)*(skid?.816:.731);
  float seed=flow.z;
  vec4 mv;
  vec3 start=tones[int(pen.x)],end=tones[int(pen.y)];
  if(drop){
   float u=fract(position.x+clock*(1.05+.894*position.z)+.343*position.y);
   float a=flow.y+u*2.178;
   float swell=sin(3.14159*u);
   float slide=u*(.37+position.y*.894);
   float x=position.y*1.173+.529+(position.x-.5)*u;
   float y=(.124+1.47*position.z)*(.672+.437*shape.z);
   float z=(skid?3.34:5.027)*u*(.533+.628*position.x);
   offset=vec3(x*slide+(.417+.731*u)*swell+.421*u*sin(a),.31*swell+u*y-.711*u*u+.103*sin(u*8.71-t),z);
   if(!skid)offset*=size;
   else offset*=vec3(.551,.214,.442);
   vec3 p=origin+offset*mix(.341,1.,power);
   p.x=k*p.x+trim.y*offset.z*.684;
   p.y=max(.047,p.y+trim.z);
   mv=modelViewMatrix*vec4(p,1.);
   vec2 brush=flag.xy*sqrt(max(0.,swell))*flow.x*(.783+.337*power);
   brush.y*=flow.w>3.5?1.734:1.261;
   mv.xy+=mat2(cos(a),-k*sin(a),k*sin(a),cos(a))*brush;
   alpha*=smoothstep(.014,.192,u)*(1.-smoothstep(.49,.99,u));
   dye=mix(start,end,.111+.489*u);
  }else{
   float u=w;
   float lift=sin(3.141593*u);
   float tremor=sin(13.729*u-1.234*t+.527*flag.z);
   float swing=sin(5.507*u-t+.413*flag.z);
   float bank=flow.y+.124*swing+.22*tremor+.214*trim.x*k;
   float width=(.823+.233*swing+.187*tremor)*scale*v*(.481+.519*power);
   offset=position;
   offset.y+=.115*lift*tremor+.127*u*swing;
   offset.x+=.136*lift*swing+.161*u*tremor;
   offset.xy+=vec2(cos(bank),sin(bank))*width;
   offset.z+=.076*v*scale*swing;
   offset.xy*=skid?1.:size;
   if(skid)offset*=vec3(.646,.421,.596);
   offset.z*=skid?1.:.694+.336*size;
   vec3 p=origin+offset*(.261+.739*power);
   p.y+=skid?0.:trim.z+.079*shape.z;
   p.x=k*p.x+trim.y*position.z*.661;
   p.y=max(.039,p.y);
   mv=modelViewMatrix*vec4(p,1.);
   alpha*=smoothstep(.016,.087,u)*(1.-smoothstep(.494,1.,u));
   dye=mix(start,end,smoothstep(-.17,.871,u+.441*v+.083*tremor));
  }
  if(!skid){
   // Visible power far enough to see the direction, below the sightline.
   alpha*=1.-smoothstep(1.56,2.266,origin.y+offset.y);
  }
  printUV=vec4(w,v,alpha*smoothstep(1.229,3.91,-mv.z),flow.w);
  phase=vec2(seed,shape.z);tier=skid?0.:shape.w;
  gl_Position=projectionMatrix*mv;
 }`
const fragmentShader=`
 ${jetPigment}
 uniform float clock;
 uniform sampler2D dry;
 uniform vec3 tones[8];
 varying vec3 dye;
 varying vec4 printUV;
 varying vec2 phase; varying float tier;
 void main(){
  float a=printUV.z;
  if(a<.017)discard;
  vec2 st=printUV.xy;
  float m=printUV.w;
  vec3 col=dye;
  if(m>2.5){
   float d=length(st);
   if(m>3.5){
    float x=st.x,y=st.y;
    float blade=abs(x+.25*y*y-.167*sin(y*3.181));
    float tip=1.-y*y;
    d=blade+.494*y*y+.179*y+.141;
    if(m<4.5){
     // The split at the tip and the two lines of diagonal barbs are
     // open against the paper sky. Fine details ease out with distance.
     d+=.354*(.5+.5*sin(28.*y+14.03*blade))*smoothstep(.139,.51,blade);
     col+=tones[6]*(1.-smoothstep(.023,.121,blade));
     d+=.24*max(0.,-y);
    }else if(m<5.5){
     d=abs(x)+abs(y);
     col=mix(col,tones[6],smoothstep(.29,.57,d));
    }else if(m<6.5){
     d=length(vec2(x,y+.163));
     d-=.184*cos(5.*atan(x,y));
     col=mix(col,tones[5],abs(x)*.517);
    }else if(m<7.5){
     d=abs(x)+.671*abs(y)+.571*abs(x+.117*y)*abs(y);
    }else if(m<8.5){
     d=.18+abs(x+.141*cos(y*4.721))+.692*abs(y)*abs(y);
     col=mix(col,tones[6],smoothstep(.381,.874,d)*.816);
    }else if(m<9.5){
     d=abs(length(st)-.679)*3.473;
    }else if(m<10.5){
     d=abs(x*y)*4.274+.77*length(st);
    }else if(m<11.5){
     float u=abs(x);
     d=min(length(vec2(u-.511,y+.332)*vec2(2.31,1.903)),length(vec2(u-.346,y-.373)*vec2(2.89,2.79)));
     d=min(d,abs(x)*11.+abs(y)*1.48);
     col=mix(col,tones[6],smoothstep(.351,.73,d));
    }else if(m<12.5){
     // A hooked cloud and a thread of vapour behind the horse.
     float curl=abs(length(vec2(x+.29,y+.184))-.399)*4.13;
     d=min(curl,abs(y-.231+.186*x)*4.94+.913*abs(x));
     col=mix(col,tones[6],smoothstep(.113,.651,x));
    }else if(m<13.5){
     float body=length(vec2((x+.231)*1.447,y*2.381));
     float tail=(abs(abs(y)-.654*x)*2.463+.549+.231*abs(x-.829)/.442);
     d=min(body,max(tail,1.119-x));
     col=mix(col,tones[5],smoothstep(.057,.536,x));
     col=mix(col,tones[0],1.-smoothstep(.064,.14,length(vec2(x+.546,y+.119))));
    }else if(m<14.5){
     vec2 petal=abs(st);
     if(petal.x>petal.y)petal=petal.yx;
     d=length((petal-vec2(.018,.481))*vec2(2.74,2.13));
     col=mix(tones[6],col,smoothstep(.071,.513,petal.y));
    }else if(m<15.5){
     d=length(vec2(x+.094*y,y*1.739))+.394*abs(x*y);
     col=mix(tones[6],col,smoothstep(.251,.811,d));
     col=mix(tones[0],col,smoothstep(.11,.221,length(vec2(x*1.99,y))));
    }else if(m<16.5){
     float u=abs(x);
     d=abs(u-.519*y*y-.259)*2.324+.617*abs(y);
     col=mix(tones[5],col,smoothstep(.116,.647,u));
    }else if(m<17.5){
     d=max(length(vec2(x,(y-.074)*.81)),abs(x)*(2.-.631*y));
     col=mix(tones[6],col,smoothstep(.49,.53,y));
     d=min(d,4.*length(vec2(x,y-.711)));
    }else if(m<18.5){
     d=abs(abs(x)+abs(y)-.673)*3.067;
     d=min(d,length(st)*3.891);
     col=mix(col,tones[5],smoothstep(.113,.53,abs(y)));
    }
   }
   if(d>1.)discard;
   a*=1.-smoothstep(.638,1.,d);
   col+=tones[5]*.192*max(0.,1.-d*2.);
  }else{
   vec2 q=vec2(st.x*.89+phase.x-.796*clock,st.y*.39);
   vec4 b=texture2D(dry,q);
   vec4 wash=texture2D(dry,q*vec2(.291,.374)+.074*b.ag+.149*phase.x);
   vec4 grain=texture2D(dry,q*vec2(1.78,2.187)+.47*phase.x);
   float v=st.y+.271*(b.r-.431)+.241*(wash.g-.522);
   float ink=.459*wash.b+.311*b.r+.29*grain.g;
   float tooth=1.-smoothstep(.411,1.,abs(v)+.571*(.51-ink));
   float cut=smoothstep(.011,.384,ink+.146*b.b-.414*abs(v)-.274*st.x);
   float line=1.-smoothstep(.034,.213,abs(v+.221-.163*b.r));
   float edge=smoothstep(.613,.883,ink+.217*abs(v));
   col*=.841+.394*ink;
   if(m<.5){
    col+=tones[6]*(.221+.097*phase.y)*line*ink;
    col+=tones[5]*.113*edge;
    col=mix(col,tones[0],.127*(1.-ink));
   }else col+=tones[5]*(.138+.071*phase.y);
   a*=tooth*mix(.273,1.,cut)*(.79+.39*b.g);
  }
  dyeJet(col,a,tier,st,clock,dry);
  gl_FragColor=vec4(col*col,clamp(a,0.,1.));
  #include <colorspace_fragment>
 }`

export function streamInk(auto,light){
 const {ink:p,id,sx,sz,waterwheel,wheels}=auto.userData
 const q=p.plume
 const tones=[p.ink,p.dark,p.mid,p.pure,p.light,p.white,p.gold,p.spot].map(c=>{
  const t=color(c)
  return new T.Vector3(Math.sqrt(t.r),Math.sqrt(t.g),Math.sqrt(t.b))
 })
 const u={tones:{value:tones},dry:{value:washField()},clock:{value:0},shape:{value:new T.Vector4()},trim:{value:new T.Vector4()},launch:{value:new T.Vector4(sx*q.x,q.y,q.z*sz,q.size??1)},shoe:{value:new T.Vector3(waterwheel.halfWidth,.065,wheels[1].position.z)}}
 const body=new T.Mesh(cuts(p,light,id),new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}))
 body.name='墨势 · '+id;body.visible=false;body.renderOrder=6
 auto.add(body)
 const shape=u.shape.value
 return (a,t,dt,on,sliding)=>{
  if(!on){body.visible=false;shape.set(0,0,0,0);return}
  let speed=smooth(a.v,3,37)
  let active=trailing(a)?speed*(a.boost?1:.874):0
  let drift=sliding&&a.drift>.159?.626*speed*clamp(.236+.786*a.drift):0
  if(active>0)shape.w=a.boost?a.surgeTier||1:0
  shape.x=damp(shape.x,active,active>shape.x?23.41:45.21,dt)
  shape.y=damp(shape.y,drift,drift>shape.y?21.438:24.6,dt)
  shape.z=damp(shape.z,a.skill>0?1:0,10,dt)
  u.trim.value.set(clamp(a.slipAngle*2.17,-1,1),sin(a.slipAngle||0),a.heave-1.681*a.lean,0)
  u.clock.value=t
  body.visible=shape.x>.024||shape.y>.024
 }
}
