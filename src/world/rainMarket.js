import {PI,TAU,color,V} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'
import {walkHeight} from './frontage.js'
const {sin,cos}=Math
const copper='#bf8a4c',wood='#8d542e',ebony='#3c2928',teak='#624032',wheat='#dec18b',gold='#e49e4d',ink='#31383b',cinnabar='#bb3d25',duck='#2d6261'
const pair=[-1,1],ribs=24
function dome(i,u,t=0){
 let a=TAU*i/ribs
 return [cos(a)*u,-.142-.146*u-.272*u*u+t,sin(a)*u]
}
function spokes(b){
 b.pole(0,0,-1.422,1.359,.027,wood,.033,7)
 b.pole(0,0,-1.524,.212,.048,ebony,.042,7)
 b.pole(0,0,-.226,.227,.073,teak,.061,9)
 b.pole(0,0,-.193,.089,.077,copper,.077,8)
 b.pole(0,0,-.571,.133,.082,copper,.074,7)
 for(let i=0;i<ribs;i++){
  chain(b,[dome(i,.042),dome(i,.452,-.016),dome(i,.812,-.016),dome(i,1.025)],i%3?wood:ebony,.013,3)
  beam(b,dome(i,.619,-.02),[0,-.544,0],.011,gold,.009,3)
  beam(b,dome(i,1),dome(i+1,1),.012,wheat,.012,3)
 }
}
export function rainMarketModels(make,p,id){
 if(id!==4)return
 make('umbrellaRibs',spokes)
 make('paperShop',b=>{
  for(let k of pair)for(let i of pair){
   let x=2.717*k,z=i*1.041
   b.pole(x,z,-.283,3.491,.071,teak,.077,6,skin.wood)
   for(let j of [0,1,2])b.pole(x,z,.934+j*.786,.116,.101,ink,.098,7)
   beam(b,[x,1.88,z],[x-.925*k,2.718,z],.061,wood,.065)
  }
  b.clad(skin.wood,0,.23,0,5.468,.767,1.936,wood)
  b.prism(0,.938,0,5.957,.152,2.291,teak)
  for(let i=-3;i<=3;i++)b.prism(i*.736,.294,.989,.061,.647,.067,ink)
  for(let i=-1;i<=1;i++){
   for(let j=0;j<4;j++){
    let z=-.5+j*.323
    let h=1.102+.108*(3-Math.abs(i))
    b.pole(i*1.544,z,1.136,.378,.11,wheat,.117,6)
    beam(b,[i*1.544-.611,h,z],[i*1.544+.627,h,z],.126,i===-1?cinnabar:i===0?duck:wheat,.113,7,skin.paper)
   }
  }
  for(let k of pair){
   beam(b,[-2.984,2.826,k*1.042],[2.984,2.826,k*1.042],.091,teak)
   let roof=(u,v)=>[(u-.5)*6.39,3.471-.811*v+.191*v*v-.073*sin(PI*u*3),k*v*1.492]
   relief(b,roof,15,5,k===1?duck:ink,skin.cloth)
   for(let j=0;j<11;j++){
    let x=(j-5)*.573
    b.quad([x-.273,2.909,k*1.481],[x+.272,2.909,k*1.481],[x+.273,2.471,k*1.511],[x-.274,2.417,k*1.485],j===5?copper:duck,.856,skin.paper)
   }
   b.lantern(k*2.267,2.089,1.479,'#cf4829',.638)
  }
  beam(b,[-3.209,3.469,0],[3.207,3.469,0],.073,wood)
 })
 make('paperRack',b=>{
  for(let k of pair){
   b.prism(k*2.476,.01,0,.474,.274,1.364,ebony)
   b.pole(k*2.476,0,-.573,3.953,.071,wood,.071,8,skin.wood)
   for(let i of pair)beam(b,[k*2.476,1.029,0],[k*2.476,.117,i*.47],.049,wood)
  }
  for(let h of [1.387,2.593,3.14])beam(b,[-2.734,h,0],[2.782,h,0],.052,teak)
 })
}
function faces({drawings}){
 for(let k=0;k<4;k++){
  let v=[],c=[],ix=[],uv=[]
  let dye=color(['#ed774c','#6eaf9b','#ffd894','#efe4c7'][k])
  let hem=color([cinnabar,duck,'#a84a2b',teak][k])
  let rings=[0,.14,.361,.582,.805,.884,.901,.952,1]
  for(let i=0;i<ribs;i++){
   for(let j=0;j<rings.length-1;j++){
    let index=v.length/3
    for(let [row,u] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){
     let p=dome(row,rings[u]),col=j===5||j===7?hem:dye
     v.push(...p)
     let f=(i%2?.843:.94)*(.91+.093*cos(TAU*i/ribs))*(.768+.228*rings[u])
     c.push(col.r*f,col.g*f,col.b*f)
     uv.push(...drawings.atlas(k,p[0]*.486+.5,p[2]*.486+.5))
    }
    ix.push(index,index+1,index+2,index,index+2,index+3)
   }
  }
  drawings.asset('umbrellaSilk'+k,v,ix,uv,c)
 }
}
export function rainMarket(o){
 const {at,t,near,mark,clear,model,lights}=o,R=rng(425877)
 faces(o)
 let swing=[]
 function parasol(p,yaw,scale,kind,tilt,lean,hang=false){
  let sets=[]
  for(let key of ['umbrellaSilk'+kind,'umbrellaRibs']){
   let item=model[key]
   at(item,p,yaw,scale,scale,scale,tilt,lean)
   if(hang)sets.push(item.data[item.data.length-1])
  }
  if(hang)swing.push({p,yaw,scale,sets,tilt,lean,shift:R()*TAU})
 }
 function booth(s,k,wide=true,dx=3.708,sz=.952,f=0){
  let a=t.sample(s,0,0,{},f),p=t.sample(s,k*(edge(a,k)+dx),0,{},f)
  p.y=walkHeight(a,k,dx)+.017
  if(!clear.rim(p,dx-.125,f))return
  let yaw=-p.heading-k*PI/2,dx1=cos(yaw),dz1=-sin(yaw)
  let pt=(x,y,z)=>({x:p.x+sz*(dx1*x-dz1*z),y:p.y+y*sz,z:p.z+sz*(dz1*x+dx1*z)})
  at(wide?'paperShop':'paperRack',p,yaw,sz)
  mark(p,2.718*sz)
  if(wide){
   at('resident4',pt(1.089,0,-1.834),yaw,.91*sz)
   if(k<0)at('resident2',pt(-1.278,0,2.056),yaw+PI-.272,.887*sz)
   parasol(pt(2.137,2.592,1.263),yaw,.894*sz,2,-.338,1.34)
   parasol(pt(-2.426,1.289,1.23),yaw,1.028*sz,0,.331,1.218)
   lights.push(pt(-2.267,2.19,1.47))
  }else{
   for(let i=0;i<3;i++){
    let w=.795+R()*.098
    parasol(pt((i-1)*1.641,1.851+(i%2)*.977,1.116),yaw+.128*R(),w*sz,(i+2+Math.floor(s))%4,.76*(R()-.5),1.34+.221*R())
   }
  }
 }
 for(let [s,k,shop=1,offset=3.639,w=.951] of [
  [1578,1],[1641,-1,1,4.261],[1669,-1,0,4.571],
  [1787,1,1,3.142,.89],[1801,1,0,3.082],[1812,-1],[1818,-1,0,3.663],[1834,-1,1,4.295],
  [1866,1,0],[1876,1,0],[1903,-1],[1924,-1,0],[1942,-1,0],[2024,-1,1,4.131],[2047,-1,0,4.131],
  [2099,-1],[2121,-1,1,4.437],[2142,1,0,3.07],[2186,1,1,3.527,.847],[2195,1,0,3.179,.881]]){
  booth(s,k,!!shop,offset,w)
 }
 function row(s,h,n,skew,colors,scale=1){
  let s1=s-skew*.5,s2=s+skew*.5
  const support=(s,k)=>{
   let a=t.sample(s),p=t.sample(s,k*(edge(a,k)+1.833))
   p.y=walkHeight(a,k,1.837)
   return p
  }
  const l=support(s1,-1),r=support(s2,1)
  let low=.821+R()*.457
  function rope(u){
   return [mix(l.x,r.x,u),mix(l.y,r.y,u)+h-low*4*u*(1-u),mix(l.z,r.z,u)]
  }
  piece(o,'hangingLine'+s,b=>{
   for(let [p,i] of [[l,-1],[r,1]]){
    let {x,y,z}=p,c=cos(p.heading),d=sin(p.heading)
    b.pole(x,z,y-12.86,h+13.097,.097,wood,.091,7,skin.wood)
    b.pole(x,z,y-.277,.831,.221,ink,.214,7)
    for(let j of [1,2,3,4])b.pole(x,z,y+h-.173*j,.045,.121,wheat,.122,8)
    beam(b,[x-c*i*.61,y+h-.214,z-d*i*.61],[x+c*i*.637,y+h-.214,z+d*i*.637],.079,teak)
    beam(b,[x,y+h-.982,z],[x-c*i*.54,y+h-.226,z-d*i*.54],.061,wood)
    b.lantern(x-c*i*.491,y+h-.937,z-d*i*.491,'#e08b3b',.538)
   }
   chain(b,Array.from({length:23},(_,i)=>rope(i/22)),ebony,.029,4)
   for(let j=0;j<n;j++){
    let u=(j+.985)/(n+.97),a=rope(u),d=R()*.691+.347
    let p={x:a[0],y:a[1]-d,z:a[2]}
    beam(b,a,[p.x,p.y,p.z],.017,teak,.016,3)
    let k=colors[j%colors.length]
    parasol(p,R()*TAU,(1.12+R()*.478)*scale,k,R()*.9-.45,R()*.62-.31,true)
   }
  })
 }
 const vermilion=[0,2,3,0,2,0,3],jade=[1,2,3,1,3,0]
 for(let [i,s] of [1586,1595,1604,1614,1626,1643].entries())row(s,10.628+cos(i*.85)*1.007,6+(i%2),5.19,vermilion,1.042)
 for(let [i,s] of [1853,1864,1872,1881,1889,1898,1906,1914].entries())row(s,10.93+sin(i*.68)*1.091,6+(i%2),-4.268,jade)
 for(let [i,s] of [2134,2141,2150,2159,2166,2172].entries())row(s,10.524+.833*cos(.94*i),6,-3.22,i%2?vermilion:jade,1.116)
 for(let i=0;i<4;i++)model['umbrellaSilk'+i].animated=true
 model.umbrellaRibs.animated=true
 model.umbrellaRibs.reach=126
 t.markets=[1606,1832,1906,2093,2161]
 return (time,cam)=>{
  // About the top connection only, so no umbrella slides on its string.
  for(let {p,yaw,tilt,lean,scale,shift,sets} of swing){
   if((p.x-cam.x)**2+(p.z-cam.z)**2>172**2)continue
   let roll=tilt+.087*sin(time*2.23+shift)+.035*sin(time*3.67+p.z*.261)
   let pitch=lean+.065*cos(1.884*time+shift*2)
   const obj=o.pack.tmp
   obj.rotation.set(pitch,yaw+.129*sin(1.53*time-shift),roll,'YXZ')
   obj.position.copy(p);obj.scale.setScalar(scale);obj.updateMatrix()
   for(let a of sets)a.mat.copy(obj.matrix)
  }
 }
}
