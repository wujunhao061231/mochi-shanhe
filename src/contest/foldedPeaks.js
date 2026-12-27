import {clamp} from '../data.js'
import {honey} from './paper.js'
const {sin,cos,pow,abs}=Math
// Distinct silhouettes for the two banks of the moving scroll. Each
// ridge rises in profile, with a pale mineral edge on its sunward lip.
// Back layers sit slightly above the dot texture and below the front wash.
const left=[
 [ .717,.914,.359, .176,.932],
 [ .282,.796,.337,-.212,3.756],
 [ .543,1.267,.248,-.121,5.731],
 [ .891,.526,.272, .134,2.67],
 [ .239,.419,.456,-.186,1.837]]
const right=[
 [ .352,.862,.438, .117,3.156],
 [ .754,1.154,.284, .286,1.635],
 [ .477,.682,.363, .357,2.747],
 [ .909,.581,.281, .142,4.932],
 [ .284,.379,.463,-.274,4.219]]
const white=[.839,.984,.908],verde=[.142,.686,.616],blue=[.061,.369,.51],dark=[.05,.182,.211]
function profile(u,lean,seed){
 const m=u-lean*(1-u*u)
 const h=Math.pow(Math.max(0,1-pow(abs(m),2.414)),2.396)
 const tip=.921+.073*sin(7.053*m+seed)+.036*sin(15.403*m-2.76*seed)+.024*sin(22.17*m+seed)
 return h*tip
}
const lamplight=[
 [ .367,.707,.467,-.118,1.571],
 [ .684,.987,.421,.162,.537],
 [ .326,.344,.397,-.361,4.173],
 [ .804,.419,.354, .391,6.777],
 [ .603,.267,.367,-.217,1.198]]
export function banks(p,k,x,y,z,d,r,fade,time,color=true){
 const [a,b,c,l]=p.w
 const obsidian=color?dark:a,copper=color?verde:b,mist=color?white:l,slate=color?blue:c
 const rows=color?k>0?right:left:lamplight,sun=k>0?.003:.061
 const f=d*k,n=p.low?10:23,low=p.low
 // The first distant hill is allowed to show through mist. The nearer
 // foot of each peak gets one wet, transparent stroke before the texture.
 for(let j=0;j<(low?3:5);j++){
  const [at,ht,size,turn,seed]=rows[j]
  const M=z-.063*j
  const drift=(4-j)*.008*cos(time*.963+seed)
  const amp=fade*(j===0?.713:j===1?.826:1)
  const paint=color?j===0?mist:j===1?copper:j===4||j===3?obsidian:slate:j===0?c:j>1?a:b
  const height=ht*r
  const centre=x+f*(at+drift),span=f*size
  for(let i=0;i<=n;i++){
   const u=2*i/n-1
   const XX=centre+span*u
   const h=height*profile(u,turn,seed)
   const band=.009+.539*h
   p.edge(XX,y+.459*h,M,.019*span,band,.017*h,paint,amp*.958,i/n,1,!i)
  }
  for(let i=0;i<=n;i++){
   const u=2*i/n-1
   const h=height*profile(u,turn,seed),w=height*(.031+.037*sin(.851*i+seed)**2)
   const xx=centre+span*u
   const f=clamp(2*(1-abs(u)))
   p.edge(xx,y+h-w,M-.041,w*.23,w*f,0,j<3?(color?mintLine(j,u,turn):honey):copper,amp*f,2.19*i/n,color?7:2,!i)
  }
  if(low||j===0)continue
  for(let i=0;i<(j>=3?3:6);i++){
   const u=(i-2.41)*.237+turn*.623
   const h=profile(u,turn,seed)*height
   const X=centre+span*u,weight=.011+.023*(.5+.5*cos(i*7.1+seed))
   const d=span*(u-turn)*.621
   p.curve(X,y+h*.952,M-.061,X+d*.271-.052*k,y+.571*h,M-.085,X+d,y+h*.091,M-.067,
     weight,i%2?mist:obsidian,.671*amp,0,0,.061,.338,7)
  }
  if(color&&j===3&&r>.26){
   const X=centre+span*turn,Y=y+profile(turn,turn,seed)*height-.037
   const H=.337*r,L=k*.113*r
   p.curve(X,Y,M-.104,X-L*1.182,Y+.773*H,M-.112,X+.375*L,Y+H,M-.116,.024,obsidian,amp,1,0,1.32,.197,7)
   for(let i=0;i<4;i++){
    const g=(i%2?.78:-.97)+.017*i
    const v=Y+H*(.437+.203*i),u=X+L*(g-.34+.122*i)
    p.curve(X-L*.24,v-H*.129,M-.124,u,v-.038,M-.129,u+L*g*.472,v+.021,M-.143,.018,obsidian,amp,1)
    p.oval(u,v+.019,M-.16,.143*r*(1-.106*i),.046*r,obsidian,amp,.126*g,.05,1,7)
   }
  }
 }
 if(!low){
  for(let i=0;i<3;i++){
   const fq=i+1
   const u=.456+.141*sin(.861*time+fq),Y=y+r*(.057+(.057+sun)*i),K=z-.397
   const X=x+f*u
   p.curve(X-.977*f,Y-.055,K,X-.223*f,Y+.132,K,X+.409*f,Y-.013,K,.061*r,mist,.976*fade,8,0,0,.274,14)
   p.curve(X-.071*f,Y-.112,K,X+.311*f,Y+.022,K,X+.618*f,Y-.043,K,.023*r,i%2?honey:mist,fade,2)
  }
 }
}
function mintLine(j,u,v){
 return j===0?honey:u<v-.193?white:verde
}
