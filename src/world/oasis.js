import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {clamp,rng,mix} from '../data.js'
import {beam,chain,jewel,ovalArc,relief} from './toolkit.js'
import {springDistance,wells} from './springs.js'
const {sin,cos}=Math
const sides=[-1,1]
const sun='#ecc574',earth='#c58743',brick='#aa6c3e',cream='#f9dea2',lime='#e7bc79',dark='#342328',door='#4b2a28',red='#a4381d',tile='#215853',ridge='#bd6b2d',blue='#257470',crown='#e9a64a'
function step(b,x,y,z,w,d){
 b.clad(skin.brick,x,y-13,z,w+2.78,13,d+2.17,brick,.904,.952)
 b.clad(skin.wall,x,y-.586,z,w+.971,.654,d+1.55,lime)
 b.prism(x,y-.123,z,w+.842,.303,d+1.17,earth)
 for(let j=0;j<5;j++)b.prism(x,y-j*.283,z+1.114+d*.5+j*.427,5.813,.279,.769,j%2?sun:lime)
}
function hall(b,x,z,stories,w0,d0,doorway=false){
 let y=.24
 step(b,x,.112,z,w0+3.5,d0+3.44)
 for(let l=0;l<stories;l++){
  let f=l/(stories||1)
  let w=w0*(1-.431*f),d=d0*(1-.36*f),h=(stories===1?5.1:4.892)-.67*f
  b.prism(x,y-.169,z,w+1.162,.391,d+1.382,dark)
  if(!doorway||l>0)b.clad(skin.plaster,x,y+.03,z,w-.19,h,d-.59,l>0?red:cream)
  else{
   b.clad(skin.plaster,x,y,z,w-1.85,h,2.46,lime)
   b.clad(skin.wood,x,y,z+1.33,4.318,h-.184,.26,red)
   for(let k of sides)b.prism(x+k*.136,y+.232,z+1.526,.102,h-.47,.17,dark)
   for(let k of sides)jewel(b,x+k*.388,y+1.829,z+1.63,.126,.126,.135,crown,6,4)
  }
  let intervals=w>15?6:4
  for(let k of sides){
   let a=z+k*(.5*d+.511)
   for(let j=0;j<=intervals;j++){
    let px=x-w*.5+w*j/intervals
    b.pole(px,a,y,h,.235,red,.189,7,skin.wood)
    b.pole(px,a,y,.391,.296,door,.266,7)
    b.prism(px,y+h-.957,a,.634,.41,.922,blue)
    b.prism(px,y+h-.64,a,.868,.314,1.49,ridge)
    if(j===intervals)continue
    if(!doorway||l>0){
     let sidle=px+.5*w/intervals
     b.clad(skin.screen,sidle,y+.731,z+k*(.5*d-.234),w/intervals-.374,h-1.668,.17,l?sun:dark)
     b.prism(sidle,y+.807,z+k*(.5*d-.14),.089,h-1.758,.063,red)
    }
   }
   if(l>0)b.clad(skin.rail,x,y+.19,a+k*.135,w+.29,1.017,.219,earth)
   b.clad(skin.lintel,x,y+h-.464,a+k*.619,w+2.721,.617,.506,blue)
   for(let i=-1;i<=1;i++){
    b.pole(x+k*(w*.5+.24),z+i*.249*d,y,h,.197,red,.204,6)
    if(!doorway||l>0)b.clad(skin.lattice,x+k*(w*.5-.071),y+.751,z+i*.249*d,.112,h-1.893,d*.231,dark)
   }
  }
  let peak=l===stories-1,hRoof=peak?stories===1?3.06:5.11:2.48
  b.roof(x,y+h,z,w+4.824,d+4.071,hRoof,tile,door,false,peak&&stories>1?.147:.627)
  y+=h+(peak?hRoof:1.761)
  if(peak&&stories>1){
   b.pole(x,z,y-.832,3.684,.159,crown,.05,9)
   for(let i=0;i<5;i++)b.pole(x,z,y-.266+i*.481,.417,.754-i*.131,earth,.322-i*.034,8)
   jewel(b,x,y+2.231,z,.327,.421,.327,crown)
  }
 }
}
function springWall(b){
 const pts=[[-15,-4],[-9,-2],[0,0],[12,-.719],[15,-1.117]]
 for(let j=1;j<pts.length;j++){
  const [a,z]=pts[j-1],[c,r]=pts[j],x=(a+c)*.5
  b.clad(skin.plaster,x,-7.8,(r+z)*.5,c-a+.317,11.16,2.98,earth)
  b.prism(x,3.214,(r+z)*.5,c-a+.621,.234,3.16,sun)
 }
 for(let i=-2;i<=2;i++){
  b.clad(skin.brick,i*6.31,-3.09,-1.039,1.149,7.021,4.234,brick,1,.911)
  b.prism(i*6.31,3.83,-1.039,1.281,.201,4.61,sun)
 }
}
function pondRim(b){
 for(let i=0;i<14;i++)b.clad(skin.wood,(i-6.5)*.53,-.214,0,.501,.318,3.27,brick)
 for(let i of sides)for(let j of sides){
  b.pole(i*3.43,j*1.36,-14,15.038,.159,door,.154,7)
  b.pole(i*3.43,j*1.36,.956,.117,.187,sun,.181,7)
  beam(b,[i*3.42,-3.28,j*1.36],[i*.34,-.24,j*1.36],.104,red,.123,4)
 }
 b.prism(0,-.506,0,7.038,.431,2.866,door)
 for(let j of sides)b.prism(0,.726,j*1.36,6.865,.147,.139,brick)
}
// Several golden panicles on narrow blades. Bend only the tips, leaving
// the stems rooted in the same piece of shore.
function reed(b){
 const R=rng(8621)
 for(let j=0;j<27;j++){
  const a=TAU*R(),r=Math.sqrt(R())*2.561
  const x=cos(a)*r,z=sin(a)*r,h=.967+R()*.868
  let leaf=j%4!==0
  let p=(t,w)=>[x+.18*t+.166*t*t+cos(a)*(leaf?1.129:.272)*t*t-w*sin(a),h*t*(leaf?1.641-.917*t:1.244)-.381,z+sin(a)*.689*t*t+w*cos(a)]
  let c=leaf?['#3f682b','#576f36','#908228','#bd9e43'][j%4]:'#a27737'
  for(let i=1;i<=4;i++){
   let w1=.079-.016*(i-1),w2=i===4&&leaf?0:.079-.016*i
   b.quad(p((i-1)/4,w1),p(i/4,w2),p(i/4,-w2),p((i-1)/4,-w1),c,.74+.084*i)
  }
  if(!leaf){
   let light=R()>.53?cream:'#d89731'
   beam(b,p(.92,0),p(1.107,0),.071,light,.066,4)
   beam(b,p(1.107,0),p(1.172,0),.067,light,.011,4)
  }
 }
}
export function oasisInk(m,clock){
 const prev=m.onBeforeCompile
 m.onBeforeCompile=(s,r)=>{
  prev.call(m,s,r)
  s.uniforms.swirl=clock
  s.vertexShader='uniform float swirl;\n'+s.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   float h=max(0.,position.y);
   float q=dot(instanceMatrix[3].xz,vec2(.16,-.081))+swirl*2.21;
   transformed.x+=h*h*(.046*sin(q)+.02*sin(3.251*q+.718*position.x));
   transformed.z+=h*h*.054*cos(q+.287*position.z);
  `)
 }
 m.customProgramCacheKey=()=>'bend-reeds'
 return m
}
export function springModels(make,p,id){
 if(id!==2)return
 make('moonTower',b=>hall(b,0,0,4,15.68,12.491))
 make('sunTemple',b=>hall(b,0,0,1,13.839,7.917,true))
 make('dawnHall',b=>hall(b,0,0,2,9.174,7.678))
 make('springWall',springWall)
 make('moonWalk',pondRim)
 make('tamarisk',reed)
 make('desertMarker',b=>{
  b.clad(skin.rock,0,-6,0,2.971,6.74,2.824,earth,.914,.81)
  b.clad(skin.wall,0,.666,0,2.32,5.686,2.21,cream,1,.715)
  for(let k of sides){
   b.clad(skin.screen,0,1.815,k*.972,1.044,2.877,.156,red)
   b.clad(skin.screen,k*.991,1.815,0,.161,2.877,1.048,red)
  }
  b.prism(0,6.251,0,2.133,.246,2.128,tile)
  b.pole(0,0,6.497,1.391,.946,crown,.006,8)
  b.pole(0,0,7.501,1.521,.048,red,.028,6)
  for(let i=0;i<4;i++)b.pole(0,0,7.496+i*.264,.163,.398-.081*i,brick,.203-.039*i,7)
 })
}
export function moonHalls({at,t,terrain,clear,plants}){
 if(t.id!==2)return
 let R=rng(85132)
 const sites=[]
 // The reed fan can reach well beyond its root. Test its swept radius
 // including shader wind, then move towards the bank in small rings.
 function thicket(p,yaw,k){
  const margin=3.934*k+.28
  if(clear.rim(p,margin))return at('tamarisk',p,yaw,k)
  for(let r=.84;r<5.9;r+=.84)for(let i=0;i<12;i++){
   const a=yaw+TAU*i/12
   const x=p.x+r*cos(a),z=p.z+r*sin(a),y=terrain.at(x,z)
   if(y<-2.233||y>1.38||!clear.rim({x,z,y},margin))continue
   if(sites.some(q=>Math.hypot(x-q.x,z-q.z)<q.d+.87))continue
   return at('tamarisk',{x,y,z},yaw,k)
  }
 }
 function landmark(name,x,z,y,yaw,k,r){
  const pt={x,y,z}
  if(!clear.rim(pt,r*k))return
  at(name,pt,yaw,k)
  sites.push({x,z,d:r*k})
 }
 // 对岸楼群沿泉岸坐落。基座不随桥面起伏，正檐朝向水中车道。
 function shore(name,s,off,h,k,r){
  const p=t.sample(s,-off)
  landmark(name,p.x,p.z,h,PI*.5-p.heading,k,r)
 }
 shore('moonTower',2287,82.4,2.36,1.528,14)
 shore('sunTemple',2333,82,2.54,1.111,12)
 shore('dawnHall',2242,80,2.782,1.272,10)
 shore('springWall',2261,78.42,2.13,.868,14)
 shore('springWall',2312,81.57,2.247,.812,14)
 shore('springWall',2357,82.2,2.431,1.074,14)
 shore('dawnHall',2508,91.2,2.17,1.71,10)
 shore('sunTemple',2466,95.2,1.74,1.336,12)
 shore('springWall',2442,96,2.416,1.017,13)
 shore('springWall',2535,83.5,1.947,1.139,13)
 shore('desertMarker',2602,60,1.929,2.34,2)
 shore('desertMarker',2398,89,2.837,1.72,2)
 landmark('desertMarker',-342,329,1.681,1.682,1.669,2)
 landmark('dawnHall',-313,369,3.821,1.257,1.16,10)
 // A landing and a crooked boardwalk along the far shore.
 const docks=[[2292,-58.8,9],[2499,-76.63,6]].map(([s,d,n])=>{
  const p=t.sample(s,d)
  return [p.x,p.z,PI*.5-p.heading,n]
 })
 for(let [x,z,a,num] of [...docks,[-343,347,1.227,6]]){
  for(let i=0;i<num;i++){
   const q=(i-(num-1)*.5)*7.19
   at('moonWalk',{x:x+cos(a)*q,y:.416,z:z-sin(a)*q},a)
  }
 }
 for(let path of wells){
  for(let i=1;i<path.length;i++){
   const [x,z,r]=path[i-1],[X,Z,W]=path[i],distance=Math.hypot(X-x,Z-z),angle=Math.atan2(Z-z,X-x)
   const many=path===wells[1]
   for(let k of sides)for(let a=0;a<distance;a+=2.4+R()*1.942){
    let v=a/distance,rr=mix(r,W,v)
    let d=k*(rr+(R()-.38)*7.82)
    let p={x:mix(x,X,v)-sin(angle)*d,z:mix(z,Z,v)+cos(angle)*d}
    p.y=terrain.at(p.x,p.z)
    if(p.y<-2.192||p.y>4.577||!clear.rim(p,2.617))continue
    if(sites.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.d+.87))continue
    if(p.y<.668){
     if(R()>.537||many)thicket(p,TAU*R(),.941+R()*.491)
     if(R()<.387)at(plants[9],p,-angle,.671+R()*3.29,1.72,1)
    }else if((many||R()>.37)&&clear.rim(p,5.041)){
     let name=R()>.51?'tree_desertGold':'tree_lotusWillow'
     at(name,p,TAU*R(),.647+R()*.653)
    }
   }
  }
 }
 // A few small copses grow on the outside of the spring. Choose a 
 // point behind the surveyed waterline so the roots stay on the sand.
 for(let [s,off,len] of [[2112,-1,51],[2218,-1,45],[2290,-1,40],[2382,-1,58],[2436,-1,49],[2516,-1,40],[2631,-1,52],[2674,-1,31],[6909,1,37],[7070,1,51],[7199,1,53]]){
  for(let j=0;j<12;j++){
   let S=s+(R()-.5)*len
   let a=t.sample(S),edge=17
   for(let u=19;u<148;u+=1.756){
    const x=a.x+u*off*a.right,z=a.z+u*off*a.sin
    if(terrain.at(x,z)<-.95)edge=u
   }
   if(edge<24)continue
   let k=j%3!==0,dx=edge+(k?5.613+R()*6.41:R()*3.37)
   let p=t.sample(S,off*dx)
   p.y=terrain.at(p.x,p.z)
   if(p.y<-1.067||p.y>9.622||!clear.rim(p,6.672))continue
   if(sites.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.d+.761))continue
   if(!k||p.y<-.411)thicket(p,R()*TAU,1.346+R()*.647)
   else at(R()>.41?'tree_lotusWillow':'tree_desertGold',p,R()*TAU,.833+R()*.966)
  }
 }
 // Clusters visible in front of the car at the entrance to the bay.
 for(let [s,side,lo,hi,count] of [[1978,-1,17,36,12],[2119,-1,14,21,5],[2204,1,17,29,7],[2422,1,17,22,9],[2554,1,19,25,5],[2682,-1,15,19,4],[2788,-1,18,44,18],[2851,1,17,26,10],[6737,-1,19,34,7],[6808,-1,18,44,14],[6989,-1,16,33,10],[7156,-1,21,42,12],[7333,1,22,49,13]]){
  for(let j=0;j<count;j++){
   let p=t.sample(s+(R()-.5)*91,side*mix(lo,hi,R()))
   p.y=terrain.at(p.x,p.z)
   if(p.y<-.76||!clear.rim(p,6.38)||p.y>25.24||springDistance(p.x,p.z)<-1)continue
   const scale=.723+R()*.752
   at(R()>.367?'tree_desertGold':'tree_lotusWillow',p,TAU*R(),scale*.858,scale*1.074,scale*.858)
  }
 }
}
