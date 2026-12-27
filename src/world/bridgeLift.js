import * as T from 'three'
import {PI,TAU} from '../util.js'
import {smooth,mod,rng} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {buckets} from './mill.js'
import {fallingGlass} from './lianShui.js'
import {beam,carved,ovalArc,jewel} from './toolkit.js'
import {articulate,buildPart} from './movingPart.js'
const {sin,cos,abs}=Math
const pair=[-1,1],frame='#73422a',bronze='#d6953c',tawny='#ac6a3b',light='#ecc571',strand='#bea16b',ebony='#38281e',red='#ac4927',green='#3b7867',lacquer='#235451',straw='#e7d4a8',blue='#3f5c5b',fern='#97934d',leaf='#526b3c',iron='#364143',limestone='#8c9488',rock='#647269',sand='#b1a98d',ivory='#f2dda7'
function wheel(b){
 buckets(b)
 const at=(r,a,z)=>[r*cos(a),r*sin(a),z]
 for(let side of pair){
  let z=side*.869
  ovalArc(b,0,0,z*.54,2.369,2.369,green,.067,0,TAU,40)
  ovalArc(b,0,0,z,5.814,5.814,tawny,.069,0,TAU,60)
  for(let i=0;i<20;i++){
   let a=i*TAU/20
   for(let [r,f] of [[1.779,.54],[5.023,1],[5.866,1]]){
    beam(b,at(r-.124,a,z*f),at(r+.139,a,z*f),.178,r>5.15?light:strand,.158,5)
   }
   if(i%2===0){
    // Thin bent bamboo braces follow the flow around the nave.
    carved(b,[at(.461,a-.15,z*.727),at(1.151,a,z*.481),at(1.921,a+.273,z*.492),at(2.479,a+.615,z*.617)],i%4?bronze:light,.079,4,3)
    let p=at(1.328,a+.355,z*.652)
    jewel(b,...p,.109,.109,.071,bronze,5,3)
   }
  }
  for(let [j,r,c] of [[1.957,.447,red],[2.022,.376,bronze],[2.087,.213,light]]){
   beam(b,[0,0,j*side],[0,0,(j+.081)*side],r,c,r*.795,9)
  }
 }
}
function stool(b){
 // Paired timber feet straddle the current and leave space for the blades.
 for(let k of pair){
  const z=k*1.614
  for(let m of pair){
   let x=m*3.618
   b.pole(x,z,-10,5.773,.413,rock,.336,8,skin.rock)
   b.pole(x,z,-5.097,.236,.432,limestone,.481,8)
   b.pole(x,z,-4.982,1.011,.349,frame,.34,8,skin.wood)
   beam(b,[x,-4.175,z],[m*.084,.106,z],.219,frame,.184,6,skin.wood)
   beam(b,[x,-4.043,z],[m*.215,-1.269,z],.094,tawny,.117,6)
   for(let [y,r,c] of [[-4.395,.379,ebony],[-4.259,.398,bronze],[-4.122,.377,red]])b.pole(x,z,y,.093,r,c,r,7)
   b.clad(skin.wood,x,-4.816,0,.384,.251,3.794,ebony)
   b.clad(skin.lintel,.639*m,-.102,z,.374,.481,.418,red,.917,.812)
  }
  b.clad(skin.wood,0,-4.336,z,8.31,.277,.431,tawny)
  b.clad(skin.wood,0,-2.924,z,5.974,.184,.329,ebony)
  b.clad(skin.wood,0,-.513,z,2.615,.342,.552,frame)
  b.prism(0,-.537,z,2.476,.095,.579,light)
  b.clad(skin.lintel,0,.375,z,2.138,.216,.459,lacquer)
  b.roof(0,.593,z,2.84,1.017,.525,iron,bronze,false,.756)
 }
}
function pillars(b){
 for(let side of pair){
  let x=13.81*side
  b.clad(skin.rock,x,-18,0,4.317,14.871,6.511,rock,.972,.793)
  b.clad(skin.rock,x,-3.286,0,3.727,2.958,5.863,limestone,.961,.988)
  b.prism(x,-.659,0,4.139,.531,6.115,sand,1,1.038)
  b.clad(skin.wood,x,-.171,0,4.091,.218,6.026,ebony)
  for(let k of pair){
   let z=k*1.947
   for(let j of pair){
    let a=x+j*1.25,h=13.65+.043*a
    b.pole(a,z,0,.514,.518,blue,.613,10,skin.rock)
    b.pole(a,z,.512,.291,.628,sand,.389,10)
    b.pole(a,z,.798,h-.674,.39,frame,.316,12,skin.wood)
    for(let [y,r,t,c] of [[.876,.411,.374,lacquer],[1.215,.444,.131,light],[1.354,.413,.167,red],[8.184,.365,.254,red],[8.46,.398,.079,light],[h-1.13,.379,.132,red],[h-.969,.368,.734,lacquer],[h-.712,.387,.082,light]]){
     b.pole(a,z,y,t,r,c,r,10)
    }
    carved(b,[[a,5.93,z,.216],[a,7.783,z-.471*k],[a,8.686,z-1.873*k,.139]],tawny,.237,5,3)
    b.clad(skin.lintel,a,h-.542,z,1.182,.335,1.791,red)
    b.clad(skin.lintel,a,h-.258,z,2.061,.338,1.243,tawny)
    b.clad(skin.wood,a,h+.08,0,.47,.292,5.788,frame)
    let p=a+j*.813,u=z+k*.873
    b.pole(p,u,10.566,h-10.197,.045,frame,.053,6)
    b.lantern(p,10.063,u,'#e29d3f',1.669)
    b.pole(p,u,8.268,1.15,.168,red,.083,8)
    b.pole(p,u,8.983,.17,.129,bronze,.134,9)
   }
   for(let [h,w,y,c] of [[.395,4.662,8.297,frame],[.828,3.436,8.726,green],[.291,4.176,9.564,red],[.163,4.421,9.816,bronze],[.479,3.969,12.47+x*.043,frame]]){
    b.clad(skin.lintel,x,y,z,w,h,.521,c)
   }
   b.clad(skin.wood,x+k*1.25,8.518,0,.499,.428,4.913,frame)
   b.clad(skin.lattice,x+k*1.25,8.928,0,.142,.682,3.846,tawny)
  }
  b.roof(x,13.673+x*.043,0,7.752,7.46,2.512,iron,tawny,true,.417)
  b.pole(x,0,16.119+x*.043,1.453,.139,lacquer,.039,8)
  jewel(b,x,16.667+x*.043,0,.311,.411,.311,bronze)
 }
 // Linked segmental arches carry the bamboo duct. Stones are left clear
 // at the keystone to keep a high, open central silhouette in cockpit view.
 for(let k of pair){
  let z=k*1.094
  const strip=(x,y)=>[x,y+x*.043,z]
  for(let j of pair){
   let pts=[[14.986,4.614,.345],[12.391,6.968,.32],[9.258,8.916,.253],[4.124,10.407,.271],[0,10.717,.298]]
   for(let [off,r,c] of [[0,1,frame],[.374,.436,bronze],[-.337,.37,green]]){
    carved(b,pts.map(([x,y,w])=>[j*x,y+x*j*.043+off,z,w*r]),c,.281,6,5)
   }
   for(let i=0;i<4;i++){
    let [x,y]=pts[i],v=pts[i+1][0]
    beam(b,strip(x*j,y),strip(v*j,11.536),.127,tawny,.144,5,skin.wood)
    beam(b,strip(x*j,y),strip(x*j,11.56),.158,ebony,.169,5,skin.wood)
   }
   for(let i=1;i<6;i++){
    let x=j*i*2.596
    b.clad(skin.wood,x,11.378+x*.043,0,.219,.304,3.198,frame)
   }
  }
  beam(b,strip(-21,11.761),strip(24,11.761),.312,ebony,.312,4,skin.wood)
  beam(b,strip(-21,12.468),strip(24,12.468),.364,tawny,.364,4,skin.wood)
  beam(b,strip(-21,12.868),strip(24,12.868),.164,lacquer,.164,5)
  beam(b,strip(-21,13.045),strip(24,13.045),.061,light,.061,5)
  for(let j=-12;j<=13;j++){
   let x=1.707*j
   b.clad(skin.lattice,x,11.677+x*.043,z,1.563,.787,.135,green)
   b.prism(x+.792,11.432+x*.043,z, .123,1.59,.83,bronze)
  }
 }
 for(let j=-5;j<=5;j++){
  let z=.194*j
  beam(b,[-20.9,11.182,z],[24,13.114,z],.131,strand,.131,6)
 }
 b.quad([-20.88,11.782,-.94],[24,13.719,-.94],[24,13.719,.94],[-20.88,11.782,.94],'#8fb7aa')
 for(let z of [-1.46,1.46]){
  jewel(b,0,11.63,z,1.168,1.168,.186,bronze,16,7)
  jewel(b,0,11.631,z*1.077,1.036,1.036,.171,lacquer,16,7)
  for(let i=0;i<9;i++){
   let a=TAU*i/9
   beam(b,[0,11.631,z*1.196],[.873*cos(a),11.631+.873*sin(a),z*1.191],.156,light,.048,6)
  }
  jewel(b,0,11.631,z*1.207,.271,.271,.104,bronze)
 }
}

