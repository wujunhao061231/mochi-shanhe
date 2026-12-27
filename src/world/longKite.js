import * as T from 'three'
import {PI,TAU} from '../util.js'
import {rng,mix,clamp,mod,smooth} from '../data.js'
import {paperKite,threadLayer} from './windPaper.js'
import {articulate} from './movingPart.js'
import {local} from '../portals.js'

const {abs,max,min,sin,cos,atan2,pow,hypot}=Math
const fire='#cf2712',lip='#fa6229',moss='#43925d',red='#8c1423',ink='#152b32',black='#211521',pearl='#fff2bb',ivory='#ffe6c6',gilt='#ffb63d',yellow='#ffdd60',mint='#50d9bd',sea='#0b817f',reed='#99532c',night='#1b474f'
function disk(q,x,y,z,rx,ry,c,shade=c,sgn=1){
 q.add(3,26,(u,v)=>[x+rx*u*cos(v*TAU),y+ry*u*sin(v*TAU),z+sgn*.034*(1-u)],c,{shade})
}
// Painted, tied bamboo ribs sit under the eyebrows and form the two
// interlocking sets of crests on a three-dimensional paper head.
export function lanternDragon(q){
 const oval=(x,y,z,w,h,d,c,shade=c,n=21,m=10)=>q.oval([x,y,z],[w,h,d],c,{n,m,shade})
 oval(0,.473,-.211,2.03,1.616,1.444,fire,red)
 oval(0,-.434,.21,1.726,1.196,1.617,lip,red)
 oval(0,-.718,1.433,1.474,.762,.928,red,black)
 oval(0,-1.111,1.728,1.451,.841,.434,fire,red)
 oval(0,-1.024,2.071,1.308,.71,.187,black,red)
 oval(0,-1.424,2.256,.803,.328,.143,lip,fire)
 oval(0,-.086,1.422,1.366,.687,1.251,gilt,lip)
 oval(0,-.101,2.464,1.298,.516,.463,fire,red)
 oval(0,-1.736,1.956,1.182,.314,.391,gilt,lip)
 oval(0,1.842,.114,.446,.488,.482,mint,sea)
 q.add(9,24,(u,v)=>[.531*sin(PI*u)*cos(TAU*v),1.821+.893*u,.187+.467*sin(PI*u)*sin(TAU*v)],gilt,{shade:yellow})
 q.pair(()=>{
  const horn=[[.923,1.217,-.258,.239],[1.317,2.045,-.472,.264],[1.568,2.519,-.963,.217],[1.533,3.041,-1.207,.163],[1.962,3.478,-1.372,.055],[2.226,3.849,-1.678,.011]]
  q.line(horn,yellow,.172,{n:23,m:8,shade:gilt})
  q.line([[1.414,2.317,-.867,.211],[1.817,2.612,-.889,.143],[2.394,2.836,-.764,.078],[2.543,3.239,-.833,.007]],gilt,.142,{n:14,m:7,shade:yellow})
  q.line([[1.404,2.489,-.961,.187],[1.106,2.754,-.956,.113],[.963,3.107,-.951,.031]],gilt,.137,{shade:yellow})
  // Broad ears with two hand-painted inner strokes.
  q.leaf([[1.286,.622,-.073],[2.383,1.941,-.446],[3.596,2.27,-.987]],[[1.216,.471,-.051],[2.794,.599,-.433],[3.596,2.27,-.987]],sea,{shade:mint,n:15,m:6,bow:.223})
  q.ribbon([[1.114,.754,.018,.062],[2.179,1.093,-.037,.413],[2.994,1.711,-.577,.218],[3.629,2.293,-.967,.013]],gilt,{n:15,m:3,axis:'y',shade:yellow})
  q.line([[1.614,.874,.034],[2.28,1.156,-.007],[3.367,1.827,-.293]],red,.071)
  for(let i=0;i<7;i++){
   let a=.726-i*.369
   let s=cos(a),t=sin(a),x=1.216*s,y=t
   let ribbon=(u,v,r=0)=>[
    x+1.267*s*u+(.447+.82*s)*pow(u,1.473)+.448*(v-.5)*cos(PI*.5*u),
    y+1.618*t*u+.387*sin(TAU*u-.311*i)+(.26+.656*sin(u*PI))*(v-.5)+.27*u,
    -.263-.248*i-u*1.683+.125*sin(v*PI)+r]
   q.add(14,5,(u,v)=>ribbon(u,v),i%2?sea:lip,{shade:i%2?mint:yellow,toe:fire})
   q.add(14,2,(u,v)=>ribbon(u,.393+.194*v,.084),gilt,{shade:pearl})
  }
  oval(1.318,.879,.981,.807,.908,.44,night,black)
  oval(1.27,.792,1.213,.693,.783,.407,sea,mint)
  oval(1.212,.811,1.411,.641,.607,.406,pearl,ivory)
  oval(1.116,.737,1.628,.482,.47,.239,ink,black)
  disk(q,1.03,.751,1.899,.319,.337,black)
  disk(q,.887,.91,1.933,.141,.158,ivory)
  disk(q,1.146,.661,1.927,.06,.062,pearl)
  for(let i=0;i<3;i++){
   let c=[ink,yellow,fire][i],h=i*.106
   q.line([[.195,1.143+h,1.424,.161],[.832,1.438+h,1.781,.152],[1.313,1.498+h,1.752,.177],[2.146,1.863+h,1.013,.168],[2.517,2.494+h,.587,.031]],c,.132,{n:17,m:6})
  }
  oval(.671,.044,2.823,.344,.263,.161,red,ink,14,8)
  oval(.683,.052,2.95,.217,.143,.081,black,ink,13,7)
  q.line([[.188,1.631,1.286,.079],[.396,.971,1.611,.096],[.6,.453,2.212,.137],[1.121,.294,2.531,.038]],yellow,.093,{n:19,m:5})
  q.line([[.093,-.466,2.714,.079],[.966,-.447,2.547,.14],[1.458,-.498,2.276,.111],[1.491,-.933,2.09,.146],[1.279,-1.452,2.166,.131],[.615,-1.706,2.161,.111]],gilt,.118,{n:21,m:5})
  for(let j=0;j<3;j++){
   let x=.211+.367*j
   q.line([[x,-.389,2.414,.148],[x,-.69,2.385,.116],[x+.078,-.744-(j===2?.442:0),2.471,.018]],ivory,.156,{n:7,m:7})
  }
  q.line([[.711,-.321,2.789,.077],[1.766,-.611,2.418,.089],[2.972,-.022,1.805,.093],[3.684,.287,1.632,.067],[4.068,-.056,1.651,.047],[3.882,-.529,1.698,.019]],gilt,.067,{n:32,m:6,shade:pearl})
  for(let i=0;i<7;i++){
   let x=i*.186,y=-1.841+.057*i
   q.ribbon([[.073+x,y,1.915,.059],[.147+x,y-.544,1.966,.164],[x*1.776+.127,y-1.028,1.314,.127],[x*1.744+.196,y-1.79+.047*i,.391,.101],[x*2.121+.369,y-2.729+.061*i,-.877,.013]],i%2?red:lip,{n:19,m:3,shade:i%2?gilt:fire,wind:.267})
  }
 })
}


