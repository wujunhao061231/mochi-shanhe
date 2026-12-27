// 取镇窑宽头、折低的卵形穹顶和笔尖烟囱做外轮廓。
// 真实窑室在路旁。赛道跨过的洞口是放大的戏拟景门。
import {skin} from '../craft.js'
import {rng,mix,mod} from '../data.js'
import {beam,chain} from '../world/toolkit.js'
import {PI,TAU} from '../util.js'
import {roof} from './firedBrick.js'
import {lampion,heating,pattern} from './ceramic.js'
const {cos,sin,max,abs}=Math
const reed='#dbb07c',wood='#603e34',post='#402b30',light='#ffe2a5',stone='#4d4240',shadow='#291e28',fire='#ef621b',ox='#863724',ash='#686168'
const bricks=['#965440','#9a5843','#aa6348','#9f5737','#874635','#a46448','#bd7552','#884e3a']
function textureBand(b,a,c,d,e,tone,tint,slot,u,v,x,y){
 b.quad(a,c,d,e,tone,tint,slot,[u,v,x,v,x,y,u,y])
}
// An arched void with a separate shaded reveal and a voussoir course.
function round(b,x,y,z,rx,ry,dz,m,wide,c,emit=false){
 const point=(s,w=0,depth=0)=>[x+(rx+w)*cos(PI*s),y+(ry+w)*sin(PI*s),z+depth]
 for(let i=0;i<m;i++){
  let u=i/m,v=(i+1)/m,t=u+.025/m,f=v-.025/m
  const a=point(u),b0=point(v),d0=point(u,0,-dz),e0=point(v,0,-dz)
  textureBand(b,a,b0,e0,d0,emit?ox:stone,1-.18*cos(PI*u),skin.brick,u*rx*.693,0,v*rx*.693,dz*.224)
  b.quad(a,b0,point(v,wide),point(u,wide),shadow)
  const c0=point(t,0,.083),hi=point(f,0,.083),h=wide*(i===(m-1)/2?1.19:1)
  b.quad(c0,hi,point(f,h,.081),point(t,h,.081),c[(i*13)%c.length],1.074+.097*sin(12*i),skin.rock)
  b.quad(point(t),point(f),hi,c0,emit?fire:ash,.787,emit?heating:0)
  if(emit)b.quad(point(t,.049,.108),point(f,.049,.108),point(f,.115,.106),point(t,.115,.106),fire,.76,heating)
 }
}
function fireDoor(b,x,y,z,w,h){
 const R=w*.5,Y=y+h-R*.76,n=13
 b.clad(skin.brick,x,y-.12,z-.216,w+.964,.271,.787,ash)
 b.prism(x,y,z-.146,w,Y-y,.13,shadow)
 for(let i=0;i<n;i++){
  const arc=f=>[x+R*cos(f*PI),Y+R*.76*sin(f*PI),z-.083]
  b.quad(arc(i/n),arc((i+1)/n),[x,Y-.014,z-.083],[x,Y-.014,z-.083],ox,.61,heating)
 }
 round(b,x,Y,z+.133,R,R*.76,.22,n,.421,bricks,true)
 b.clad(heating,x,y+.131,z-.039,w-.133,Y-y,.1,fire)
 for(let side of [-1,1]){
  b.clad(skin.brick,x+side*(R+.211),y,z,.412,Y-y+.079,.562,bricks[side+1])
  b.clad(heating,x+side*(R+.014),y+.066,z+.243,.06,Y-y-.03,.063,fire)
 }
 for(let i=0;i<4;i++){
  let a=x+R*(-.72+i*.455)
  beam(b,[a,y+.29,z+.54],[a+.19,y+.13,z],.152,post,.14,5,skin.wood)
 }
}
function kiln(b,shed=false){
 const R=rng(shed?2291:7927)
 b.clad(skin.brick,0,-.349,-2.375,10.914,.492,17.369,stone,1,.984)
 const curve=[[5.53,3.962,4.068],[5.31,4.315,4.291],[4.13,4.705,4.617],[1.31,4.967,4.543],[-2.21,4.437,3.798],[-5.088,3.437,3.176],[-8.434,2.291,2.414],[-10.53,1.613,2.069]]
 let at=(i,s)=>[curve[i][1]*cos(PI*s),1.66+curve[i][2]*sin(PI*s),curve[i][0]]
 const n=20
 for(let i=0;i<curve.length-1;i++){
  for(let j=0;j<n;j++){
   let u=j/n,v=(j+1)/n
   textureBand(b,at(i,u),at(i,v),at(i+1,v),at(i+1,u),bricks[3],.871+.212*sin(PI*u),
    skin.brick,u*3.17,-curve[i][0]*.222,v*3.17,-curve[i+1][0]*.222)
  }
  for(let u of [0,1]){
   const p=at(i,u),q=at(i+1,u)
   b.quad(p,q,[q[0],0,q[2]],[p[0],0,p[2]],bricks[7],.76,skin.brick)
  }
 }
 for(let j=0;j<n;j++){
  const a=at(0,j/n),d=at(0,(j+1)/n)
  textureBand(b,a,d,[d[0],.147,5.53],[a[0],.147,5.53],bricks[0],1.186,skin.brick,a[0]*.226,a[1]*.25,d[0]*.226,0)
 }
 fireDoor(b,0,.18,5.748,2.358,2.754)
 for(let i of [-1,1]){
  b.clad(skin.brick,i*3.603,.147,5.68,1.026,3.164,.837,bricks[1],.923,.77)
  b.clad(skin.brick,i*3.598,.147,5.811,1.173,.553,1.208,stone)
  b.clad(skin.wood,i*2.25,1.602,5.701,.344,3.137,.357,wood)
  b.clad(skin.wood,i*2.25,3.117,5.818,.541,.172,.458,shadow)
  beam(b,[i*2.23,3.471,5.764],[i*2.91,4.407,6.461],.117,wood)
  for(let [z,x] of [[1.642,4.921],[-2.309,4.398],[-5.112,3.431]]){
   b.clad(skin.brick,i*x,1.411,z,.433,.794,.711,shadow)
   b.clad(heating,i*(x+.228),1.513,z,.033,.471,.327,fire)
  }
 }
 b.clad(skin.wood,0,4.438,5.986,6.019,.306,1.421,post)
 if(!shed)roof(b,0,4.783,5.967,7.463,2.382,.704,.292)
 for(let i of [-1,1])lampion(b,i*2.652,3.727,6.468,.86)
 b.clad(skin.brick,0,0,-10.491,5.34,4.841,4.918,bricks[7],.969,.68)
 const z=-10.464
 for(let i=0;i<10;i++){
  const r=1.817-.107*i
  b.pole(0,z,3.644+1.636*i,1.643,r,bricks[7],r-.106,12,skin.brick)
  if(i%2===1)b.pole(0,z,3.551+1.636*i,.161,r+.057,stone,r+.058,12,skin.brick)
 }
 b.pole(0,z,19.991,.349,.891,bricks[1],.865,14,skin.brick)
 b.pole(0,z,20.341,.097,.634,fire,.65,12,heating)
 const old=b.detail;b.detail=true
 for(let j of [1,2,4,5]){
  let ps=Array.from({length:21},(_,i)=>at(j,i*.05))
  chain(b,ps,stone,.058,4,skin.brick)
 }
 for(let i=0;i<17;i++){
  let u=(i+.5)/17,a=PI*u
  beam(b,[3.674*cos(a),1.661+3.677*sin(a),5.589],[3.902*cos(a),1.66+3.997*sin(a),5.592],.104,bricks[Math.floor(R()*7)],.117,4)
 }
 b.detail=old
 if(!shed)return
 for(let side of [-1,1])for(let p of [-6.13,.178,6.594]){
  b.pole(side*5.68,p,.31,6.983,.216,wood,.17,7,skin.wood)
  b.clad(skin.rock,side*5.68,0,p,.654,.614,.654,stone)
  beam(b,[side*5.68,4.992,p],[side*3.384,7.538,p],.151,post)
 }
 for(let k of [-1,1]){
  b.clad(skin.wood,k*5.674,6.855,.21,.53,.556,15.66,wood)
  b.clad(skin.wood,0,7.3,k*6.321,12.37,.311,.327,wood)
 }
 roof(b,0,7.564,.069,14.52,16.912,2.173,.562)
}

