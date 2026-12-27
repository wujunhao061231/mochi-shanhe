import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU,canvas,texture,basic,geom} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {skyDraft} from '../surfaces.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
import {beam,chain,carved,jewel,ovalArc,relief} from './toolkit.js'

const both=[-1,1],hemp='#805232',bark='#583420',wax='#d5ac6e',night='#22252b',red='#8d3023'
const {sin,cos,ceil,max,min,abs,hypot}=Math

// A pair of timber tripods with transverse braces. The cable saddle is
// directly above the road-bearing frame. Nothing reaches across at eye level.
function saddle(b){
 for(let d of both){
  const x=d*6.958
  b.clad(skin.wood,d*6.907,-2.067,0,2.166,2.713,4.199,bark)
  b.clad(skin.lintel,d*6.907,.581,0,2.333,.625,4.38,jade)
  for(let k of both){
   let z=k*1.22
   beam(b,[x,.8,z],[x,16.628,z*.561],.464,bark,.344,8,skin.wood)
   for(let y of [1.631,2.161,6.273,6.81,10.042,10.586,14.606,15.139]){
    let a=y>=10?wax:brass
    b.pole(x,z*(1-(y-.8)*.02781),y,.124,.49,a,.49,8,skin.rail)
   }
   b.clad(skin.wood,x,11.73,z,2.209,.404,.652,red)
   beam(b,[x,7.21,z],[d*3.354,10.571,z],.177,red,.242,6,skin.wood)
   beam(b,[x,12.17,z],[d*9.917,15.107,z],.173,bark,.194,5)
   if(k===1)b.clad(skin.wood,x,15.281,0,2.114,.292,3.871,red)
   b.clad(skin.wood,x+k*.834,15.57,0,.441,.451,4.148,jade)
   jewel(b,x+k*.834,15.763,2.147,.259,.258,.226,brass,7,4)
  }
  for(let y of [4.527,7.26,11.196,15.036]){
   b.clad(skin.wood,x,y,0,.513,.592,3.434,red)
   b.prism(x,y+.437,0,.558,.097,3.584,brass)
  }
  b.clad(skin.rail,x,1.481,0,1.028,4.201,1.881,teal)
  b.clad(skin.wood,x,6.274,0,1.007,.522,3.382,red)
  b.clad(skin.wood,x,14.99,0,6.587,.476,.523,teal)
  b.pole(x,0,15.491,2.138,.721,brass,.348,8,skin.rail)
  b.pole(x,0,17.549,.452,.471,teal,.407,10)
  jewel(b,x,18.124,0,.422,.736,.42,light,11,6)
  windBell(b,9.917*d,13.635,0,1.384)
  for(let k of both){
   b.pole(x+d*1.734,k*1.384,14.171,1.352,.084,brass)
   carved(b,[[x,15.74,k*1.323,.231],[d*8.78,15.693,k*1.394,.217],[d*9.947,16.221,k*1.402,.127],[d*10.171,16.877,k*1.353,.026]],teal)
  }
 }
 b.clad(skin.wood,0,10.139,0,17.641,.845,.573,red)
 b.clad(skin.lintel,0,10.948,0,15.17,.551,.656,jade)
 b.prism(0,10.136,0,17.947,.152,.715,brass)
 // The overhead truss is tied with a fan pattern of cords.
 for(let k of both){
  chain(b,[[6.974*k,15.347,.43],[1.137*k,11.116,.433]],wax,.079)
  chain(b,[[6.974*k,14.893,-.47],[3.447*k,11.431,-.489]],hemp,.084)
 }
 for(let x of [-3.82,0,3.82])windBell(b,x,8.975,0,x===0?1.163:1.312)
 b.clad(skin.wood,0,-1.791,0,18.171,.787,2.781,bark)
}
function trestle(b){
 for(let d of both){
  for(let k of both)beam(b,[k*6.903,-.94,d*1.184],[k*7.841,-23,d*2.119],.563,bark,.882,6,skin.wood)
  beam(b,[d*7.416,-17.811,0],[-d*6.916,-2.711,0],.338,red,.324,8,skin.wood)
 }
 for(let j=0;j<4;j++)b.clad(skin.wood,0,-4.01-j*6.012,0,16.881,.496,2.036,oak)
}
function capstan(b){
 b.clad(skin.wood,0,-1.667,0,4.571,1.334,6.624,bark)
 b.clad(skin.lintel,0,-.324,0,4.928,.633,6.767,red)
 for(let j of both){
  let x=1.469*j
  b.pole(x,0,.257,3.705,.313,oak,.276,8)
  beam(b,[x,.353,-2.06],[x,3.609,.216],.194,hemp)
  beam(b,[x,.353,2.04],[x,3.609,-.216],.194,hemp)
  for(let i=0;i<20;i++){
   let a=i*TAU/20,c=(i+1)*TAU/20
   const p=t=>[x,2.567+1.915*cos(t),1.915*sin(t)]
   beam(b,p(a),p(c),.154,red,.154,5)
   if(i%2===0)beam(b,[x,2.567,0],p(a),.096,wax)
  }
 }
 beam(b,[-2.036,2.567,0],[2.034,2.567,0],.347,brass)
 beam(b,[-1.369,2.567,0],[1.369,2.567,0],.928,bark,.928,18)
 for(let j=-5;j<=5;j++){
  let u=j*.226
  beam(b,[u,2.567,0],[u+.176,2.567,0],1.082,j%3?hemp:wax,1.082,14)
 }
}
export function rigModels(make,id){
 if(id!==7)return
 make('saddle',saddle)
 make('saddleLeg',trestle)
 make('wuWinch',capstan)
}
function cables(o){
 const {t,at,summit,clear}=o
 const f=t.forks[0],sample=(d,x=0,y=0)=>t.sample(f.s+d/f.scale,x,y,{},1)
 const stations=[[19,3.549],[67,16.093],[149,20.746],[275,21.831],[373,15.361],[408,2.931]]
 for(let [d,h] of stations){
  let p=sample(d),k=(p.width+1.403)/6.958
  if(h<6){
   const q=sample(d,p.width+3.184,-.29)
   if(clear.rim(q,3.877,1))at('wuWinch',q,-p.heading,1.067,1.083,1.117)
   // Cantilever the anchor bed back into the bridge, under the decking.
   piece(o,'winchBed'+d,b=>{
    for(let z of [-2.63,0,2.63]){
     const leg=(dx,y)=>{let a=local(q,dx,y,z);return [a.x,a.y,a.z]}
     beam(b,leg(-7.91,-1.063),leg(2.38,-1.063),.372,oak,.367,6,skin.wood)
     beam(b,leg(-5.77,-3.936),leg(1.748,-1.037),.334,red,.346,6,skin.wood)
     beam(b,leg(-5.77,-3.936),leg(-5.77,-.271),.389,bark,.395,6,skin.wood)
    }
   })
   continue
  }
  at('saddle',p,-p.heading,k,h/16,1)
  const mat=sample(d,0,-14.632)
  let q=summit(mat,13.022,mat.y,3,-p.heading,.794)
  at('saddleLeg',p,-p.heading,k,q ? .9 : 1.127,1.551)
  if(!q){
   let floor=o.terrain.at(mat.x,mat.z)
   at('wuling3',{...mat,y:floor-5},-p.heading,11.372,mat.y-floor+5,8.023)
  }
 }
 const coord=p=>[p.x,p.y,p.z]
 const support=(d,k)=>sample(d,(sample(d).width+1.403)*k)
 for(let j=1;j<stations.length;j++){
  const [l,y]=stations[j-1],[r,h]=stations[j]
  let n=ceil((r-l)/4.229)
  // The catenary is straight in plan. The inner edge needs elevated
  // joints that return the loads to the curved line of the bridge.
  piece(o,'skyCord'+j,b=>{
   for(let k of both){
    if(k===-1&&(j===1||j===5))continue
    const A=j===1?sample(l,sample(l).width+3.184,-1.04):support(l,k)
    const B=j===5?sample(r,sample(r).width+3.184,-.448):support(r,k)
    const mid=sample((l+r)*.5)
    let sag=j===1||j===5?4.26:min(12.417,(A.y+y+B.y+h)*.5-mid.y-7.447)
    const link=(u,d=0)=>[mix(A.x,B.x,u)+d*mid.right,mix(A.y+y,B.y+h,u)-4*u*(1-u)*sag,mix(A.z,B.z,u)+d*mid.sin]
    let rope=[],hem=[],foot=[],guide=[]
    for(let i=0;i<=n;i++){
     let u=i/n,d=mix(l,r,u),p=sample(d),q=sample(d,(p.width+(j===5?1.39:.966))*k,-.921)
     const node=link(u)
     rope.push(node);hem.push(link(u,k*.321));foot.push(coord(q))
     const end=coord(q)
     if(k<0){
      // Clear the inside of the bend even at camera height.
      const joint=[end[0],end[1]+6.918,end[2]]
      guide.push(joint)
      if(i>0&&i<n){
       beam(b,joint,end,.089,bark,.104,6,skin.wood)
       beam(b,node,joint,.067,hemp,.065,5)
       jewel(b,...joint,.158,.223,.171,brass,6,4)
      }
     }
     if(i>0&&i<n){
      if(k>0)beam(b,node,end,.061,hemp,.074,5)
      beam(b,node,link(u,k*.362),.19,shadow,.211,6)
      if(i%4===2){
       let y=node[1]-.311
       jewel(b,node[0],y,node[2],.221,.219,.22,brass,6,4)
      }
     }
     if(k>0&&i<n){
      const end=sample(d,-p.width-(j===5?.683:1.243),j===5?-1.421:-1.022)
      beam(b,coord(q),coord(end),.246,oak,.248,5)
     }
    }
    chain(b,rope,bark,.201,7,skin.wood)
    chain(b,hem,wax,.111,5)
    chain(b,foot,red,.266,6,skin.wood)
    if(guide.length)chain(b,guide,red,.106,5,skin.wood)
   }
  })
 }
}