function pool(b){
 // Unit-radius bowl; the mirrored belly and the two limestone beads are
 // merged into a single indexed skin per instance.
 const profile=[[-2.721,.283,rock],[-.811,.281,rock],[-.767,.413,blue],[-.71,.467,sand],[-.683,.516,rock],[-.611,.513,blue],[-.58,.639,green],[-.512,.65,green],[-.339,.794,rock],[-.208,.923,limestone],[-.153,.987,blue],[-.089,1,green],[-.062,1,sand],[-.017,1.01,ivory],[.004,1,green],[.001,.001,lacquer]]
 const p=(i,q)=>{let [y,r]=profile[i],a=q*TAU/37;return [r*cos(a),y,r*sin(a)]}
 for(let j=1;j<profile.length;j++)for(let i=0;i<37;i++){
  let wash=.938+.139*sin(i*TAU/37+.23)+.05*sin(34.522*i)
  b.quad(p(j-1,i),p(j,i),p(j,i+1),p(j-1,i+1),profile[j][2],wash,j===profile.length-1?0:skin.rock)
 }
}
function beak(b){
 // Pitching water carrier carved in the shape of a long-necked wader.
 let curve=(pts,c)=>carved(b,pts,c,.269,9,6)
 jewel(b,.27,.021,0,2.039,.749,.778,green,13)
 jewel(b,.363,.222,0,1.814,.684,.787,blue,13)
 curve([[-1.184,.111,0,.522],[-1.787,.249,0,.344],[-2.263,.798,0,.265],[-2.743,.788,0,.244],[-3.524,.444,0,.319]],straw)
 curve([[-1.471,-.094,0,.13],[-1.898,.112,0,.134],[-2.438,.574,0,.096],[-3.388,.301,0,.107]],green)
 jewel(b,-3.669,.436,0,.591,.416,.374,ivory,11)
 jewel(b,-3.578,.744,0,.401,.163,.264,red,9)
 for(let k of pair){
  jewel(b,-3.93,.511,k*.302,.112,.112,.055,bronze,7)
  jewel(b,-3.943,.515,k*.337,.073,.073,.051,ebony,7)
  for(let i=0;i<13;i++){
   let u=i/12
   const dye=i===12||i===0?bronze:i%3===2?green:lacquer
   let tip=2.919+.623*sin(u*PI)-1.983*u
   const points=[[.57-u,.282-.454*u,.551*k,.149],[.872+.38*(1-u),.59-.347*u,(.71+.219*u)*k,.126],[tip-.613,.731+.82*u,(1.211+1.958*u)*k,.103],[tip,1.574+1.482*u,(1.461+2.314*u)*k,.029]]
   carved(b,points,dye,.132,5,3)
   if(i%2===0)carved(b,points.map(([x,y,z,r])=>[x,y+.61*r,z*1.011,r*.461]),i>6?straw:light,.071,4,2)
   if(i){
    let stem=u=>[2.919+.623*sin(u*PI)-1.983*u,1.574+1.482*u,k*(1.461+2.314*u)]
    b.quad([.64-u,.31,.413*k],stem(u),stem(u-1/12),[.933-u,.317,k*.547],dye,.84)
   }
  }
  curve([[1.233,.313,k*.179,.387],[2.532,.676,k*.314,.29],[3.734,1.133,k*.45,.183],[4.599,1.911,k*.887,.016]],green)
  curve([[1.168,.598,k*.168,.138],[2.369,1.256,k*.184,.105],[4.117,2.231,k*.398,.019]],bronze)
  beam(b,[-3.968,.448,k*.146],[-5.117,.246,k*.103],.151,ebony,.037,6)
 }
 beam(b,[-3.733,.413,0],[-5.15,.276,0],.247,bronze,.119,9)
}
function perch(b){
 for(let k of pair){
  let z=1.157*k
  b.pole(0,z,-18,12,.57,rock,.47,9,skin.rock)
  b.pole(0,z,-6,5.91,.347,frame,.284,9,skin.wood)
  for(let [y,c] of [[-5.823,lacquer],[-5.512,strand],[-2.338,strand],[-1.6,red],[-1.173,lacquer],[-.762,bronze]])b.pole(0,z,y,.22,.412,c,.421,9)
  b.prism(0,-.329,z,1.113,.713,.571,green,1,1.072)
  for(let j of pair){
   carved(b,[[j*.37,-4.67,z,.173],[j*.82,-3.516,z,.135],[j*1.273,-1.938,z,.091],[j*.85,-2.462,z,.059],[j*.21,-3.453,z,.117]],j===1?green:bronze,.102,5,5)
   beam(b,[j*1.264,-1.916,z],[j*1.264,-2.943,z],.031,ebony,.028,5)
   jewel(b,j*1.264,-3.141,z,.206,.239,.206,bronze,7,6)
   b.pole(j*1.264,z,-3.981,.647,.113,red,.072,7)
  }
  let branch=[[0,-4.431,z,.178],[0,-3.793,.331*z,.119],[0,-3.146,-.37*z,.12],[0,-2.997,-z,.105]]
  carved(b,branch,frame,.136,5,4)
  b.pole(0,z,-5.831,.768,.477,green,.368,9)
  beam(b,[0,0,k*1.397],[0,0,k*1.658],.347,bronze,.226,9)
  beam(b,[0,0,k*1.648],[0,0,k*1.675],.199,light,.009,9)
  for(let x of pair)beam(b,[x*1.911,-6.124,z],[0,-3.615,z],.135,tawny,.111,6,skin.wood)
 }
 b.clad(skin.wood,0,-6.391,0,4.398,.478,3.873,frame)
 b.clad(skin.lintel,0,-.68,0,.653,.527,3.126,ebony)
 b.clad(skin.lintel,0,-1.647,0,.517,.386,4.221,green)
 b.clad(skin.wood,0,-2.135,0,.389,.314,3.782,bronze)
 b.clad(skin.lattice,0,-1.253,0,.211,.591,2.161,strand)
 b.clad(skin.wood,0,-4.838,0,.37,.261,3.28,red)
 beam(b,[0,0,-1.537],[0,0,1.537],.218,tawny,.218,9)
}
function feeder(b){
 for(let k of pair){
  let x=k*1.783
  b.pole(x,.628,-10.417,10.117,.221,frame,.166,7,skin.wood)
  b.prism(x,-.693,.627,.772,.511,.863,lacquer)
  b.clad(skin.wood,0,-.469,.621+k*.527,4.932,.728,.216,frame)
  b.prism(0,.263,.621+k*.527,5.032,.091,.247,light)
  b.prism(0,-.541,.621+k*.527,4.931,.081,.232,tawny)
  let z=.627+k*.413
  beam(b,[2.246,-.143,z],[4.661,-.341,z],.162,strand,.177,7)
 }
 b.clad(skin.wood,0,-.428,.621,4.67,.216,.896,tawny)
 b.prism(0,.017,.621,4.77,.037,.896,green)
 for(let j=-2;j<=2;j++)beam(b,[2.246,-.214,.627+.136*j],[4.638,-.417,.627+.167*j],.094,fern,.096,5)
}

