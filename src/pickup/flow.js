import {clamp,smooth,mix,rng} from '../data.js'
import {PI,TAU} from '../util.js'
import {ink,gold,honey,milk,ivory,cinnabar,sides,rgb} from '../contest/paper.js'
import {bud} from '../contest/ornament.js'
const {min,max,abs,cos,sin,sqrt}=Math
export const azure=rgb('#285473'),lake=rgb('#34b9a4'),reed=rgb('#8bdeba'),cyan=rgb('#cbffeb'),dark=rgb('#0c454d')
export const lilac=rgb('#b5afe4'),night=rgb('#464065'),violet=rgb('#8176b2')
const brass=rgb('#fcb343'),bronze=rgb('#773718'),ochre=rgb('#c9782e')
const rand=rng(109524)
const hairs=Array.from({length:80},(_,j)=>({
 u:rand(),v:rand(),f:rand(),turn:rand()*TAU,color:j%5
}))
// Wet and dry strokes wind on the same centreline. The stroke ends
// under its own turn, so its eye stays open even in the far camera.
export function cloudHead(p,k,x,y,z,d,theta,base,edge,inside,slant=0){
 const l=cos(theta),m=sin(theta),n=p.low?13:26
 for(let j=p.low?1:0;j<3;j++){
  for(let i=0;i<=n;i++){
   const t=i/n,q=4.312+t*7.96,r=d*(1.034-.918*t),u=r*cos(q),v=r*sin(q)*.751
   const w=d*(.055+sin(PI*t**.71)**.72)*(j===0?.368:j===1?.261:.063)
   let dx=l*cos(q)-m*sin(q),dy=m*cos(q)+l*sin(q),under=j===2?.137*d:0
   const col=j===0?inside:j===1?base:edge
   p.edge(x+k*(l*u-m*v+dx*under),y+m*u+l*v+dy*under,z+slant*v-.014*j,k*dx*w,dy*w,.018*d,col,
    (j?.952:.817)*smooth(t,0,.147),t*1.874,j===0?0:j===2?2:1,!i)
  }
 }
}
// A silk ribbon changes from edge-on to face-on, catching thin
// flecks of gold while the shaded face carries the granular wash.
export function silkWake(p,k,base,shade,edge,age,wide,len,phase,height,offset=0,swirl=.72){
 const n=p.low?13:25
 for(let j=p.low?1:0;j<(p.low?3:5);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,tw=phase+u*6.93-6.47*age
   const grip=sin(u*PI)**.796,edgeTurn=cos(tw+.47*phase)
   const x=1.074+offset+.618*smooth(u,.06,.534)+.519*u*u+.17*swirl*sin(tw)
   const y=.369+.19*cos(tw-.38)*swirl+height*grip+.239*u
   const z=1.988-len*u
   const axis=sin(tw*.747),f=.644+.344*edgeTurn
   const a=.041+grip*(.83+.176*cos(tw*2))
   const width=a*wide*(j===1?1:j===0?1.59:j===2?.139:j===3?.08:.251)
   const d=j<2?0:j===2?.738:j===3?-.776:.124
   const q=d*wide*a*(1+.24*cos(2.71*tw)),c=j===0?shade:j===1?base:j===2?edge:j===3?honey:ivory
   p.edge(k*(x+axis*q),y+q*f,z-j*.011,k*width*axis,width*f,width*.17,c,
    grip**.49*(j===0?.669:j===1?.861:j===4?.341:.908),u*1.671,j===0?0:j===1?1:j===4?3:2,!i)
  }
 }
}
export function swallows(p,age){
 const open=smooth(age,0,.247),main=1-smooth(age,.37,.92)
 for(let k of sides){
  silkWake(p,k,lake,dark,cyan,age,.183+.086*main,6.761,.574*k,.477+.188*main,.01)
  silkWake(p,k,reed,azure,ivory,age,.067,7.46,1.989*k,.189,.276,1.62)
  if(!p.low){
   silkWake(p,k,cyan,dark,reed,age,.038,6.94,1.64+.342*k,.718,.24,1.258)
   let f=age*5.732
   cloudHead(p,k,k*(1.984+.11*cos(f)),1.079+.307*main,-1.814,.349+.173*main,.01+.131*cos(f),lake,cyan,dark,-.7)
   p.curve(k*1.537,.576,-2.013,k*2.083,1.15,-1.808,k*2.732,1.28,-.573,.041,honey,.81,2)
  }
  for(let i=0;i<(p.low?6:18);i++){
   let {u,v,f,turn}=hairs[i+(k>0?18:0)]
   const m=(u+age*(1.58+.904*v))%1,rise=sin(PI*m)
   const x=k*(.87+.7*f+1.034*m),y=.187+.59*v+.741*f*rise
   let z=1.196-6.19*m,d=.14+.61*f
   const C=i%4===0?honey:i%3?cyan:reed
   p.curve(x-k*.064,y-.059,z+.272,x,y,z,x+k*.23,y+.071*cos(m*3.32+turn),z-d,.007+.021*v,C,rise,2,2,.018,.763,4)
   if(i%5===0)p.oval(x,y,z,.036,.059,ivory,rise,.42,0,1,5)
  }
  if(main>.04)for(let j=0;j<2;j++){
   const m=(age*1.9+j*.48)%1
   const w=1.38+m*2.35
   p.ring(0,.078,.16,w,w*1.415,.146*(1-m),j?ivory:cyan,.836*main,PI/2,0,k>0?-.94:PI-.94,2.096,j?2:0,22,true)
  }
 }
}
export function cloudChariot(p,t,descend=0){
 for(const k of sides){
  const x=k*(1.592+.093*cos(6.54*t+k)),y=.207+.079*sin(5.31*t+k)
  silkWake(p,k,lilac,night,ivory,t,.223,5.42,k*.936,.159,.042,1.167)
  for(let j=0;j<(p.low?2:4);j++){
   const u=(t*.843+.272*j)%1,w=.306+.541*sin(PI*u),z=1.495-4.74*u
   const x0=x+k*(.137+.166*j+.14*cos(j*2.413+t*3.61))
   const y0=y+.106*j+.14*sin(t*6.13+j*5.26)+.416*descend
   p.curve(x*.544,y-.24,z+.899,x*1.14,y0-.639,z+.315,x0,y0-.592*w,z,.238*w,night,.733,0)
   p.curve(x*.666,y-.19,z+.833,x*1.29,y0-.532,z+.18,x0,y0-.633*w,z,.176*w,lilac,.883,1)
   const alpha=p.al;p.al*=sin(PI*u)**.72
   cloudHead(p,k,x0,y0,z,w*.694,.158*sin(j+t*3.167),j%2?lilac:violet,ivory,night,.513)
   if(!p.low)cloudHead(p,-k,x0+k*w*.437,y0+.271*w,z-.024,w*.31,.243,lilac,honey,night,.083)
   p.al=alpha
  }
  for(let i=0;i<(p.low?6:18);i++){
   let {u,v,f}=hairs[i]
   const m=(u+t*(1.34+.661*v))%1,s=sin(PI*m)
   const X=x+k*(1.231*m+f),Y=.43+.728*v-.939*m,Z=.14-m*3.2
   p.oval(X,Y,Z,.025+.091*f,.016+.033*v,i%3?honey:milk,s,-k*(.416+.744*m),1.32*v,2,5)
  }
 }
}
export function arrival(p,t,land){
 const f=1-(1-t)**2.73
 for(let j=0;j<3;j++){
  let rx=1.342+(f-.123*j)*(land?3.615:2.389)
  p.ring(0,.082+.063*j,0,rx,rx*1.29,.148, j===0?night:j===1?ivory:lilac,1-t,PI/2,0,2.341*j+1.45*t,5.918,j===0?0:2,23,true)
 }
 for(let k of sides)for(let j=0;j<3;j++){
  const d=.246+.54*f
  cloudHead(p,k,k*(1.08+f*(1.71+.28*j)),.206+sin(PI*t)*(.67+j*.397),j*1.737-2,d,.157*t,lilac,ivory,night,.071)
 }
}

