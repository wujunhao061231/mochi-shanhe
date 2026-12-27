// 三对团花折扇。绢面内是芍药、游鱼、金雀，画由铰点向牙边展开。
import {pen,spot,arcPen} from '../wash/nib.js'
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {leaf,ruyi,gilt,cream,pitch,sea} from './inkmarks.js'
const {sin,cos,abs}=Math
const petals=['#ac2a24','#d9432b','#ed7761','#ffc397','#ffe3a2']
function flower(g,R,x,y,r,n=4){
 g.save();g.translate(x,y);g.scale(r,r)
 for(let j=0;j<n;j++)for(let k=0;k<9-j;k++){
  g.save();g.rotate(k*TAU/(9-j)+j*1.443+.174*R())
  let w=(1-j*.174)*(.95+.227*R()),d=89*w
  g.scale(w,w)
  g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(-41,-27,-36,-59)
  g.bezierCurveTo(-33,-94,-8,-96,0,-80);g.bezierCurveTo(23,-107,38,-81,35,-57)
  g.quadraticCurveTo(22,-11,0,4)
  const sw=g.createLinearGradient(0,-16,0,-94)
  sw.addColorStop(0,petals[j]);sw.addColorStop(.72,petals[j+1]);sw.addColorStop(1,cream)
  g.fillStyle=sw;g.fill();g.strokeStyle=petals[j];g.lineWidth=1.472;g.stroke()
  for(let i=-3;i<=3;i++){
   pen(g,[[i*3,-23,.3],[i*8,-58,2],[i*9,-78+R()*8,.13]],'#a7322861',51,3)
  }
  g.restore()
 }
 for(let i=0;i<23;i++)spot(g,18*R()-9,15*R()-7,2.547,gilt)
 g.restore()
}
function sprig(g,x,y,k,ang){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(k,k)
 for(let a of [-.43,.093,.416]){
  g.save();g.rotate(a)
  pen(g,[[0,0,1],[61,4,31],[117,1,43],[178,17,.062]],'#133b30',38,12,.943)
  pen(g,[[13,0,.1],[64,9,13],[124,9,21],[164,16,.19]],'#428b67',77,10,.941)
  pen(g,[[0,-2,2],[84,5,1.9],[160,12,.21]],gilt)
  g.restore()
 }
 g.restore()
}
function carp(g,x,y,k,turn){
 g.save();g.translate(x,y);g.rotate(turn);g.scale(k,k)
 for(let d of [-1,1]){
  g.save();g.scale(1,d)
  pen(g,[[-117,2,1],[-146,21,21],[-195,38,41],[-258,8,.24]],cream,63,12,1)
  pen(g,[[-126,2,.68],[-159,23,17],[-209,26,15],[-250,8,.24]],'#ea7f47',75)
  pen(g,[[38,26,2],[0,57,19],[-43,89,37],[-97,91,.22]],'#ffe6a2',435,13)
  g.restore()
 }
 pen(g,[[151,1,.2],[139,-8,47],[88,0,121],[26,-4,94],[-87,-19,42],[-146,11,1]],cream,23,24,1)
 pen(g,[[141,-7,1],[99,20,42],[38,24,36],[-31,-5,39],[-115,-15,4]],'#dd4122',121,17,.96)
 pen(g,[[113,-18,.2],[78,-23,18],[52,-15,8],[3,-21,.17]],'#cc5325')
 for(let j=0;j<5;j++)for(let i=0;i<6;i++)arcPen(g,62-20*i+9*(j%2),-9+13*(j-2)+7*cos(i*.53),13,2.07,4.491,gilt,2.8)
 spot(g,116,15,9,pitch);spot(g,119,16,3,cream)
 pen(g,[[97,31,.23],[79,17,4],[74,-11,2],[86,-32,.36]],pitch)
 g.restore()
}
function magpie(g,x,y){
 g.save();g.translate(x,y);g.rotate(.356)
 for(let i=0;i<6;i++){
  let f=i-2
  pen(g,[[-11,11,1],[-97,42,22],[-182,27+f*12,27],[-342+f*17,-61+f*37,0]],i%2?'#eb8f35':gilt,444+i,17,.993)
  pen(g,[[-70,40,1],[-161,36+f*12,4],[-307+f*17,-44+f*37,.1]],cream)
 }
 pen(g,[[-153,23,.77],[-53,35,67],[16,32,93],[85,84,51],[172,98,.1]],cream,311,9,1)
 spot(g,91,97,37,gilt,-.21,.845)
 spot(g,105,105,6,pitch)
 pen(g,[[49,132,.12],[73,126,14],[110,123,.21]],'#c44429')
 for(let j=0;j<9;j++){
  let a=sin(j*.165)
  pen(g,[[31,46,.87],[3-j*6,92,31],[-17-j*9,142,31],[-99-j*12,277-a*162,.02]],j%2?gilt:'#df8d38',136+j,7,1)
  pen(g,[[-9-j*8,93,.64],[-47-j*10,158-32*a,7],[-89-j*12,243-a*131,.21]],cream)
 }
 g.restore()
}
export function silk(j){
 return leaf((g,w,h)=>{
  const R=rng(18368+j)
  g.translate(0,h);g.scale(1,-1)
  const field=g.createRadialGradient(0,0,76,0,0,746)
  const base=['#9c2e1d','#11585e','#2a344e'][j],tint=['#d55935','#288885','#3d5574'][j]
  for(let [p,c] of [[0,'#542914'],[.21,'#a55826'],[.216,'#291f19'],[.38,pitch],[.39,gilt],[.435,base],[.886,tint],[.918,base],[.947,gilt],[.963,'#543028'],[1,base]])field.addColorStop(p,c)
  g.fillStyle=field;g.fillRect(0,0,w,h)
  for(let r of [141,151,286,297,312,651,674,689,723,732]){
   g.beginPath();g.arc(0,0,r,0,PI*.5);g.lineWidth=r===732?9:2.246
   g.strokeStyle=r>720||r===297?gilt:cream;g.stroke()
  }
  for(let k=0;k<11;k++){
   g.save();g.rotate(PI*.5*(k+.5)/11)
   ruyi(g,496,9,.81,'#f3da9164',1.486)
   ruyi(g,663,1,.432,gilt,1.49)
   g.restore()
  }
  if(j===0){
   for(let [x,y,k,r] of [[218,519,1.341,2.841],[289,468,1.287,-.925],[459,214,1.142,-1.34],[455,197,.947,.077],[341,353,1.002,1.675]])sprig(g,x,y,k,r)
   for(let q of [[213,513,1.224],[491,231,1.431],[369,366,.96],[491,107,.621],[86,536,.741]])flower(g,R,...q)
  }else if(j===1){
   for(let i=0;i<32;i++){
    let a=R()*1.366
    arcPen(g,0,0,315+R()*301,a,a+.176,sea,R()*6)
   }
   carp(g,243,442,.924,-.731)
   carp(g,499,202,.752,2.091)
  }else{
   pen(g,[[139,464,1],[267,419,15],[368,336,12],[579,198,8],[682,98,.33]],pitch)
   sprig(g,424,308,1.31,-1.11)
   magpie(g,384,329)
   for(let i=0;i<15;i++)flower(g,R,488+135*R(),129+104*R(),.097+.176*R(),2)
  }
  for(let j=0;j<14800;j++){
   let x=w*R(),y=h*R()
   g.fillStyle=j%3?'#fff1b525':'#13131138'
   g.fillRect(x,y,1.3,1.7+R()*2)
  }
 },768)
}