export function waist(q,j){
 const dark=j===1?sea:j===2?red:fire
 const c=j===1?mint:j===2?pearl:gilt
 const mat=(u,t,g=0)=>{
  let a=t*TAU
  return [cos(a)*u*1.371,sin(a)*u*1.217,.317*(1-u*u)+g,.921+.089*cos(3*a)]
 }
 q.add(7,32,(u,v)=>mat(u,v),c,{shade:dark})
 for(let [f,d,col] of [[.963,.046,ink],[.866,.061,c],[.811,.023,pearl],[.294,.051,gilt],[.18,.034,c]]){
  q.add(1,32,(u,v)=>mat(f+u*d,v,.017),col)
 }
 for(let i=0;i<8;i++){
  const m=i/8
  q.add(8,2,(u,v)=>mat(.342+u*.436,m+sin(PI*u)*.053*(2*v-1),.023),j===1?yellow:pearl,{shade:c})
 }
 q.line([[-3.251,0,-.091],[0,0,-.036],[3.251,0,-.091]],reed,.051,{m:5,n:6})
 q.line([[0,-1.202,-.01],[0,0,-.141],[0,1.204,-.01]],reed,.041,{n:6,m:5})
 q.pair(()=>{
  q.oval([3.142,0,.017],[.144,.164,.179],gilt,{n:8,m:5})
  for(let i=0;i<4;i++){
   let y=(i-1.5)*.311
   q.ribbon([[2.429,0,-.064,.041],[2.903,y*.71,-.341,.14],[3.577,y,-.437,.139],[3.934,y*.911+.14,-1.293,.022]],i%2?c:dark,{shade:i%2?pearl:fire,n:8,m:2,axis:'y'})
  }
  q.ribbon([[3.14,.033,0,.061],[3.619,-.123,-.571,.173],[4.016,-.609,-1.939,.124],[4.227,-.451,-3.151,.051]],dark,{shade:c,n:13,m:2,axis:'y',wind:.637})
 })
}
function tails(q){
 for(let i=0;i<7;i++){
  let k=i-3
  q.add(37,3,(u,v)=>[k*.184+k*.913*u+.719*sin(u*13+k*.4)*u+(v-.5)*(.227+.346*(1-u)),.771*sin(u*7.02+.613*k)*u-.658*u*u+.138*sin(v*PI),-u*(9.14+.619*k)],k%3?fire:sea,{grade:-1,shade:k%3?gilt:mint,wind:1})
 }
}
// The cord rises in two waves beyond the crest. Each section is a
// separate bamboo crosspiece with a painted disk and a pair of streamers.
// Pitch and yaw follow the previous section. Three visible lines run
// through the hoops, keeping the long train together during a change of wind.
export function longKite(o){
 const t=o.t
 const head=paperKite(o,2,lanternDragon)
 const forms=[0,1,2].map(j=>paperKite(o,3+j,q=>waist(q,j)))
 const end=paperKite(o,6,tails)
 const cords=threadLayer(o,266,'#693f24',.773)
 const N=58,centres=[],draw=[],scratch=new T.Object3D()
 const V=()=>new T.Vector3()
 const prev=[V(),V(),V()],next=V(),cord=V(),base=V()
 const start=7359,span=191
 for(let i=0;i<=N+1;i++){
  let u=i/N,s=start+span*u
  let anchor=t.sample(s,0,15)
  let e=i===0?head:i===N+1?end:forms[(Math.floor((i-1)/5)%3+[0,0,0,0,2][(i-1)%5])%3]
  centres.push({s,u,p:anchor,frame:{},up:0,bank:0,scale:1})
  draw.push(articulate(o,e,anchor,-anchor.heading))
 }
 // Anchor on the waterward side of a tall pavilion.
 const q=t.sample(7331,19.621),eyelet=local(q,-5.744,0,-.344)
 eyelet.y=20.152+6.796
 base.copy(eyelet)
 return (race,eye)=>{
  let a=race.me,s=mod(a.s,t.L),time=race.t
  if((eye.x-centres[26].p.x)**2+(eye.z-centres[26].p.z)**2>573**2){cords.mesh.visible=false;return}
  for(let i=0;i<=N+1;i++){
   const node=centres[i],u=node.u,d=node.s-s
   let wind=1.748*u*TAU-.817*time,stroke=1.216*time-6.347*u
   let rush=(1-smooth(abs(d-1.854),12,93))*smooth(a.v,16,79)
   let x=16.064*sin(TAU*(1.56*u-.091))+4.73*cos(wind)+2.83*cos(stroke)-3.852*rush
   let y=13.331+4.097*sin(TAU*(1.34*u-.02))+3.257*cos(wind*.619+1.34*u)+6.621*rush
   let below=max(11.917-4.86*u,10.961-abs(x)*.179)
   y=max(y,below)+2.3*smooth(u,.821,1.019)-1.8*abs(sin(2.1*u))*smooth(u,.94,1.019)
   if(!i)y=max(12.917,y)
   let ds=1.874*sin(wind*.438)+1.823*cos(stroke)
   t.sample(node.s+ds,x,y,node.frame)
   node.bank=.217*sin(wind*.873)+.284*cos(stroke-u*7.313)+.236*sin(9.825*u+.437*time)
   node.scale=i===0?1.318:i>N?.985:1.174-.244*smooth(u,.62,1)
  }
  for(let i=0;i<=N+1;i++){
   const {frame:p,scale,bank}=centres[i]
   let z=centres[max(0,i-1)].frame,f=centres[min(i+1,N+1)].frame
   let yaw=atan2(z.x-f.x,z.z-f.z),pitch=atan2(f.y-z.y,hypot(z.x-f.x,z.z-f.z))
   if(i===0){
    let home=-p.heading
    yaw=home-.081+.358*sin(time*.791)
    pitch=.288+.18*cos(time*1.449)
   }else pitch+=.113*cos(.481*i-.715*time)
   draw[i](p,yaw,scale,bank,pitch)
   if(i===N+1)break
   scratch.position.copy(p)
   scratch.rotation.set(pitch,yaw,bank,'YXZ')
   scratch.scale.setScalar(scale)
   scratch.updateMatrix()
   for(let j=0;j<3;j++){
    next.set((j-1)*(i===0?1.541:1.994),0,i===0?-1.012:-.031).applyMatrix4(scratch.matrix)
    if(i>0)cords.line(prev[j],next)
    else if(j===1){
     cord.copy(base)
     for(let l=1;l<=12;l++){
      let f=l/12
      scratch.position.lerpVectors(base,next,f)
      scratch.position.y-=1.211*sin(f*PI)
      cords.line(cord,scratch.position);cord.copy(scratch.position)
     }
    }
    prev[j].copy(next)
   }
  }
  cords.end()
 }
}

