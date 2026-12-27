import * as T from 'three'
import {Quill} from './atelier/quill.js'
import {basic,PI,TAU} from './util.js'
import {clamp,smooth,mix,mod} from './data.js'
const {cos,sin,pow,abs,max,min,hypot}=Math
const vellum='#ffffee',sky='#b0e3f8',seal='#ca5b32',azure='#275d9d',indigo='#071f49',brass='#ecba61'
export function shape(){
 const b=new Quill(207,1)
 // White belly, rust throat, blue cap. The notched tail is a pair of
 // long primary strokes with very little material between the tips.
 b.oval([0,.014,-.043],[.172,.184,.491],indigo,{shade:azure,n:20,m:12})
 b.oval([0,-.067,-.101],[.151,.148,.354],sky,{shade:vellum,n:16,m:10})
 b.oval([0,.076,-.418],[.159,.144,.163],indigo,{shade:azure,n:14,m:8})
 b.oval([0,-.019,-.464],[.134,.093,.114],seal,{shade:brass,n:13,m:8})
 b.line([[0,.061,-.512,.078],[0,.064,-.616,.049],[0,.087,-.688,.003]],indigo,.013,{n:5,m:6})
 b.pair(()=>{
  b.oval([.128,.097,-.493],[.025,.031,.034],indigo,{n:7,m:4})
  b.oval([.146,.105,-.511],[.011,.011,.01],vellum,{n:6,m:4})
  b.line([[.137,.083,-.466,.007],[.158,.132,-.357,.041],[.138,.116,-.248,.013],[.089,.171,-.096,.002]],brass,.013,{n:7,m:3})
  b.ribbon([[.044,.031,.195,.062],[.083,.019,.441,.093],[.132,.025,.647,.134],[.289,.01,.947,.079],[.476,.111,1.346,.009]],azure,{shade:indigo,life:2,n:13,m:4})
  b.line([[.031,.038,.282,.013],[.093,.054,.559,.021],[.231,.041,.856,.017],[.441,.115,1.256,.002]],brass,.01,{life:2,n:11,m:3})
  const wing=(u,v,dy=0)=>{
   const leading=-.258-.147*sin(u*PI)+.588*u*u
   const chord=.353+.193*sin(PI*u)-.342*u**3
   return [.069+u*1.283,dy+.068+.051*sin(v*PI)-.137*(v*v)*sin(u*PI)+.13*u-.259*u**3,leading+v*chord]
  }
  b.add(17,5,(u,v)=>wing(u,v),azure,{life:1,shade:sky,toe:indigo})
  for(let i=0;i<9;i++){
   let lo=.114+i*.091
   b.add(5,3,(u,v)=>wing(lo+v*.112+.068*u,.743+.48*u-.084*abs(v-.5),.017*(1-u)),i%2?sky:azure,{life:1,shade:indigo})
  }
  for(let j=0;j<3;j++){
   let start=[.06,.19,.37][j]
   b.add(22,2,(u,v)=>wing(start+u*(.97-start),.129+j*.201+.046*sin(6.147*u)+(v-.5)*.104*sin(PI*u),.013),j===0?brass:vellum,{life:1})
  }
  b.add(21,1,(u,v)=>wing(u,.209+v*.034,-.018),vellum,{life:1})
 })
 const g=b.build(),a=g.attributes.color.array
 for(let i=0;i<a.length;i++)a[i]=a[i]*a[i]*1.33
 return g
}
export function plumage(clock){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.changClock=clock
  sh.vertexShader='attribute vec3 soul; attribute vec3 voyage; uniform float changClock; varying vec2 brush;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float t=voyage.x+changClock*voyage.y;
    brush=vec2(voyage.z,0.);
    if(soul.x==1.){
     float section=max(0.,abs(position.x)-.083);
     float upper=min(.581,section),web=max(0.,section-.581);
     float flutter=.63+.37*cos(t*.227);
     float elbow=.244+.794*flutter*sin(t);
     float wingtip=-.184+.986*flutter*sin(t-.876-.474*position.z);
     transformed.x=sign(position.x)*(.083+upper*cos(elbow)+web*cos(wingtip));
     transformed.y+=upper*sin(elbow)+web*sin(wingtip);
     transformed.z+=web*.293*cos(t-.57);
     brush.y=section;
    }else if(soul.x==2.){
     float tip=smoothstep(.334,1.28,position.z);
     transformed.x*=1.+.357*sin(t*.243);
     transformed.y+=tip*.166*sin(t-.957*position.z);
    }`)
  sh.fragmentShader='varying vec2 brush;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.24,1.126,.531)+vec3(.064,.031,.013),clamp(brush.x*.766,0.,1.));
    if(abs(brush.x)>1.08){
     float light=clamp(dot(diffuseColor.rgb,vec3(.221,.621,.158))*1.21+brush.y*.313,0.,1.);
     vec3 gold=mix(vec3(.135,.046,.019),vec3(1.32,.473,.076),light);
     vec3 blue=mix(vec3(.008,.095,.111),vec3(.124,1.093,.869),light);
     diffuseColor.rgb=mix(brush.x<0.?blue:gold,vec3(1.38,1.263,.81),smoothstep(.63,.994,light));
    }
    diffuseColor.rgb+=vec3(.031,.071,.117)*smoothstep(.834,1.399,brush.y);
   `)
 }
 m.customProgramCacheKey=()=>'changSwallow'
 return m
}
