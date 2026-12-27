import {TAU,PI} from '../util.js'
import {mix,smooth,rng} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {gilt,cream,sea,pitch,leaf,ruyi} from './inkmarks.js'
const {min,max,abs,sin,cos,pow}=Math
const pine='#133c36',jade='#158079',sky='#65b2a9',lapis='#1d6370',paper='#f3d895',black='#112e28'
export function cliffs(){
 return leaf((g,w,h)=>{
  // A continuous millimetre-grained ground, then layer distant cinnabar,
  // quiet ink, mineral blues and glints of gold, like washes of one handscroll.
  let R=rng(82799),r=()=>2*R()-1
  const field=g.createLinearGradient(0,0,0,h)
  for(let [t,c] of [[0,'#d6be8c'],[.32,'#f7e6b5'],[.64,'#fbebc3'],[.92,'#92bb9f'],[1,'#5f9e8b']])field.addColorStop(t,c)
  g.fillStyle=field;g.fillRect(0,0,w,h)
  function ridge(x,y,b,ht,top,low,n){
   let crest=[]
   for(let j=0;j<=42;j++){
    let t=j/42,v=PI*t
    const lift=(sin(v)**.83)*(.928+.071*cos(v*(4+n))+.133*sin(7*v+.411*n)+.054*sin(18*v)+.032*r())
    let shift=.063*sin(v*n+.721)*t*(1-t)
    crest.push([x+b*(t+shift-.5),y-ht*lift,.5+R()*2.3])
   }
   const wash=g.createLinearGradient(0,y-ht,0,y+21)
   wash.addColorStop(0,top);wash.addColorStop(.64,low);wash.addColorStop(1,low+'0b')
   g.fillStyle=wash;g.beginPath();g.moveTo(x-.58*b,y+11)
   for(let p of crest)g.lineTo(...p)
   g.lineTo(x+.58*b,y+11);g.closePath();g.fill()
   pen(g,crest,black,611,4,.386,4)
   // 细皴，顺山脊走势收锋。
   for(let j=1;j<42;j++){
    let [u,v]=crest[j],d=(y-v)*(.227+.633*R()),a=6*r()
    for(let k=0;k<2;k++){
     g.globalAlpha=.18+.222*R()
     pen(g,[[u,v,.24],[u+a+4*k,v+.16*d,3.34+R()*3.51],[u-a*.4+3*k,v+.523*d,1.88+R()],[u+2*a,v+d,.13]],k?cream:pine,n*91+j,2,.68,9)
    }
   }
   g.globalAlpha=1
   if(n<4)return
   for(let j=0;j<49;j++){
    let offset=29*R(),u=Math.floor(4+R()*33),[a,z]=crest[u]
    for(let i=0;i<6;i++)spot(g,a+7*r(),z+offset+6*r(),1.2+2.713*R(),R()<.91?pine:paper,.11*r(),.423)
   }
  }
  for(let i=0;i<26;i++)ridge(i*81,235+74*R(),151+125*R(),58+99*R(),'#88aaa4','#bdd4bc',2)
  spot(g,838,116,44.63,'#dc5b2c',0,1)
  for(let i=0;i<17;i++)ridge(i*142,301+53*r(),195+176*R(),112+128*R(),i%3?'#396e7c':'#4c9991','#accdad',3)
  for(let i=0;i<7;i++){
   let x=i*341+93*r(),y=367+35*r()
   if(i!==2&&i!==5)ridge(x,y,632,207+123*R(),lapis,'#60b28d',4)
   ridge(x+107,y+13,413,123+62*R(),jade,'#c5c97d',5)
   ridge(x+36,y+23,297,81+55*R(),pine,'#9bbb6f',6)
  }
  for(let j=0;j<640;j++){
   let x=w*R(),y=319+146*R()
   g.globalAlpha=.08+.443*R()
   pen(g,[[x-21,y,.11],[x,y+2,1+2.48*R()],[x+12+58*R(),y,.02]],j%3?cream:pine,52,1,.88,7)
  }
  g.globalAlpha=1
  for(let i=0;i<17;i++){
   let x=674+232*R(),y=120+63*R()
   pen(g,[[x-9,y-4,.11],[x-3,y-3,2.4],[x,y,1.72],[x+4,y-3,1.3],[x+11,y-6,.19]],pine,77,3)
  }
  function hall(x,y,k){
   g.save();g.translate(x,y);g.scale(k,k)
   g.fillStyle='#8d472b';g.fillRect(-43,-62,86,62)
   for(let i=-2;i<=2;i++){
    g.fillStyle=paper;g.fillRect(i*16-5,-44,9,30)
    g.fillStyle='#943e20';g.fillRect(i*16,-44,1,32)
   }
   for(let [y,s] of [[-49,1.2],[-86,.844]]){
    g.save();g.translate(0,y);g.scale(s,s)
    g.fillStyle='#31433d';g.beginPath();g.moveTo(-58,-14)
    g.quadraticCurveTo(-21,-13,-18,-44);g.lineTo(18,-44);g.quadraticCurveTo(22,-13,58,-14)
    g.lineTo(39,-1);g.lineTo(-39,-1);g.fill()
    pen(g,[[-71,-19,.43],[-57,-10,4],[0,-6,4],[58,-10,4],[69,-21,.37]],gilt)
    pen(g,[[-25,-51,.2],[-19,-44,5],[0,-44,4],[21,-44,4],[25,-51,.5]],pine)
    g.restore()
   }
   g.restore()
  }
  for(let x of [173,531,1537]){
   hall(x,348,.84);hall(x+78,358,.46)
   let u=x-84
   pen(g,[[u-21,364,1],[x,345,21],[x+171,364,1]],pine)
   for(let j=0;j<5;j++){
    let v=358-67*R(),y=v-25*R(),t=u-42+73*R()
    pen(g,[[t,355,5],[t-4,v+10,4],[t+4,y,1]],pine)
    for(let k=0;k<28;k++)spot(g,t+20*r(),y+16*r(),2.3+R()*7,k%5?pine:'#527354',-.268,.581)
   }
  }
  for(let j=0;j<4;j++){
   let x=455+j*476,y=398+27*r()
   pen(g,[[x-63,y-9,.01],[x-42,y,9],[x+33,y+1,11],[x+58,y-6,1]],pine)
   pen(g,[[x,y,3],[x-4,y-91,1.29]],pine)
   pen(g,[[x-2,y-78,.63],[x-9,y-55,31],[x-8,y-15,42],[x+13,y-10,.12]],paper)
  }
  for(let i=0;i<16000;i++){
   g.globalAlpha=.047+R()*.222
   g.fillStyle=i%2?pine:paper;g.fillRect(R()*w,R()*h,.5+R()*3,1.46)
  }
  g.globalAlpha=1
  for(let d of [-1,1]){
   g.save();g.translate(0,d===1?0:h);g.scale(1,d)
   for(let [y,z,c] of [[0,27,pine],[3,1,cream],[9,1,gilt],[23,3,gilt],[28,4,cream],[35,2,pine]]){
    g.fillStyle=c;g.fillRect(0,y,w,z)
   }
   for(let i=0;i<80;i++){
    g.save();g.translate(i*26,15);g.rotate(.7854)
    g.fillStyle=gilt;g.fillRect(-3.73,-3.73,7.46,7.46);g.restore()
   }
   g.restore()
  }
 },2048,512)
}