// Separate rows of short, broken streams. The newest bead leaves the
// rotating scoop, the oldest follows a parabola back to the catch trough.
function rake(o,mills,birds){
 const N=706,positions=new T.BufferAttribute(new Float32Array(12*N),3).setUsage(T.DynamicDrawUsage)
 const g=new T.BufferGeometry(),ix=[],c=[],R=rng(933451)
 const seeds=Array.from({length:179},()=>[R(),R(),R()])
 for(let j=0;j<N;j++){
  let f=4*j
  ix.push(f,f+1,f+2,f+2,f+3,f)
  for(let i=0;i<4;i++)c.push(.69,.846,.819)
 }
 g.setIndex(ix);g.setAttribute('position',positions)
 g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.778,side:T.DoubleSide,depthWrite:false,forceSinglePass:true})
 const mesh=new T.Mesh(g,m)
 o.scene.add(mesh);mesh.frustumCulled=false;mesh.visible=false
 let n=0
 const streak=(p,q,x,z)=>{
  if(n>=N)return
  let i=n++*4
  positions.setXYZ(i,p.x+x,p.y,p.z+z)
  positions.setXYZ(i+1,p.x-x,p.y,p.z-z)
  positions.setXYZ(i+2,q.x-x*.691,q.y,q.z-z*.691)
  positions.setXYZ(i+3,q.x+x*.691,q.y,q.z+z*.691)
 }
 return (r,on,hi)=>{
  let t=r.t
  n=0;mesh.visible=on
  if(!on)return
  for(let {s,map,pace,seed,yaw,size,tray,sky} of mills){
   if(abs(mod(r.me.s,o.t.L)-s)>199)continue
   for(let j=0;j<(hi?152:78);j++){
    let [a,b,c]=seeds[j],age=a*(sky?1.26:.984)
    let angle=2.244+mod((t-age)*pace+seed+.114-2.244+.156,TAU/20)-.156
    let h=5.916*sin(angle)-4.904*age*age/size
    let x=5.916*cos(angle)-5.916*sin(angle)*pace*age
    let z=1.176+(sky?2.421:1.708)*age/size
    if(h<tray||c<.32&&angle<2.16)continue
    let point=p=>map(x-p*5.916*sin(angle)*pace+b*.137,h-p*(9.809*age/size-5.916*cos(angle)*pace),z+p*.97+.073*c)
    let w=(hi?.047:.093)*size*(1.-abs(angle-2.244)*3.24)
    streak(point(0),point(.041*b+.014),cos(yaw)*w,-sin(yaw)*w)
   }
   for(let j=0;j<(hi?99:39);j++){
    let [a,b,c]=seeds[j]
    let v=mod(t*(.84+.277*a)+b,1),h=-5.611+v*(1-v)*(.881+4.291*c)
    let p=v=>map(2.438+(2.673+a)*v,h-v*.242,(b-.5)*2.634)
    streak(p(v),p(v+.061),0.018,-.032)
   }
  }
  for(let {pivot,yaw,size,s,key,dipAt,level} of birds){
   if(abs(mod(r.me.s,o.t.L)-s)>161)continue
   const up=r.weirs?.[key].up??-88
   for(let j=0;j<(hi?111:69);j++){
    let [a,b,c]=seeds[j]
    const age=mod(a*2.16+t,2.16)
    const angle=dipAt(t-age,up)
    const tip=pivot(-5.128*cos(angle)-.257*sin(angle),.257*cos(angle)-5.128*sin(angle),0)
    const g=4.904
    const rate=(1+.326*sin(t-age)+.941*smooth(angle,.05,.199))*size
    let w=(hi?.081:.112)*(.636+.71*b)*size,h=(b-.5)*(.103+.41*age)
    let speed=1.12+c*.63+.237*rate
    let at=v=>({x:tip.x-cos(yaw)*v*speed+sin(yaw)*h,y:tip.y-v*(g*v+angle*speed),z:tip.z+sin(yaw)*v*speed+cos(yaw)*h})
    const p=at(age)
    if(p.y>=level)streak(p,at(age+.046),sin(yaw)*w+.024,cos(yaw)*w+.014)
   }
  }
  g.setDrawRange(0,6*n)
  positions.needsUpdate=true
 }
}
export function scaleGate(o){
 const {at,t,mark}=o,parts={},glass=fallingGlass(o)
 for(let [name,cast] of Object.entries({wheel,stool,pillars,beak,perch,pool,feeder})){
  parts[name]=buildPart(o,'weir_'+name,cast,o.wood,name==='pillars'||name==='wheel'?471:331)
 }
 const mills=[],birds=[]
 function vessel(key,pt,r,h,yaw=0,stream=1){
  pt.y=h
  at(parts.pool,pt,yaw,r,r,r)
  mark(pt,r+.702,'spill')
  glass.basin(key,pt,r,h+1.96,pt.x*.451,stream)
 }
 function curve(s,x,yaw0,size,sky=false){
  let foot=t.sample(s),yaw=-foot.heading+yaw0,p=local(foot,x,0,sky?-5.976:0)
  p.y=size*5.611-2.011
  const q={...p,right:cos(yaw),sin:-sin(yaw)}
  const map=(x,y,z)=>local(q,x*size,y*size,z*size)
  at(parts.stool,p,yaw,size)
  mark(p,6.587*size,'mill')
  const change=articulate(o,parts.wheel,p,yaw,size)
  let seed=mod(x*.529,TAU),pace=sky?.247:.372,tray=3.217
  if(!sky){
   at(parts.feeder,map(-3.248,3.318,1.431),yaw,size)
   let jet=map(1.336,3.013,2.04)
   glass.jet(0,jet,cos(yaw),sin(yaw),.087,jet.y-3.031,1.243,1.766)
   vessel(0,map(2.063,0,2.099),4.12,3.062)
   vessel(0,map(3.321,0,-.468),4.92,.321)
  }else tray=(foot.y+12.593+20.211*.043-p.y)/size
  mills.push({s,size,yaw,change,map,p,seed,pace,tray,sky})
 }
 function pour(s,x,rel,size,key,low=0){
  const p=t.sample(s,x),yaw=-p.heading+rel
  p.y=10.22*size+low
  let q={...p,right:cos(yaw),sin:-sin(yaw)}
  const pivot=(x,y,z)=>local(q,x*size,y*size,z*size)
  mark(p,size*6.667,'waterBird')
  at(parts.perch,p,yaw,size)
  let change=articulate(o,parts.beak,p,yaw,size)
  const dipAt=(now,opened)=>{
   let t=now-opened
   let dip=smooth(t,-.001,.346)*(1-smooth(t,.71,1.597))
   return .056*sin(now*1.883+s*.181)-.043+.318*dip
  }
  birds.push({s,pivot,p,yaw,size,key,change,dipAt,level:2.843+low*.618})
  vessel(key,pivot(0,0,0),4.661*size,p.y-6.023*size)
  vessel(key,pivot(-6.618,0,0),4.065*size,2.843+low*.618)
  vessel(key,pivot(-3.218,0,4.131),5.592*size,.292)
  vessel(key,pivot(-3.814,0,-3.669),4.868*size,1.19)
 }
 curve(419.57,-22.286,.743,1.549)
 pour(443.33,26.457,-.213,1.453,0)
 // The scoops on the tallest lifting wheel deposit water above an open
 // bamboo culvert. Its slight grade leads the flow to the opposite bank.
 let p=t.sample(565.43),yaw=-p.heading
 at(parts.pillars,p,yaw)
 curve(565.43,30.885,0,2.314,true)
 for(let k of pair)for(let j of pair){
  o.lights.push(local(p,13.81*k+2.062*j,10.063,2.82))
 }
 let start=local(p,-20.871,11.796,0)
 glass.jet(1,start,-cos(yaw),-sin(yaw),.073,start.y-6.12,1.861,3.539,17)
 for(let [x,z,h,r] of [[-24.431,0,6.143,5.67],[-17.39,-5.61,3.864,4.15],[-17.41,5.541,3.677,4.023],[-22.42,-8.017,1.114,5.217],[-22.52,7.124,1.021,5.227],[-31.073,6.631,3.036,5.159],[-31.284,-3.987,.051,6.771],[-38.312,4.527,.763,5.117]]){
  vessel(1,local(p,x,0,z),r,h,yaw)
 }
 pour(725.33,-28.62,3.287,1.69,2,1.842)
 pour(752.17,-19.43,.81,1.13,2,.96)
 const f=t.sample(708)
 for(let [x,z,h,r] of [[-15.513,11.347,1.811,4.617],[-21.831,12.487,3.579,5.821],[-16.664,4.682,4.462,4.627],[-18.561,-1.921,2.289,5.317],[-25.426,6.729,.535,6.411],[-30.417,12.356,-.289,5.513]])vessel(2,local(f,x,0,z),r,h)
 glass.build()
 const spritz=rake(o,mills,birds)
 return (r,cam,prefs)=>{
  let d=mod(r.me.s,t.L)
  let on=(d<1122||d>t.L-175)
  glass.update(r,on)
  spritz(r,on,prefs.quality!==0)
  if(!on)return
  for(let m of mills)m.change(m.p,m.yaw,m.size,m.seed+r.t*m.pace)
  for(let b of birds){
   b.change(b.p,b.yaw,b.size,b.dipAt(r.t,r.weirs?.[b.key].up??-87))
  }
 }
}
