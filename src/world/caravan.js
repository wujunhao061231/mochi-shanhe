import * as T from 'three'
import {PI,TAU} from '../util.js'
import {rng,smooth,clamp,mix,mod} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from './toolkit.js'

const pair=[-1,1],silk='#d0a156',cinnabar='#a4381d',wine='#64291f',ink='#37201c',saddle='#45221a',bright='#f4d399'
const {sin,cos,exp}=Math
// Each row is radius, belly and spine at a cross-section. Separate peaks
// and the dipping neck leave the silhouette legible on the top of a dune.
function animal(b,i){
 const coat=['#99532b','#c1833f','#75422a'][i],mane=['#65361f','#764522','#50271e'][i]
 const colour=['#8b281b','#196262','#72353e'][i]
 const body=(u,t)=>{
  let x=u*2-1,r=Math.sin(u*PI)**.421
  let rear=exp(-((x+.365)**2)*21.6)*.447,front=exp(-((x-.388)**2)*22.7)*.406
  let back=r*(.442+rear+front),q=cos(TAU*t)
  let width=r*(.334+.065*cos(6.31*x))
  let y=1.592+q*(q>0?back:.509*r)
  width*=1-.371*smooth(y,1.82,2.33)
  return [x*1.127,y,sin(TAU*t)*width]
 }
 relief(b,body,27,14,(u,t)=>cos(t*TAU)>.623?mane:coat,0,(u,t)=>.781+.347*cos(TAU*t))
 const neck=[[.788,1.443,0,.31],[1.062,1.461,0,.233],[1.283,1.591,0,.201],[1.381,1.889,0,.176],[1.415,2.151,0,.134],[1.535,2.317,0,.153]]
 chain(b,neck,coat,.173,9)
 for(let k=0;k<4;k++)beam(b,[1.293+.029*k,1.704+k*.138,0],[1.141+.041*k,1.687+k*.129,0],.099,mane,.022,6)
 jewel(b,1.597,2.326,0,.246,.171,.155,coat,10,6)
 jewel(b,1.837,2.286,0,.223,.12,.125,coat,9,5)
 jewel(b,1.941,2.212,0,.122,.057,.109,mane,8,5)
 beam(b,[1.843,2.253,-.149],[1.843,2.253,.149],.023,saddle,.023,5)
 for(let k of pair){
  jewel(b,1.633,2.365,k*.141,.034,.035,.023,ink,5,4)
  jewel(b,2.002,2.316,k*.077,.034,.019,.029,mane,5,3)
  beam(b,[1.462,2.426,k*.053],[1.384,2.564,.146*k],.068,mane,.031,5)
  chain(b,[[1.505,2.476,k*.048],[1.593,2.279,k*.169],[1.843,2.253,k*.144],[1.878,2.384,k*.021]],cinnabar,.022,4)
  chain(b,[[1.532,2.271,k*.135],[1.393,1.866,k*.211],[1.224,1.51,k*.223],[1.151,1.431,k*.141]],silk,.019)
  jewel(b,1.083,1.273,k*.132,.065,.097,.057,silk,5,3)
 }
 for(let k of pair)for(let z of pair){
  const front=k>0,ankle=front?.79:-.813
  const leg=[[k*.683,1.536,z*.192,.184],[k*.61,1.261,z*.212,.143],[front?.732:-.598,1.032,z*.227,.096],[front?.694:-.897,.694,z*.242,.084],[front?.748:-.824,.539,z*.246,.056],[ankle,.173,z*.263,.043],[ankle+.044,.075,z*.263,.054]]
  chain(b,leg,coat,.067,7)
  jewel(b,leg[3][0],.694,z*.249,.092,.108,.084,mane,6,3)
  jewel(b,ankle+.087,.061,z*.263,.141,.069,.076,ink,6,3)
 }
 chain(b,[[-.957,1.766,0,.052],[-1.194,1.396,.042,.046],[-1.212,1.082,.075,.047],[-1.19,.816,.127,.081],[-1.158,.738,.143,.028]],mane,.065,6)
 for(let k of pair){
  const cloth=(u,t)=>[(u-.5)*1.371,1.331+.609*t+.194*exp(-((u-.23)**2)*33)*t,k*(.409-.188*t**3+.052*sin(PI*t))]
  relief(b,cloth,10,4,colour,skin.cloth,(u,t)=>1.051+.41*t)
  chain(b,Array.from({length:9},(_,j)=>cloth(j/8,.109)),silk,.031,4)
  for(let j=0;j<7;j++){
   let x=(j-3)*.201
   beam(b,[x,1.335,k*.411],[x+.01,1.212,k*.417],.029,j%2?silk:bright,.023,5)
  }
 }
 if(i===0){
  // A mounted merchant drawing the lead rein across the saddle.
  b.pole(0,0,1.93,.671,.334,'#286165',.217,7,skin.cloth)
  b.pole(0,0,2.128,.121,.321,silk,.298,8)
  jewel(b,.071,2.773,0,.159,.214,.147,'#a76438')
  b.pole(.057,0,2.844,.158,.211,bright,.168,8,skin.cloth)
  for(let k of pair){
   chain(b,[[0,2.481,.142*k,.128],[.172,2.226,.261*k,.107],[.411,2.291,.125*k,.078]],'#467475',.121,6)
   chain(b,[[.005,2.033,.152*k,.127],[.277,1.813,.414*k,.102],[.12,1.475,.469*k,.072]],ink,.098,6)
   jewel(b,.197,1.446,.462*k,.149,.077,.068,ink,6,3)
   chain(b,[[.412,2.298,k*.124],[.991,2.039,k*.224],[1.832,2.264,k*.119]],wine,.014,4)
  }
  chain(b,[[-.082,2.903,.016],[-.318,2.812,.024],[-.544,2.877,.085]],bright,.063,5)
 }else for(let k of pair){
  b.clad(skin.cloth,-.023,1.522,k*.464,.878,.643,.36,i===1?'#c66a2c':'#4c7967',1,.842)
  for(let j of pair)b.prism(j*.197,1.519,k*.661,.056,.634,.033,wine)
  b.prism(-.01,1.792,k*.664,.896,.079,.054,bright)
  beam(b,[-.531,2.203,k*.419],[.449,2.203,k*.419],.136,colour,.136,7,skin.cloth)
 }
}
export function caravanModels(make,p,id){
 if(id!==2)return
 for(let n=0;n<3;n++)make('camel'+n,b=>animal(b,n))
}
export function pace(m,clock){
 const prev=m.onBeforeCompile
 m.onBeforeCompile=(s,r)=>{
  prev.call(m,s,r)
  s.uniforms.march=clock
  s.vertexShader='attribute vec4 pads;uniform float march;\n'+s.vertexShader.replace('vTile=tileCode;',`
    vTile=tileCode;
    float x=position.x,y=position.y,z=position.z;
    float stride=3.942*march+423.16*length(instanceMatrix[0].xyz);
    float beat=sin(2.*stride);
    float back=smoothstep(.612,1.67,y);
    transformed.y+=back*.034*beat;
    transformed.z+=back*.044*cos(stride);
    if(y<1.309&&abs(x)<1.056&&abs(x)>.373&&abs(z)<.37){
     float a=stride+(x>0.?-.36:.36)+(z>0.?3.141593:0.);
     float u=1.-smoothstep(.031,1.39,y);
     float lift=pow(max(.001,cos(a)),1.72);
     float ph=fract(a*.159154943+.25);
     float stepDistance=1.63057/length(instanceMatrix[0].xyz);
     transformed.x+=u*stepDistance*(-.25-ph+smoothstep(0.,.5,ph));
     transformed.x+=lift*.108*sin(u*3.141593)*sign(x);
     float pad=x>0.?(z>0.?pads.w:pads.z):(z>0.?pads.y:pads.x);
     transformed.y+=u*(.157*lift+pad);
    }
    if(x>1.06&&y>1.46){
     float neck=smoothstep(1.46,2.34,y);
     transformed.y+=neck*.076*cos(stride-.7);
     transformed.x+=neck*.047*sin(2.*stride);
     transformed.z+=neck*.058*cos(.51*stride);
    }
    if(x<-1.12)transformed.z+=.116*cos(1.83*stride)*(1.-smoothstep(.72,1.64,y));
  `)
 }
 m.customProgramCacheKey=()=>'caravan'
 return m
}