export function bell(p,t,lifetime=1,parry=false){
 const hit=1-smooth(t,.014,.532),open=smooth(t,-.097,.276)
 const old=p.al,hot=sin(t*PI*4.236)*hit
 const h=1.871*open+.144*hot+.049*cos(t*4.735)
 const W=(u)=>1.173+.748*(1-u)**2+.156*(1-u)**13+hit*.253+.036*cos(t*7.378)
 const ring=(u,w,c,al=1,style=2)=>{
  let radius=W(u)
  p.ring(0,.211+h*u,0,radius,1.44*radius,w,c,al,PI/2,0,.169*t,TAU,style,p.low?27:49)
 }
 // Fine raised cloud-and-thunder stitch around the mouth of the bell.
 ring(0,.106,bronze,.822,1);ring(.012,.048,honey,.911);ring(.091,.02,brass)
 ring(.994,.058,ochre,.764,1);ring(.981,.027,ivory,.871)
 for(let i=0;i<12;i++){
  let a=TAU*i/12+.112*t,front=(1+sin(a))*.5
  p.al=old*(.458+.433*front+.183*hit)
  const px=(v,u)=>[cos(a+v)*W(u),.214+h*u,sin(a+v)*W(u)*1.44]
  const strength=1+2.41*hit
  for(let j=0;j<=(p.low?0:1);j++)for(let m=0;m<=9;m++){
   const u=m/9,w=sin(PI*u)**.83
   let d=j?.024:.117
   const [x,y,z]=px(0,u)
   p.edge(x,y,z,-d*sin(a)*w,.002,d*cos(a)*w*1.39,j?honey:ochre,j?.93:.548,u,j?2:3,!m)
  }
  if(p.low)continue
  const band=[]
  for(let m of [[0,.29],[.045,.214],[.091,.214],[.154,.269],[.154,.347],[.091,.347],[.091,.296],[.239,.293],[.261,.414],[.285,.294],[.431,.296],[.43,.353],[.367,.353],[.367,.269],[.433,.212],[.473,.212],[.524,.29]]){
   let q=px(...m)
   band.push([...q,.021*strength])
  }
  p.path(band,gold,.865,2)
  for(let j=0;j<3;j++){
   const u=.51+j*.159
   let [x,y,z]=px(.261,u)
   const angle=t*3.72+a*2+j*.554
   let f=.117+.839*(.5+.5*cos(angle))
   p.oval(x,y,z,.037,.071,j===0?honey:gold,.878,.072,.37,2,5)
   p.oval(x,y,z,.114,.152,ivory,.317*f,.071,.28,3,6)
  }
 }
 p.al=old
 for(let k of sides){
  let offset=k===1?-.421:PI-.421
  p.ring(0,.087,0,2.217,3.067,.114,brass,.806,PI/2,0,offset+.781*t,2.872,0,18,true)
  p.ring(0,.117,0,2.292,3.128,.036,ivory,.898,PI/2,0,offset+.781*t,2.837,2,18,true)
  for(let j=0;j<(p.low?6:13);j++){
   let {u,v,f}=hairs[j+7]
   let m=(t*(.743+v*.723)+u)%1,a=4.15*m+v*5.661
   let x=k*(1.117+.946*v+.346*sin(a)),z=1.717*cos(a),y=.169+m*2.26
   p.oval(x,y,z,.036*f+.018,.069+.129*v,j%3?gold:ivory,sin(PI*m),.137* k,.48,2,4)
  }
 }
 if(hit>.02){
  let radius=2.016+3.479*(1-hit)
  p.ring(0,.331,0,radius,1.077*radius,.194*hit,honey,.783*hit,PI/2,0,0,TAU,0,36)
 }
}

