import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {rng,mod,clamp,smooth,mix} from '../data.js'
const {sin,cos,abs,sqrt,pow,max,min,atan2,hypot}=Math
const sumi='#172532',black='#161623',silver='#e2e6cc',throat='#bd4a23',shimmer='#28576b',gold='#fcda76'
function cuts(){
 const q=new Quill(2638,true)
 const tags=[]
 const fix=tag=>{while(tags.length<q.vertex.length/3)tags.push(tag)}
 q.oval([0,0,0],[.096,.078,.239],black,{n:11,m:8,shade:shimmer})
 q.oval([0,-.041,-.036],[.089,.061,.165],silver,{n:9,m:7,shade:'#61929b'})
 q.oval([0,.023,-.172],[.088,.081,.106],sumi,{n:10,m:7,shade:shimmer})
 q.oval([0,-.017,-.224],[.07,.056,.044],throat,{n:10,m:5})
 q.line([[0,.024,-.227,.041],[0,.019,-.276,.028],[0,.023,-.321,.001]],black,.028,{n:6,m:5})
 q.pair(()=>{
  q.oval([.072,.047,-.19],[.018,.018,.021],black,{n:5,m:4})
  q.oval([.081,.053,-.201],[.006,.006,.006],silver,{n:5,m:3})
  fix(0)
  const stroke=(u,v)=>{
   let x=.068+.616*u
   let y=.029+.09*sin(PI*u)+.027*sin(v*PI)*(1-u)
   let z=-.068-.116*sin(u*PI)+.198*u*u+v*(.184+.061*sin(PI*u))*(1.016-u*u)
   return [x,y,z]
  }
  q.add(19,6,stroke,shimmer,{shade:sumi})
  for(let j=0;j<9;j++){
   let v=j/9
   let root=stroke(.161+.574*v,.748)
   let p=(u,r)=>[root[0]+(.043+.193*v)*u,root[1]+sin(PI*u)*.02-.023*u,root[2]+(.1+.184*v)*(1.293-.79*v)*u,r]
   q.ribbon([p(0,.041),p(.452,.058),p(.871,.041),p(1,.001)],j%2?black:sumi,{m:2,n:6,shade:shimmer})
  }
  q.ribbon([[.111,.073,-.099,.016],[.323,.121,-.148,.018],[.543,.097,-.044,.007],[.666,.061,.072,.003]],'#9da392',{n:6,m:2})
  fix(1)
  for(let j=0;j<4;j++){
   let L=[.213,.24,.287,.442][j],spread=[.043,.094,.126,.201][j]
   let tip=(u,r,dy=0)=>[spread*(.17+.838*u),.026+.045*u-.026*j*u+dy,.127+L*u,r]
   q.ribbon([tip(0,.027),tip(.341,.051),tip(.712,.031),tip(1,.002)],sumi,{m:2,n:7,shade:shimmer})
   q.ribbon([tip(.449,.022,.004),tip(.548,.024,.004),tip(.612,.009,.004)],silver,{n:4,m:2})
  }
  fix(2)
 })
 let g=q.build(),rgb=g.attributes.color.array
 for(let j=0;j<rgb.length;j++)rgb[j]*=rgb[j]
 g.setAttribute('zone',new T.Float32BufferAttribute(tags,1))
 return g
}
export function feathers(clock){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.birdTime=clock
  s.vertexShader='attribute float zone;attribute vec4 glide;uniform float birdTime;varying vec2 bronzing;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float t=birdTime*glide.y+glide.x;
    float tempo=mix(.13,.921,smoothstep(-.51,.492,cos(.214*t)));
    float beat=mix(tempo,1.,glide.z);
    float a=abs(position.x),hand=sign(position.x);
    float flash=smoothstep(.479,.68,a);
    bronzing=vec2(glide.w,flash);
    if(zone>.5 && zone<1.5){
     float joint=min(.282,max(0.,a-.066));
     float tip=max(0.,a-.348);
     float elbow=-.064+beat*.973*sin(t)+.256*(1.-beat);
     float wrist=.104+beat*.817*sin(t-1.168);
     transformed.x=hand*(.066+joint*cos(elbow)+tip*cos(wrist));
     transformed.y+=joint*sin(elbow)+tip*sin(wrist);
     transformed.z+=flash*beat*.067*cos(t-1.117);
    }else if(zone>1.5){
     float f=smoothstep(.145,.51,position.z);
     transformed.x+=f*.066*hand*sin(t*.396);
     transformed.y+=f*.061*sin(.473*t-position.z*.521);
    }
    vec3 v=instanceMatrix[3].xyz-cameraPosition;
    transformed*=smoothstep(9.,26.,dot(v,v));
   `)
  s.fragmentShader='varying vec2 bronzing;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 edge=vec3(.773,.378,.043)+.616*diffuseColor.rgb;
   diffuseColor.rgb=mix(diffuseColor.rgb,edge,bronzing.x*(.106+.887*bronzing.y));
  `)
 }
 m.customProgramCacheKey=()=>'turntable_swallow'
 return m
}
export function barnSwallow(o){
 const R=rng(438271),group=[]
 for(let n=0;n<3;n++)for(let j=0;j<14;j++){
  let k=(n%2?1:-1)*(j%2?1:-1)
  group.push({k,n,j,
   first:8431+n*68+2.263*j+R()*5.22,
   x0:k*(11.441+.857*j+R()*4.876),d:.051*j+.084*R(),
   phase:R()*TAU,pace:15.214+R()*5.41,high:R()*1.11+1.412,
   size:1.186+R()*.614})
 }
 const g=cuts(),clock={value:0},m=feathers(clock)
 const flock=new T.InstancedMesh(g,m,group.length)
 flock.frustumCulled=false;flock.count=0
 const data=new T.InstancedBufferAttribute(new Float32Array(4*group.length),4)
 g.setAttribute('glide',data.setUsage(T.DynamicDrawUsage))
 flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(flock)
 const v=new T.Object3D(),q={}
 return (time,eye,r)=>{
  clock.value=time
  const a=r.me,count=a.fanCount||0,done=time-(a.songStart??1e6)
  let inside=a.songLap===Math.floor(a.s/o.t.L)&&done>=0&&done<8.97
  flock.visible=inside
  if(!inside)return
  let num=0
  for(let l of group){
   const {k,n,j,first,x0,d,phase,pace,high,size}=l
   if(j>=5+count*3)continue
   let t=done-(68/(a.songSpeed||72)*n+d*.719)
   if(t<0||t>5.127)continue
   let sweep=smooth(t,0,1.175),bank=smooth(t,1.109,4.289)
   let along=first+t*pace
   let x=x0*(1-1.397*sweep-1.584*bank)+1.871*sin(t*2.081+phase)
   let y=high+3.196*smooth(t,0,.547)+6.815*smooth(t,.713,2.233)+10.56*bank+.827*sin(1.647*t+phase)
   let p=o.t.sample(along,x,y,q)
   let vx=-x0*(7.134*clamp(t/1.175)*clamp(1-t/1.175)+2.989*clamp((t-1.109)/3.18)*clamp(1-(t-1.109)/3.18))+3.529*cos(2.081*t+phase)
   v.position.copy(p)
   v.rotation.set(.36*(1-sweep)+.137*bank,-p.heading-atan2(vx,pace),k*(.357*cos(t*2.236+phase)+.394*(1-sweep)),'YXZ')
   let scale=size*smooth(t,0,.234)*(1-smooth(t,3.491,5.127))
   v.scale.setScalar(scale)
   v.updateMatrix()
   data.setXYZW(num,phase,29.399+sin(phase)*4.26,1-smooth(t,.21,.967),j<4&&count===3?.931:count*.127)
   flock.setMatrixAt(num++,v.matrix)
  }
  flock.visible=num>0;flock.count=num
  data.needsUpdate=flock.instanceMatrix.needsUpdate=true
 }
}