// Each train follows a closed, round-ended trail on a surveyed shelf.
// Use arc length for the pace. Knees and hooves are animated separately.
export function caravan({t,terrain,model,clear,at}){
 if(t.id!==2)return
 let R=rng(1545),mules=[],paths=[]
 const toe=new T.Vector3()
 const target=new T.Object3D(),body=1.076
 function line(a,b,k,off,N,leader){
  const r=3.327,d=b-a,c=r*PI,P=2*(d+c)
  const point=(n)=>{
   let s,x,q=mod(n,P)
   if(q<d){s=a+q;x=-r}
   else if(q<d+c){
    let u=(q-d)/r;s=b+sin(u)*r;x=-r*cos(u)
   }else if(q<2*d+c){s=b-(q-d-c);x=r}
   else{
    let u=(q-2*d-c)/r;s=a-sin(u)*r;x=r*cos(u)
   }
   const p=t.sample(s,(off+x)*k)
   p.y=terrain.at(p.x,p.z)
   return p
  }
  const arc=[],n=Math.ceil(P/.846)
  let L=0,o
  for(let i=0;i<=n;i++){
   const p=point(P*i/n)
   if(!clear.rim(p,3.425)||p.y<-.83)return
   if(o)L+=Math.hypot(p.x-o.x,p.y-o.y,p.z-o.z)
   p.arc=L;arc.push(p);o=p
  }
  const place=(u)=>{
   let f=mod(u,L),j=Math.floor(f*n/L)
   while(j<n-1&&f>=arc[j+1].arc)j++
   while(j>0&&f<arc[j].arc)j--
   const p=arc[j],q=arc[j+1],v=clamp((f-p.arc)/(q.arc-p.arc))
   return {x:mix(p.x,q.x,v),y:mix(p.y,q.y,v),z:mix(p.z,q.z,v)}
  }
  paths.push({first:a,last:b,arc})
  for(let i=0;i<N;i++){
   let kind=i===0?0:1+i%2,n='camel'+kind,set=model[n]
   let phase=leader+L*.5-(i*5.216+R()*.287),k=body*(1.14+R()*.267)
   at(n,place(phase))
   const sample=set.data.at(-1)
   set.animated=true;set.reach=143;set.contacts=true
   sample.pads=new Float32Array(4)
   mules.push({set,sample,phase,k,place})
  }
 }
 line(429,592,-1,19.86,7,37)
 line(3102,3267,-1,20.541,8,-27)
 line(4871,5012,1,20.22,5,-3)
 line(6189,6434,-1,20.36,9,12)
 if(__DEV__)t.processions=paths
 return time=>{
  for(let {place,phase,k,set,sample} of mules){
   let d=phase+time*1.023
   let p=place(d),a=place(d-.953),b=place(d+.953)
   let angle=Math.atan2(a.z-b.z,b.x-a.x)
   let roll=Math.atan2(b.y-a.y,Math.hypot(b.z-a.z,b.x-a.x))
   let delta=terrain.at(p.x+.462*sin(angle),p.z+.462*cos(angle))-terrain.at(p.x-.462*sin(angle),p.z-.462*cos(angle))
   let pitch=-Math.atan(delta/.924)
   target.position.set(p.x,(a.y+b.y+p.y)*.333333-.021,p.z)
   target.rotation.set(clamp(pitch,-.123,.123),angle,clamp(roll,-.163,.163),'YXZ')
   target.scale.set(k,k,k)
   target.updateMatrix()
   let stride=3.942*time+423.16*k
   for(let i=0;i<4;i++){
    let left=i%2<1,front=i>1
    let ph=mod((stride+(front?-.36:.36)+(left?0:PI))/TAU+.25,1)
    let dx=1.63057/k*(-.25-ph+smooth(ph,0,.5))
    toe.set((front?.877:-.726)+dx,0,left?-.263:.263).applyMatrix4(target.matrix)
    sample.pads[i]=clamp((terrain.at(toe.x,toe.z)-toe.y-.015)/k,-.256,.261)
   }
   sample.mat.copy(target.matrix)
   sample.b.copy(set.geo.boundingSphere).applyMatrix4(sample.mat)
  }
 }
}
