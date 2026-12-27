import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {rng,clamp,smooth,mix,mod} from '../data.js'
const {sin,cos,abs,min,max}=Math
const soot='#162333',navy='#132a39',blue='#216898',celadon='#5fa6a2',snow='#f2f1dd',red='#c93816'

// Red bill, white nape and two long white-tipped rectrices. The shorter
// feathers fan while the central pair bend behind the spine in a bank.
function plumage(){
 let q=new Quill(48941,true)
 q.oval([0,0,.021],[.09,.098,.224],navy,{n:12,m:8,shade:snow,grade:-1})
 q.oval([0,.039,-.182],[.082,.093,.12],soot,{n:11,m:8})
 q.line([[0,.104,-.179,.044],[0,.114,-.105,.052],[0,.092,.043,.033],[0,.067,.123,.012]],snow,.042,{m:5,n:7,shade:'#b0bea9'})
 q.line([[0,.033,-.242,.042],[0,.033,-.307,.032],[0,.007,-.376,.004]],red,.026,{m:7,n:6,shade:'#f57e38'})
 const part=[]
 const fill=n=>{while(part.length<q.vertex.length/3)part.push(n)}
 q.pair(()=>{
  q.oval([.074,.066,-.224],[.017,.018,.015],'#ad6331',{n:5,m:4})
  q.oval([.081,.067,-.222],[.013,.013,.013],'#160c0a',{n:5,m:3})
  q.line([[.026,-.065,.113,.014],[.049,-.084,.161,.011],[.063,-.076,.237,.006]],red,.009,{n:5,m:4})
  fill(0)
  q.add(9,4,(u,v)=>{
   let x=.067+.41*u,y=.054+.049*sin(u*PI)+.037*sin(v*PI)
   let z=-.097-.065*sin(u*3.217)+.059*u+.077*u*u*u+v*(.26-.105*u)
   return [x,y,z]
  },blue,{shade:navy})
  for(let i=0;i<11;i++){
   let l=i/10,x=.086+l*.34,z=.026+.051*l
   let w=.24+.098*sin(.88*PI*l)+.084*l
   let tip=(t,r)=>[x+t*(.011+.247*l),.076+.019*sin(PI*t)+.041*cos(PI*l)-.042*t*t,z+w*t*(1-.51*l),r]
   q.ribbon([tip(.013,.028),tip(.491,.064),tip(.742,.044),tip(.972,.019),tip(1,.004)],i%3===0?celadon:blue,{m:2,n:7,shade:navy})
   q.ribbon([tip(.781,.036),tip(.939,.032),tip(1.001,.004)],snow,{m:2,n:4,bow:.351})
  }
  fill(1)
  for(let j=0;j<4;j++){
   const len=[1.034,.854,.66,.587][j],fan=.029+j*.037
   let tip=(u,r,dy=0)=>[fan*(.286+.934*u),.033-.146*u+.026*j+dy,.083+len*u,r]
   q.ribbon([tip(0,.031),tip(.42,.052),tip(.89,.034),tip(1,.002)],j%2?blue:'#3b91bd',{m:3,n:9,shade:navy})
   q.ribbon([tip(.676,.043,.005),tip(.782,.039,.006),tip(.884,.037,.006)],soot,{m:2,n:4})
   q.ribbon([tip(.856,.036,.007),tip(.962,.031,.005),tip(1.009,.003,.004)],snow,{m:2,n:4})
  }
  fill(2)
 })
 let g=q.build(),rgb=g.attributes.color.array
 for(let i=0;i<rgb.length;i++)rgb[i]*=rgb[i]
 g.setAttribute('feather',new T.Float32BufferAttribute(part,1))
 return g
}
function wings(clock){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.wingTime=clock
  sh.vertexShader='uniform float wingTime; attribute vec3 dash;attribute float feather;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float t=dash.x+wingTime*dash.y,high=dash.z;
    float repeatBeat=.326+.641*smoothstep(-.83,.62,cos(t*.156));
    float beat=max(repeatBeat,high);
    float side=sign(position.x),x=abs(position.x);
    if(x>.088&&feather>.5&&feather<1.5){
     float forearm=smoothstep(.331,.477,x);
     float turn=.075+sin(t)*.976*beat;
     float fold=.06+.469*sin(t-1.611)*beat;
     float u=max(0.,x-.342),v=x-.088-u;
     transformed.x=side*(.088+v*cos(turn)+u*cos(turn+fold));
     transformed.y+=v*sin(turn)+u*sin(turn+fold);
     transformed.z+=.106*forearm*beat*cos(t-.613);
    }
    if(feather>1.5){
     float tail=smoothstep(.311,1.258,position.z);
     float wave=t*.517-3.*position.z;
     transformed.y+=tail*(.173*sin(wave)-high*.05);
     transformed.x+=tail*(.131*cos(wave*.67)+side*.091*high);
    }
    float clear=distance(instanceMatrix[3].xyz,cameraPosition);
    transformed*=smoothstep(2.57,8.54,clear);
  `)
 }
 m.customProgramCacheKey=()=>'longwing'
 return m
}
export function magpies(scene,t,clock){
 const R=rng(567263),trips=[]
 for(let [s,road,side,count,speed,loft] of [
  [1142,0,-1,3,18.37,3.871],[1541,0,1,5,21.6,3.527],
  [4063,0,-1,2,23.417,3.157],[4514,0,1,4,22.56,4.061],
  [4590,4,-1,5,17.654,2.968],[4734,4,1,3,21.319,3.441],
  [6331,0,1,2,24.341,3.163],[6995,0,-1,4,18.13,3.344]
 ]){
  for(let i=0;i<count;i++){
   const pitch=R()*TAU
   const k=i%2===1&&count>3?-side:side
   const mid=(count-1)*.5
   trips.push({s:s+(i-mid)*3.841,road,i,k,loft:loft+R()*.71,speed:speed+2.327*R(),
    turn:pitch,lift:21.421+4.216*R(),delay:.073*i+.241*R(),scale:1.113+R()*.598,
    lead:70.51+R()*15.92,fade:.911+R()*.327})
  }
 }
 const span=new T.InstancedBufferAttribute(new Float32Array(trips.length*3),3)
 const g=plumage()
 g.setAttribute('dash',span)
 const flock=new T.InstancedMesh(g,wings(clock),trips.length),obj=new T.Object3D()
 flock.frustumCulled=false;flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 flock.count=0;flock.visible=false
 scene.add(flock)
 let previous=null,last=0
 const go=r=>{
  if(!r)return
  const a=r.me,d=mod(a.s,t.L)
  const restart=r!==previous||last>r.t+.001
  previous=r;last=r.t
  let n=0
  for(let b of trips){
   const {i,k,s,road,turn,loft,scale,speed,lead}=b
   const unit=road?t.forks[road-1].scale:1
   const dist=(s-d)*unit
   if(restart||dist>lead+6||dist<-164||road!==a.route){b.began=null;continue}
   if(b.began==null&&dist<lead)b.began=r.t-max(0,lead-dist)/max(43,a.v)+b.delay
   if(b.began==null)continue
   const v=r.t-b.began
   if(v<0||v>4.093)continue
   const climb=smooth(v,.041,1.383)
   const sweep=smooth(v,.119,2.704+.112*cos(turn))
   const edge=road?8.041:14.415
   const x=k*(edge*(1-1.782*sweep)-sin(v*3.082+turn)*1.617)
   const w=s+(v*speed+.712*cos(1.471*v+turn))/unit
   const avoid=1-smooth((w-d)*unit,5.1,24.72)
   let h=loft+avoid*4.861+min(.662,.187*i)+sin(v*3.38+turn)*.396
   h+=3.357*(1-climb)+4.52*smooth(v,2.237,3.713)
   const p=t.sample(w,x,h,{},road)
   const cross=smooth(v,0,.87)*(1-smooth(v,1.081,2.761))
   const yaw=k*(.154+cross*(road?.413:.632)+.189*cos(v*2.183+turn))
   const twist=k*(.493*sin(v*2.647+turn)+.147*cos(turn+v*.718))
   const pitch=p.pitch+.651*sin(PI*avoid)-.26*(1-climb)+smooth(v,1.328,3.131)*.24+.097*cos(v*1.246+turn)
   const fade=smooth(v,0,.337)*(1-smooth(v,2.981,4.093))
   obj.scale.setScalar(scale*fade)
   obj.position.set(p.x,p.y,p.z)
   obj.rotation.set(pitch,-p.heading+yaw,twist,'YXZ')
   obj.updateMatrix()
   flock.setMatrixAt(n,obj.matrix)
   span.setXYZ(n++,turn,b.lift,.932*(1-sweep)+.72*sin(PI*avoid))
  }
  flock.visible=n>0;flock.count=n
  if(n)span.needsUpdate=flock.instanceMatrix.needsUpdate=true
 }
 go.dispose=()=>flock.dispose()
 return go
}