// Threaded vanes are driven by the very same pressure field as each
// axle. Integrate from the knot outwards so fabric never stretches.
function silk(o){
 const {t,pack,at}=o,spools=[]
 const data=[],color=[],index=[],uv=[]
 const N=18,fit=(s,d,length,ry,c,n)=>{
  let v=data.length/3,p=t.sample(s,0,0,{},1)
  let q=t.sample(s,(p.width+1.15)*d,ry,{},1)
  const ink=new T.Color(c),stripe=new T.Color('#ffd589')
  for(let i=0;i<=N;i++){
   let u=i/N,a=v+i*4
   for(let j=0;j<4;j++){
    let h=j===0||j===3||i===2||i===13?stripe:ink
    data.push(q.x,q.y,q.z)
    let k=.85+.153*cos(i*.8+n)
    color.push(h.r*k,h.g*k,h.b*k)
    uv.push(i*.068,j*.12)
    if(i&&j)index.push(a+j-5,a+j-1,a+j,a+j-5,a+j,a+j-4)
   }
  }
  spools.push({v,s,q,d,length,ry,n})
 }
 // Raised on the windward side, low on the other side of the span.
 const sites=[2160,2198,2239,2276,2313,2356,2395,2441,2487,2529]
 piece(o,'ribbonMast',b=>{
  for(let s of sites){
   let p=t.sample(s,0,0,{},1),sign=s<2330?1:-1
   for(let d of both){
    let top=d===sign?3.746:7.52,x=(p.width+1.15)*d
    let a=t.sample(s,x,0,{},1)
    b.pole(a.x,a.z,a.y-.81,top+.99,.107,bark,.075,7,skin.wood)
    for(let y of [1.276,top-.707,top-.314,top])b.pole(a.x,a.z,a.y+y,.125,.145,brass,.146,7)
    jewel(b,a.x,a.y+top+.278,a.z,.193,.268,.18,light,8,5)
    fit(s,d,3.918,top-.238,'#cb4526',0)
    fit(s,d,2.919,top-.542,'#ffaf4a',1)
   }
  }
 })
 const geo=geom(data,index,uv,color)
 const a=geo.getAttribute('position')
 a.setUsage(T.DynamicDrawUsage)
 function tick(time){
  for(let {v,s,q,length,n} of spools){
   let h=skyDraft(s,time),force=abs(h)
   let pitch=Math.atan2(h*2.968,.596),pace=time*(5.7+force*.927)+s*.213+n*.47
   let x=0,y=0,z=0
   for(let i=0;i<=N;i++){
    const u=i/N,phi=pace-u*9.64
    const bend=pitch+(.096+.32*u)*sin(phi)+.26*u*cos(phi*1.486+.23*n)
    const side=.203+.161*u*sin(phi*.66+.34*n)+.149*u*sin(2.12*phi)
    if(i){
     x+=sin(bend)*cos(side)*length/N
     y-=cos(bend)*cos(side)*length/N
     z+=sin(side)*length/N
    }
    const w=(n?.108:.284)*(.899+.156*cos(u*4.34))*(1-.496*u*u)
    const dx=w*cos(bend),dy=w*sin(bend),dz=w*sin(.61*phi)*.578
    for(let j=0;j<4;j++){
     let k=j===0?-1:j===1?-.813:j===2?.813:1
     let X=x+k*dx,Z=z+k*dz
     a.setXYZ(v+4*i+j,q.x+q.right*X-q.sin*Z,q.y+y+dy*k,q.z+q.sin*X+q.right*Z)
    }
   }
  }
  a.needsUpdate=true
 }
 tick(0)
 let item=pack.asset(geo,o.wood)
 if(__DEV__)item.tag='windSilk'
 geo.boundingSphere.radius+=4.39
 at(item,{x:0,y:0,z:0})
 return r=>{
  if(!r||!item.obj?.visible)return
  tick(r.t||0)
 }
}

export function tianSuo(o){
 cables(o)
 return silk(o)
}
