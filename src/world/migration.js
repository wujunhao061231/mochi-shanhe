import {coloursOf} from '../journeys/atlas.js'
import {flightOfGeese} from './gooseLine.js'
import * as T from 'three'
import {magpies} from './azureMagpie.js'
import {riverFlocks} from './whiteHerons.js'
import {escort} from './craneLift.js'
import {Quill} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {clamp,mix,rng,smooth} from '../data.js'

// The forearm sweeps ahead of the primary feathers. Two articulations
// let the tip trail the wrist on the recovery stroke.
export function crane(dark,heron=false){
 const q=new Quill(7344,true)
 const ink='#192630',white=dark?'#553d32':'#fff6da',feather=dark?'#a58365':'#cad4c9'
 q.oval([0,.04,0],[.159,.134,.496],white,{n:11,m:6,shade:feather,grade:-1})
 if(heron){
  q.line([[0,.046,-.241,.115],[0,.082,-.427,.117],[0,.161,-.581,.079],[0,.356,-.492,.061],[0,.414,-.689,.069]],white,.068,{m:6,n:8,shade:feather})
  q.oval([0,.424,-.704],[.092,.083,.153],white,{n:9,m:5,grade:-1,shade:feather})
  q.line([[0,.406,-.782,.048],[0,.373,-1.217,.003]],'#daa455',.039,{m:4,n:7,shade:'#925131'})
  q.pair(()=>{
   q.oval([.083,.436,-.752],[.023,.024,.025],ink,{n:4,m:3})
   q.ribbon([[.026,.476,-.631,.023],[.066,.512,-.443,.016],[.073,.431,-.219,.002]],white,{n:4,m:2})
  })
 }else{
 q.line([[0,.067,-.289,.093],[0,.098,-.521,.067],[0,.082,-.742,.057],[0,.161,-.904,.054],[0,.182,-1.11,.048]],dark?ink:white,.07,{m:5,n:10,shade:ink})
 q.oval([0,.212,-1.12],[.076,.077,.131],ink,{n:7,m:4})
 q.oval([0,.271,-1.13],[.066,.037,.096],dark?ink:'#c52b1c',{n:6,m:3})
 q.line([[0,.211,-1.182,.043],[0,.171,-1.531,.003]],'#dab860',.04,{m:4,shade:'#453523'})
 }
 q.pair(()=>{
  q.line([[.059,-.028,.274,.026],[.07,-.014,.676,.022],[.077,-.053,1.224,.008]],ink,.014,{n:5,m:4})
  q.ribbon([[.014,.074,.341,.061],[.071,.059,.511,.093],[.129,.109,.741,.009]],heron?feather:ink,{n:5,m:2})
  q.add(9,3,(u,v)=>{
   let extent=Math.sin(PI*u)**.512
   return [.059+u*1.041,.044+.065*extent+.093*Math.sin(PI*v),-.21+.086*u+.242*u**3+(.448+.156*extent-.133*u)*v]
  },white,{shade:feather})
  for(let j=0;j<12;j++){
   let v=j/11,x=.201+.969*v,z=-.086+.378*v
   let d=smooth(v,.196,.9)
   let len=.344+.398*d
   q.ribbon([[x,.075,z,.042],[x+.077,.062,z+.181,.091],
    [x+len*(.229+.431*d),.042,z+.231+len*.167,.071],
    [x+len*(.39+.326*d),.021,z+.413+len*(.376-.331*d),.004]],
    heron?j%2?white:feather:j<6?feather:ink,{n:5,m:1,axis:'x',shade:heron?j>7?'#486366':white:j<4?white:ink})
  }
 })
 const g=q.build(),rgb=g.attributes.color.array
 for(let i=0;i<rgb.length;i++)rgb[i]*=rgb[i]
 return g
}
export function featherInk(clock){
 let m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.flyClock=clock
  sh.vertexShader='uniform float flyClock;attribute vec3 beating;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float speed=beating.x;
   float phase=flyClock*speed+beating.y;
   float glide=.103+.876*smoothstep(-.21,.722,sin(.881*flyClock+beating.y));
   float accord=clamp(-beating.z,0.,1.);
   glide=mix(glide,.91,accord);
   float s=sign(position.x),arm=abs(position.x);
   float a=(.18+sin(phase)*.769*glide)*s;
   float b=(.143+sin(phase-1.266)*.521*glide)*s;
   if(arm>.127){
    float x=position.x-.77*s;
    if(arm>.77){
     transformed.xy=vec2(x*cos(b)-position.y*sin(b)+.77*s,x*sin(b)+position.y*cos(b));
     transformed.z+=.047*glide*cos(phase)*arm;
    }
    x=transformed.x-.127*s;
    transformed.xy=vec2(x*cos(a)-transformed.y*sin(a)+.127*s,x*sin(a)+transformed.y*cos(a));
   }
   transformed.y-=glide*.081*sin(phase-.22);
   if(beating.z>.001){
    vec3 rest=position;
    float fold=smoothstep(.115,.36,arm);
    rest.x=mix(rest.x,(.123+.068*arm)*s,fold);
    rest.y-=fold*(.086+.071*arm);
    rest.z+=fold*.218*arm;
    if(rest.z<-.336){
     float reach=smoothstep(.34,1.16,-rest.z);
     rest.z+=.575*reach;
     rest.y+=.376*reach;
    }else if(arm<.126&&rest.z>.342){
     float t=smoothstep(.346,1.209,rest.z);
     rest.y-=.573*t;
     rest.z-=t*.957;
    }
    transformed=mix(transformed,rest,beating.z);
   }
  `)
 }
 m.customProgramCacheKey=()=>'egret-stroke'
 return m
}
const places=[
 // s, route, side of approach, height, number, radius, scale
 [[274,0,-1,12,6,22,1.21],[503,1,1,6,5,21,1.028],[1270,2,1,17,7,42,1.521],[3550,0,1,10,7,23,1.111],[4982,4,-1,16,6,33,1.384],[5551,0,-1,9,4,27,1.051]],
 [[967,0,1,16,4,29,.72],[1804,0,-1,15,8,33,.961],[5551,0,1,11,5,31,.819]],
 [],[],
 [[293,0,-1,12,4,31,1.136],[615,1,1,7,4,16,1.01],[3533,0,1,14,6,28,1.052],[5081,4,-1,19,7,26,1.04],[7061,0,1,11,7,34,.871]],
 [[1314,0,1,13,4,24,1.187],[3761,0,-1,16,5,31,1.419],[6292,0,1,13,3,21,1.137],[8862,0,1,19,6,44,1.264]],
 [[848,1,-1,22,4,32,1.426],[5913,0,1,31,6,33,1.468],[5547,0,-1,18,4,28,1.443]],
 [[1657,0,-1,18,7,34,1.591],[4991,6,-1,27,6,18,1.331],[7987,4,1,18,5,33,1.31],[9641,5,-1,23,7,29,1.53]],
 [[455,0,-1,16,5,31,.783],[2019,0,1,19,6,34,1.057],[6684,5,-1,11,5,27,.774],[8921,7,1,17,7,32,.878]],
 [[1117,0,1,11,4,24,1.17],[4879,0,-1,26,5,29,1.215],[9145,0,1,17,5,31,1.103]],
 ...coloursOf('flocks')
]

export function migration(scene,t,terrain,clock){
 let paths=places[t.id]
 if(!paths.length)return null
 const R=rng(283536+t.id)
 const birds=[],m=new T.Object3D()
 const wide=[5,6,7].includes(t.id)
 for(let [s,lane,side,h,count,r,k] of paths){
  let p=t.sample(s,0,h,{},lane)
  let a=p.heading,z=R()*TAU
  let fly=(u,out)=>{
   let x=Math.sin(u)*r*side,d=Math.cos(u)*r*.737
   out.x=p.x+p.right*x+p.sin*d;out.z=p.z+p.sin*x-p.right*d
   out.vx=p.right*Math.cos(u)*side-p.sin*Math.sin(u)*.737
   out.vz=p.sin*Math.cos(u)*side+p.right*Math.sin(u)*.737
   return out
  }
  let y=p.y
  for(let j=0;j<36;j++){
   let q=fly(TAU*j/36,{})
   y=Math.max(y,terrain.at(q.x,q.z)+6.84)
  }
  for(let i=0;i<count;i++)birds.push({
   px:p.x,pz:p.z,fly,base:y+R()*2.31,dir:side,offset:Math.ceil(i/2)*3.17*(i%2?1:-1),phase:z-.093*i,
   rate:8.21/r,size:k*(.851+R()*.264),bank:R()*TAU
  })
 }
 let g=crane(t.id===6),material=featherInk(clock)
 const geese=t.id===7?flightOfGeese(scene,t,material):null
 const azure=t.id===0?magpies(scene,t,clock):null
 const lift=t.id===0?riverFlocks(scene,t,material,crane(false,true)):null
 // A second flock rests on the lotus caps of Luzhou Bridge. They
 // sweep away from the approaching car in waves, independently of the
 // circling flock. Both eyes share a single take-off instant.
 const rail=[]
 if(t.id===4){
  let f=t.forks[3]
  for(let [i,k] of [[17,-1],[18,-1],[21,1],[23,-1],[25,1],[28,1],[29,-1],[31,-1],[32,1],[33,1],[34,-1],[36,-1],[37,1],[38,-1],[39,1],[40,1]]){
   let s=f.s+i*4.81/f.scale,w=t.sample(s,0,0,{},4).width,sz=.784+R()*.215
   let p=t.sample(s,k*(w+.234),1.727+.621*sz,{},4)
   rail.push({p,k,sz,start:null,rate:10.647+R()*1.849,scale:R(),seed:R()*TAU,reach:43+R()*29})
  }
 }
 const procession=[]
 if(t.id===5){
  // Two formations coming out of the cloud deck. They turn with the
  // updraft on the windward side of the actual break, then peel off.
  for(let side of [-1,1]){
   let p=t.sample(side<0?2113:2157,side*8.471,side<0?-4.31:-1.162,{},2)
   for(let i=0;i<(side===1?4:5);i++){
    let x=side*(2.739*i+.84*R()),z=4.62-i*4.138+R()
    procession.push({
     x:p.x+x*p.right+z*p.sin,y:p.y-1.345*i+R(),z:p.z+x*p.sin-z*p.right,
     home:p,side,i,pace:10.693+R()*4.463,seed:TAU*R(),size:1.29+.43*R(),begin:null
    })
   }
  }
 }
 let cap=birds.length+rail.length+procession.length+(t.id===0?8:0)
 const beats=new T.InstancedBufferAttribute(new Float32Array(cap*3),3)
 g.setAttribute('beating',beats)
 const group=new T.InstancedMesh(g,material,cap)
 if(__DEV__)group.userData.flock=procession
 group.instanceMatrix.setUsage(T.DynamicDrawUsage);group.frustumCulled=false;scene.add(group)
 for(let b of birds)b.step=7.483+R()*.813
 const q={}
 let held=null
 function fly(time,eye,r){
  if(r)held=r
  lift?.(r);azure?.(r);geese?.(time,eye,r)
  let count=0
  for(let j=0;j<birds.length;j++){
   const a=birds[j],u=a.phase+a.rate*time
   if((eye.x-a.px)**2+(eye.z-a.pz)**2>293**2)continue
   beats.setXYZ(count,a.step,a.bank,0)
   a.fly(u,q)
   let height=a.base+Math.sin(.398*time+a.phase)*2.15+.338*Math.sin(a.bank+.98*time)
   m.position.set(q.x-q.vz*a.offset,height,q.z+q.vx*a.offset)
   m.scale.setScalar(a.size)
   m.rotation.set(.082*Math.cos(.398*time+a.phase),Math.atan2(-q.vx,-q.vz),-.271*a.dir+.092*Math.sin(time*.63+a.bank),'YXZ')
   m.updateMatrix();group.setMatrixAt(count++,m.matrix)
  }
  for(let item of rail){
   let {p,k,sz,rate,seed,reach,scale}=item
   let dist=Math.hypot(eye.x-p.x,eye.y-p.y,eye.z-p.z)
   if(dist>193||item.start>time){item.start=null;continue}
   if(dist<reach&&item.start===null)item.start=time
   let u=item.start===null?0:time-item.start
   if(u>9)continue
   let flight=smooth(u,.023,.39)
   let go=Math.max(0,u-.103),along=(5.682+scale*4.87)*go*smooth(go,0,.816)
   let away=k*go*(4.876+scale*2.926)*smooth(go,0,.514)
   let top=.427*flight+go*(3.929+1.747*scale)+.162*Math.sin(seed+5.413*go)*flight
   m.position.set(p.x+p.right*away+p.sin*along,p.y+top,p.z+p.sin*away-p.right*along)
   m.rotation.set(.367*flight*(1-smooth(go,.626,2.289)),-p.heading-k*(.641+.151*Math.cos(seed+u*.474)),-.244*k*flight,'YXZ')
   m.scale.setScalar(sz)
   beats.setXYZ(count,rate,seed,1-flight)
   m.updateMatrix();group.setMatrixAt(count++,m.matrix)
  }
  for(let a of procession){
   const p=a.home,dist=Math.hypot(eye.x-p.x,eye.y-p.y,eye.z-p.z)
   if(dist>227||a.begin>time){a.begin=null;continue}
   if(dist<(a.side<0?126:119)&&a.begin===null)a.begin=time
   let delay=.082*a.i+(a.side<0?.052:0)
   let hold=a.begin===null?0:Math.max(0,time-a.begin-delay)
   if(hold>9.67)continue
   let s=hold*a.pace,flap=Math.sin(a.seed+hold*1.82)
   let turn=smooth(hold,.33,3.76)
   let dx=s*a.side*(-.056+.62*turn)+.721*flap,dy=hold*(4.411-2.017*turn)+10.637*smooth(hold,.29,1.95)+.581*flap
   m.position.set(a.x+p.right*dx+p.sin*s,a.y+dy,a.z+p.sin*dx-p.right*s)
   m.rotation.set(.13+.237*(1-turn),-p.heading+a.side*(.413-.985*turn),-a.side*(.318-.12*turn)+.094*flap,'YXZ')
   m.scale.setScalar(a.size)
   beats.setXYZ(count,5.376+.317*a.i,a.seed,0)
   m.updateMatrix();group.setMatrixAt(count++,m.matrix)
  }
  if(t.id===0)count=escort(t,held,group,count,m,beats,time)
  group.count=count;group.visible=count>0
  group.instanceMatrix.needsUpdate=beats.needsUpdate=true
 }
 fly.dispose=()=>{group.dispose();lift?.dispose();azure?.dispose();geese?.dispose()}
 return fly
}