export function firewood(b){
 const R=rng(407)
 for(let i of [-1,1]){
  for(let j of [-1,1]){
   b.clad(skin.wood,i*2.118,.075,j*.808,.167,2.312,.218,post)
   b.clad(skin.brick,i*2.118,-.168,j*.808,.476,.458,.478,ash)
  }
  b.clad(skin.wood,0,.112,i*.801,4.756,.251,.23,wood)
 }
 b.clad(skin.wood,0,.316,0,4.05,1.551,1.718,post)
 for(let j=0;j<5;j++)for(let i=0;i<10-j%2;i++){
  const x=(i-4.5)*.405+j%2*.199+(R()-.53)*.046,y=.52+.354*j
  let z=1.063+R()*.117,l=R()*.068,k=.177+R()*.021
  const col=[wood,post,stone,bricks[1]][i%4]
  beam(b,[x+l,y,z],[x,y,-z],k,col,k,6,skin.wood)
  const v=a=>[x+l+k*.919*cos(a),y+k*.919*sin(a),z+.011]
  for(let m=0;m<=2;m+=2)b.quad(v(0),v((m+1)*PI/3),v((m+2)*PI/3),v((m+3)*PI/3),i%3?reed:'#a97858',.732+R()*.291)
 }
}
function vault(b){
 // Width scaled with the deck. The vertical dimensions and arch spring
 // leave room for a passing car at either guard, even on a cambered road.
 const foot=4.991,R=13.231,H=6.807,n=27,D=4.708
 const cap=12.763
 for(let j=0;j<n;j++){
  let p=i=>[R*cos(PI*i/n),foot+H*sin(PI*i/n),D]
  const a=p(j),d=p(j+1)
  textureBand(b,a,d,[d[0],cap,D],[a[0],cap,D],bricks[4],1,skin.brick,a[0]*.267,0,d[0]*.267,(cap-d[1])*.26)
  b.quad([d[0],d[1],-D],[a[0],a[1],-D],[a[0],cap,-D],[d[0],cap,-D],bricks[2],.754,skin.brick)
 }
 b.clad(skin.brick,0,cap,0,31.95,.407,10.441,stone)
 round(b,0,foot,D+.026,R,H,D*2+.053,n,.781,bricks)
 for(let k of [-1,1]){
  b.clad(skin.brick,k*(R+1.155),-5.8,0,2.321,cap+5.8,2*D,bricks[1])
  b.clad(skin.brick,k*(R+1.157),-.74,.11,2.903,1.759,10.33,stone)
  b.clad(skin.brick,k*(R+1.151),foot-.366,.11,2.77,.577,10.274,stone)
  b.clad(skin.brick,k*(R+1.122),.274,4.891,2.32,foot-.43,.37,bricks[3])
  b.clad(skin.wood,k*(R+1.032),.683,5.306,.621,11.625,.518,post)
  for(let i=0;i<5;i++)b.clad(skin.wood,k*(R+1.032),1.239+2.44*i,5.31,.794,.371,.66,wood)
  b.prism(k*10.191,10.722,5.72,.167,1.983,.141,wood)
  lampion(b,k*10.191,9.744,5.72,2.476)
  for(let i=0;i<3;i++)lampion(b,k*(R+1.022),3.126+2.33*i,5.757,1.376)
  let q=k*9.39
  b.clad(skin.brick,q,13.101,-1.17,4.81,.873,4.617,stone)
  b.pole(q,-1.17,13.721,5.664,1.47,bricks[2],.763,11,skin.brick)
  b.pole(q,-1.17,19.303,.415,.949,stone,.918,11)
  b.pole(q,-1.17,19.718,.161,.773,fire,.8,10,heating)
 }
 for(let v of [-1,1]){
  b.clad(skin.wood,0,12.433,v*5.066,31.87,.221,.414,shadow)
  b.clad(pattern,0,12.686,v*5.121,30.938,.387,.137,light)
 }
 b.clad(skin.wood,0,10.967,5.545,8.449,2.005,.711,post)
 b.clad(skin.wood,0,10.889,5.532,8.637,.143,.893,wood)
 for(let d of [-1,1]){
  b.clad(skin.wood,4.01*d,11.415,5.167,.179,1.626,.711,reed)
  b.clad(skin.wood,7.47*d,12.113,5.13,6.74,.256,.496,wood)
  for(let i=0;i<3;i++)beam(b,[d*(4.5+i*2.735),11.784,5.197],[d*(4.5+i*2.735),12.878,5.788],.154,wood)
 }
 roof(b,0,13.181,2.882,34.724,6.358,1.759,.686,true)
}
// 一座窑的砖墙、投柴口、烟囱共用同一批绘制。
export function kilns(make){
 make('ci_fireHead',b=>kiln(b,false))
 make('ci_shrine',b=>kiln(b,true))
 make('ci_smallFuel',firewood)
 make('ci_kilnDoor',vault)
}
