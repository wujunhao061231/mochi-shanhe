// 红漆挑板上用木纹、双线描金和散锋画雁翎。原迹分解成羽轴、羽片和侧锋，
// 小块压在大块上，木板之间保留榫线。外缘几点松石色和天色相应。
import {PI,TAU} from '../util.js'
import {rng} from '../data.js'
import {pen,arcPen} from '../wash/nib.js'
import {cream,gilt,ruyi} from './inkmarks.js'
const {abs,cos,sin,sqrt,pow}=Math
const dark='#281f30',umber='#713530',jade='#4d9994',ink='#183841'
const blade='#ffdda0',pap='#fff4ca',cinn='#ca6747',honey='#dd9c55'
const round=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
const pair=[-1,1]
export function pinion(g,x,y,k,angle,r,hero=false){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(k,abs(k))
 const R=rng(97753+r)
 let coat=g.createLinearGradient(-80,0,62,-333)
 for(let [t,c] of hero?[[0,'#21313a'],[.37,'#29535b'],[.74,'#70988a'],[1,'#f3ca7d']]:[[0,'#1c3637'],[.38,'#247773'],[.77,'#acccac'],[1,'#fff0c9']])coat.addColorStop(t,c)
 let pluck=(line,c,a=.953,w=1)=>pen(g,line.map(([x,y,d])=>[x,y,d*w]),c,357+(R()*1000|0),4,a,4)
 const shape=[[0,-2,1],[5,-92,82],[32,-203,118],[30,-282,72],[-1,-363,1]]
 pluck(shape,dark,.906,1.414)
 pluck(shape,honey,.943,1.241)
 pluck(shape,coat,1,1.16)
 for(let side of pair){
  for(let i=19;i>=0;i--){
   let u=i/22,t=PI*(u+.072),X=36*sin(PI*(u+.012)),Y=-58-291*u
   const m=(side<0?72:49)*pow(sin(t),.74)
   let h=-32-R()*26-13*(1-u)
   const f=[[X*.71+1,Y,1],[X+side*m*.477,Y+.36*h,28-12*u],[X+side*m*.87,Y+.741*h,11],[X+side*m*.958-11*u,Y+h,1]]
   pluck(f,side>0?jade:ink,.701)
   pluck(f.map(([a,b,d])=>[a,b-3.7,d]),i%6===1?blade:pap,.577,.213)
   if(i%7===2)pluck(f,blade,.862,.174)
  }
 }
 let line=[[-4,22,1],[7,-86,9],[24,-194,8],[28,-261,4.5],[-2,-358,.23]]
 pluck(line,dark,1,1.47)
 pluck(line,blade,.982)
 pluck(line,pap,1,.49)
 for(let u=0;u<8;u++){
  const s=u%2===0?1:-1,i=u>>1
  pluck([[0,-32+8*i,.4],[s*(24-4*i),-50+11*i,9],[s*(43-3*i),-72+15*i,.2]],u%3?gilt:cinn,.95)
 }
 g.restore()
}
export function feathers(g,w,h){
 const R=rng(20321)
 const fill=g.createLinearGradient(0,0,w,0)
 for(let [t,c] of [[0,dark],[.114,'#503037'],[.337,'#8b4135'],[.606,'#903d30'],[.9,'#693036'],[1,'#2b2634']])fill.addColorStop(t,c)
 g.fillStyle=fill;g.fillRect(0,0,w,h)
 const step=h/51
 for(let i=0;i<51;i++){
  let y=step*i
  g.fillStyle=i%3?'#17172119':'#d984522a'
  g.fillRect(0,y,w,step)
  for(let n=0;n<12;n++){
   g.strokeStyle=R()>.449?'#f1bb8a1e':'#19141b21'
   const x=R()*w,b=y+R()*step
   g.lineWidth=.479+1.228*R()
   g.beginPath();g.moveTo(x-w*.356,b)
   g.bezierCurveTo(x,b+3.41*R(),x+108,b-4.12*R(),x+310,b+1.7);g.stroke()
  }
  g.fillStyle='#19182782';g.fillRect(0,y,w,1.852)
  g.fillStyle='#edb17f80';g.fillRect(0,y+1.772,w,.935)
  if(i%2===1)for(let x of [61,w-61]){
   round(g,x,y+11,3.29,dark);round(g,x+.74,y+10.3,2.347,honey)
  }
 }
 for(let k of pair){
  g.save()
  if(k<0){g.translate(w,0);g.scale(-1,1)}
  g.fillStyle=ink;g.fillRect(0,0,46,h)
  for(let [x,t,c] of [[7,4,honey],[17,2,blade],[39,3.21,honey],[46,2.26,dark],[50,2.17,blade]]){
   g.fillStyle=c;g.fillRect(x,0,t,h)
  }
  for(let k=0;k<16;k++){
   g.save();g.translate(26,k*h/16);g.scale(.384,.423)
   ruyi(g,0,24,1.462,blade,-PI*.5)
   g.restore()
  }
  g.restore()
 }
 for(let n=0;n<2;n++){
  const y=n*h*.5
  g.save();g.translate(w*.5,y)
  // 以雁阵的「人」字为方向。前端合翅，尾部露出两排梢羽。
  for(let side of pair){
   g.save();g.scale(side,1)
   for(let i=0;i<4;i++){
    let p=[[6,493+62*i,1],[61,432+51*i,7],[118,411+48*i,11-2*i],[188,351+51*i,.2]]
    pen(g,p,umber,i+265,3,.92,6)
    pen(g,p.map(([x,y,d])=>[x,y-4,d*.63]),i%2?blade:honey,i+518,4,.92,5)
   }
   g.restore()
  }
  for(let i=n?2:1;i>=0;i--)for(let side of pair){
   pinion(g,side*(113-41*i),463+108*i,(n?.617:.554)*side,(n?.235:.076)*side,i*33+347*n+side)
  }
  pinion(g,0,n?493:562,n?.836:1.123,n?-.086:.091,77+49*n,true)
  for(let ring of [153,170]){
   arcPen(g,0,252,ring,PI*1.059,PI*1.937,blade,ring===153?1.8:4)
  }
  round(g,0,87,13,cinn);round(g,0,87,8,blade)
  round(g,0,87,4,pap)
  for(let i=0;i<94;i++)round(g,R()*349-174,R()*731+5,.238+2.14*R(),i%3===1?'#fdeebf92':'#ebb460ae')
  g.restore()
 }
}
export function landing(g,w,h){
 const R=rng(311766)
 const fill=g.createLinearGradient(0,0,w,0)
 for(let [t,c] of [[0,'#19273600'],[.072,'#1d31318a'],[.226,'#125552b1'],[.58,'#4173736a'],[.893,'#13373d9c'],[1,'#172e3800']])fill.addColorStop(t,c)
 g.fillStyle=fill;g.fillRect(0,0,w,h)
 for(let i=0;i<146;i++){
  const x=w*(.073+.854*R()),y=h*R()
  pen(g,[[x,y+23,.1],[x+1+R()*6,y-25,9.671*R()],[x-2,y-138*R(),.19]],i%2?gilt:cream,i+12,3,.227,6)
 }
 for(let side of pair){
  g.save()
  if(side>0){g.translate(w,0);g.scale(-1,1)}
  const p=Array.from({length:49},(_,j)=>[74+7.61*cos(j*PI/4),h*j/48,14.64+6.671*cos(j*PI/4)])
  pen(g,p,ink,342,5,.913,6)
  pen(g,p.map(([x,y,d])=>[x+4,y,d*.776]),gilt,42,8,.987,7)
  pen(g,p.map(([x,y,d])=>[x+4,y,d*.222]),cream,342,4,.961,6)
  for(let j=0;j<6;j++)ruyi(g,96,(j+.5)*h/6,1.43,blade,.062)
  g.restore()
 }
 g.translate(.5*w,.495*h)
 round(g,0,-26,104,'#c3512fe9')
 for(let k of [0,1,2,3])arcPen(g,0,-26,118+k*4,k*PI*.5+.063,k*PI*.5+1.296,k%2?cream:gilt,5.274)
 for(const [x,y,k] of [[0,0,.739],[-73,149,.43],[69,182,.401]]){
  g.save();g.translate(x,y);g.scale(k,k)
  for(let side of pair){
   const a=[[1,0,4],[45,-43,39],[96,-75,18],[167,-68,5],[205,-87,.2]]
   g.save();g.scale(side,1)
   pen(g,a,ink,388,9,.976)
   pen(g,a.map(([x,y,d])=>[x+1,y-7,d*.553]),cream,345,6,.84)
   for(let i=0;i<4;i++)pen(g,[[23,-16,.1],[75,-37+i*6,6],[136-i*7,-47+8*i,.28]],gilt,761+i,4,.99)
   g.restore()
  }
  pen(g,[[1,-41,1],[2,-9,23],[0,26,31],[0,82,.5]],ink,1213,6,.988)
  pen(g,[[-2,-41,2],[-3,-18,8],[-4,17,.1]],cream,1271,6,.912)
  g.restore()
 }
}
