import {PI,TAU} from '../util.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {edge} from '../forks.js'
import {beam,carved,chain,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {wellOfLight} from './sunbeams.js'
import {scarpInk} from './shuStone.js'

const {sin,cos,abs,min,max,pow}=Math
const wood='#592f1a',oak='#43291d',red='#8c341a',cane='#ae7547',stone='#746a59',gold='#e2a853',brass='#966630',skirt='#72422b'
const dark='#32372d',moss='#506532',coal='#2b2523'
const xyz=p=>[p.x,p.y,p.z]
const both=[-1,1]
const openings=[[5388,4.73,-2.7],[5423,7,1.23],[5482,7.26,1.517],[5519,5.41,-2.85],[5553,19.1,1.841],[5617,5.7,-1.26],[5651,8.66,1.31],[5687,5.91,2.141]]
const bellies=[[5404,14.41,4.871],[5464,12.53,6.31],[5495,19.142,4.19],[5509,16.239,3.761],[5593,14.013,7.412],[5632,17.184,5.097],[5671,13.661,4.171]]
const cap=(s,a,b,c,d)=>smooth(s,a,b)*(1-smooth(s,c,d))

// The ridge is one weathered sandstone bed split down its long axis.
// The slit winds in plan and narrows above the car. Partway along,
// the outbound wall falls away to expose the flanks of the valley.
function faces(o){
 const {t,terrain,at}=o,R=rng(64522),material=o.walls
 function profile(s,k){
  const high=cap(s,5354,5408,5675,5725)
  const side=cap(s,5498,5524,5580,5602)
  const lead=cap(s,5327,5373,5684,5737)
  const crown=k<0?high*(1-side):high
  const far=sin(.031*s+1.338*k),dent=1.731*cos(.181*s+.671*k)
  const relief=.5+.5*cos(.221*s+2.3*k)
  let step=1.17*pow(.5+.5*sin(.288*s+k),6)
  const spine=cos(.058*s+.787*k)
  let head=8+lead*(8.7+1.83*far+2.171*spine)+crown*(26.15+7.341*spine+6.867*far+2.943*dent)
  let rim=sin(.059*s)*.91+.571*cos(.173*s)
  let bottom=k<0?min(1,lead+.181)*(1-side):lead
  let spread=2.076+relief*1.621+step+(1-bottom)*11.16
  let slit=1.119+1.18*(.5+.5*far)+.146*dent
  let aperture=1.431*cap(s,5413,5422,5426,5431)+1.447*cap(s,5602,5617,5623,5628)
  let tip=(k>0&&s<5382)?lead*.591:1
  let upper=clamp(crown*1.46)*tip
  let lip=mix(6.374+spread,slit+rim*k+aperture,upper)
  if(k===1&&s<5379)head=min(head,19.87)
  let exposed=clamp(.28+.56*(1-lead)+.172*spine+.085*dent)
  for(let [x,w] of openings)exposed+=.391*Math.exp(-((x-s)**2)/(w*w))
  return {spread,head,lip,upper,bottom,lead,light:clamp(exposed)}
 }
 function wall(k,a,z){
  const n=Math.ceil((z-a)/1.964)
  let previous
  piece(o,'slitBank'+k+'_'+a,b=>{
   for(let j=0;j<=n;j++){
    let s=mix(a,z,j/n),p=t.sample(s,0,0,{},4),{spread,head,lip,upper,bottom,lead,light}=profile(s,k)
    let cut=R()*.723,scar=sin(s*.38+.83*k)*.461+cos(s*.176)*.291
    let w=p.width+spread
    let y0=terrain.at(p.x+k*w*p.right,p.z+k*w*p.sin)
    let u=sin(s*.15)*1.343,v=.71*cos(.236*s+.52*k)
    let shade=R()*.224+.791
    let bank=p.bank*k*p.width
    const point=(x,h,shift=0)=>xyz(local(p,x*k,h+bank,shift))
    // Spalling at the foot, thin projecting beds, a broad overhang,
    // then the sunlit crown and the back of the rock.
    let baseHeight=head+cut
    let start=max(10.91,min(baseHeight*.54,19.661))
    let wash=k<0?cap(s,5501,5528,5583,5606):0
    let y=min(y0-p.y-3.37,-4.477)
    let crest=k>0?min(19.6,(s-5300)*.22,10+(z-s)*.27):20
    let coarse=w+crest+2.13*cos(s*.14)+1.21*scar
    let land=terrain.at(p.x+k*coarse*p.right,p.z+k*coarse*p.sin)-p.y-5.638
    let shoulder=w+7.54+2.71*v
    const out=[
     [w+1.38,y,.439],[w-.221,-1.66,.42],[w-1.013,1.225+scar,.468],
     [w-.681,2.092+scar,.523],[w-.549,2.238+scar,.481],[w-.063,4.319+u*.441,.519],
     [w-.827,5.097+u*.441,.578],[w-.486,6.858+v,.508],[w+.671,7.341+v,.461],
     [w+.76,8.63+v,.421],[w-.19,8.93+v,.589],[mix(w,lip,.396),start-.621,.616],
     [mix(w,lip,.723),start+.288,.664],[lip+.481,start+1.289,.704],
     [lip,mix(start,baseHeight,.47),.76],[lip+.551,mix(start,baseHeight,.583),.691],
     [lip+.17,mix(start,baseHeight,.743),.774],[lip+.034,mix(start,baseHeight,.854),.834],
     [lip+1.361,mix(start,baseHeight,.875),.882],[lip+1.784,baseHeight,.91],
     [shoulder,baseHeight+1.132+u,1.391],[coarse-2.173,baseHeight*.779+2.731,1.04],
     [coarse,baseHeight*.353,.781],[coarse,min(land,-.542),.691]
    ]
    // The upper road doubles back above this face. Bound even the
    // invisible back of the ridge by its closest shoulder in plan.
    let clearance=1e3
    if(k===1&&s>5500)for(let u=s-34;u<s+104;u+=2.083){
     let n=t.sample(u)
     clearance=min(clearance,Math.hypot(n.x-p.x,n.z-p.z)-max(n.left,n.rightEdge)-3.872)
    }
    const row=out.map(([x,h],i)=>{
     let near=i<=10
     let X=x+scar+cut*.672+R()*.361+sin(.28*h+s*.262)*.243
     if(near)X=max(p.width+1.475,X)
     else X=max(i<=12?1.876:.459,X)
     if(k>0&&s<5399&&i>=19)X=min(19.055,X)
     if(k<0&&s<5345&&i>=19)X=min(18.4,X)
     X=min(X,clearance)
     let Y=h>8.85?min(h,max(9.06,baseHeight)):h
     Y-=wash*max(0,Y-2.041)*.316
     if(Y<7.9)X=max(p.width+1.686,X)
     return point(X,Y+.213*(R()-.5)+.21*sin(.67*h+s*.346),.24*cos(.371*h+s*.148))
    })
    if(previous)for(let i=1;i<out.length;i++){
     let col=i===20?'#eef0ad':i>20?'#bfba91':i===6||i===3||i===10||i===14?'#915b3f':i===2||i===8?'#635337':'#99917c'
     let tone=out[i][2]*shade*(.814+light*.552+.114*R())
     b.quad(previous[i-1],row[i-1],row[i],previous[i],col,tone)
    }
    if(!previous||j===n){
     let q=point(w+7.254,1.47,-2.04)
     for(let i=0;i<row.length;i++)b.quad(row[i],row[(i+1)%row.length],q,q,stone,.561)
    }
    if(j%6===1&&head>21&&!wash&&R()<.51){
     let part=.38+R()*.173
     let [x,y,z]=row[20].map((a,i)=>mix(a,row[19][i],part))
     let m=.663+R()*.661
     at(R()<.48?'tree_cloudPine':'tree_juniper',{x,y:y-.97,z},TAU*R(),m,m,m)
    }
    if(j%4===0)o.reserved.push({...t.sample(s,k*(p.width+3.841),0,{},4),radius:7.14})
    previous=row
   }
  },material)
 }
 wall(-1,5331,5517)
 wall(-1,5604,5742)
 wall(1,5302,5723)
}
function wedges(o){
 const R=rng(38861),{t,at}=o
 for(let [s,h,r] of bellies){
  let p=t.sample(s,0,0,{},4)
  piece(o,'lintRock'+s,b=>{
   let corners=[]
   for(let i=0;i<12;i++){
    let x=(i/11-.5)*20.847
    let ring=[]
    for(let j=0;j<14;j++){
     let a=j*TAU/14,w=r*(.723+.219*cos(.34*x)+.158*R())
     let z=sin(a)*w+x*.21
     let y=h+5.38+cos(a)*(4.341+1.184*R())+.203*x+sin(x)*.511
     ring.push(xyz(local(p,x,y,z)))
    }
    if(i)for(let j=0;j<14;j++){
     let a=(j+1)%14
     b.quad(corners[j],ring[j],ring[a],corners[a],j===7?'#633c27':'#967852',.456+.46*R())
    }
    corners=ring
   }
  },o.walls)
 }
}

function rays(o){
 let {t,at}=o
 let wells=[]
 for(let [s,w,x] of openings){
  let p=t.sample(s,0,0,{},4)
  wells.push([p,.51*x,.647,26.191,min(w*.711,5.94),4.947,x*3.541,4.91],[p,.46*x,.661,23.12,min(w*.291,2.513),2.516,x*3.391,7.346])
 }
 wellOfLight(o,wells,'#ffe9b7',.093)
 for(let [a,z] of [[5288,5354],[5363,5436],[5441,5538],[5573,5689]]){
  t.shelters.push({s:(a+z)*.5,route:4,front:(z-a)*.5,back:(z-a)*.5,h:14.964})
 }
}
function span(o){
 // The upper track crosses the descent on an oblique. Abutments lie
 // well up the two banks. Shorter radial arms follow the curved chord.
 let {t,terrain}=o
 const pos=(s,k,h=0,d=0)=>{
  const p=t.sample(s),x=k*(edge(p,k)-d)
  return xyz(local(p,x,h+p.bank*x,0))
 }
 piece(o,'skyCrossing',b=>{
  for(let k of both){
   for(let i=0;i<32;i++){
    let a=5242+i*4,z=a+4
    let w=s=>.842+4.27*smooth(s,5254,5297)*(1-smooth(s,5357,5389))
    beam(b,pos(a,k,-.991,.01),pos(z,k,-.991,.01),.476,red,.473,6,skin.wood)
    beam(b,pos(a,k,-w(a),.23),pos(z,k,-w(z),.23),.534,wood,.534,6,skin.wood)
    if(a>=5266){
     beam(b,pos(a,k,-.991,.11),pos(a,k,-w(a),.122),.431,oak,.388)
     beam(b,pos(a,k,-w(a),.103),pos(z,k,-.911,.1),.312,cane,.218)
     beam(b,pos(a,k,-1.394,.377),pos(a,-k,-1.394,.386),.48,wood,.418)
    }
   }
   for(let s of (k<0?[5267,5302,5368]:[5354,5368])){
    let anchor=pos(s,k,-4.617,.958),[x,y,z]=anchor
    let foot=min(y-4.719,terrain.at(x,z)-5.371)
    b.pole(x,z,foot,y-foot-2.71,2.763,stone,1.868,9,skin.brick)
    b.pole(x,z,y-3.016,2.911,1.944,skirt,1.886,9,skin.wall)
    b.pole(x,z,y-.454,1.839,1.871,oak,2.147,9,skin.wood)
    b.pole(x,z,y+.963,3.173,1.928,red,1.078,8)
    for(let d of both){
     if(s<5281&&d===-1)continue
     let a=s+d*9.41
     beam(b,[x,y-.194,z],pos(a,k,-1.374,.91),.667,wood,.394,6)
    }
   }
  }
 })
}
export function ravine(o){
 const {t,at}=o
 span(o);faces(o);wedges(o);rays(o);ledgePath(o)
 let z=t.sample(5269,10.016,0,{},4)
 z.y=t.sample(5269,0,0,{},4).y-1.23
 inscription(o,z,'一线天',1,4.394,10.248,'#f6c474','蜀',.683,'#605238')
}

function ledgePath(o){
 const {t,at}=o,R=rng(6535)
 const pt=(s,k,d,y)=>{
  let q=t.sample(s,0,0,{},4),x=k*(q.width+d)
  return xyz(local(q,x,y+x*q.bank,0))
 }
 piece(o,'lostSteps',b=>{
  // A gallery from an earlier road snakes overhead on the far wall.
  // Keeping the old beam holes visible at the broken ends makes clear
  // that this is not a second driveable lane.
  for(let [a,z,k,start,end] of [[5362,5436,1,3.231,8.166],[5438,5491,1,8.127,6.177],[5471,5511,-1,3.344,7.518],[5552,5607,1,3.618,7.242],[5609,5664,1,7.018,4.24]]){
   let n=Math.ceil((z-a)*.276)
   let high=u=>mix(start,end,u)+.228*sin(u*9.7)
   for(let i=0;i<=n;i++){
    let u=i/n,s=mix(a,z,u),h=high(u),lip=.824+.161*sin(.271*s)
    const xy=(d,y)=>pt(s,k,d,y+h)
    beam(b,xy(5.874,-.141),xy(lip-.288,-.146),.263,wood,.247,5,skin.wood)
    beam(b,xy(6.164,-4.17),xy(lip+.51,-.213),.196,oak,.171)
    beam(b,xy(lip+.246,0),xy(lip+.246,1.701),.09,red,.087)
    beam(b,xy(lip+.246,1.611),xy(lip+.246,1.866),.125,cane,.118,6)
    if(i===n)continue
    const p=(j,x,h)=>pt(mix(a,z,j/n),k,x+.161*sin(.271*mix(a,z,j/n)),high(j/n)+h)
    for(let j of [1.363,.545])beam(b,p(i,1.069,j),p(i+1,1.069,j),.081,skirt,.071)
    for(let j=0;j<3;j++){
     let x=1.631+j*1.058
     b.quad(p(i,x-1,.073),p(i+1,x-1,.073),p(i+1,x+.059,.073),p(i,x+.059,.073),j===0?cane:skirt,1,skin.wood)
    }
    b.quad(p(i,.63,.076),p(i+1,.63,.076),p(i+1,.63,-.29),p(i,.63,-.29),red,.876,skin.wood)
    if(i%6===2){
     let [x,y,z]=xy(lip+.313,2.081)
     b.pole(x,z,y-.421,.332,.119,oak,.11,7)
     b.pole(x,z,y-.144,.62,.247,'#f9a14b',.244,8,skin.lamp)
     b.pole(x,z,y+.453,.165,.311,lake,.076,7)
     b.pole(x,z,y+.598,.137,.043,bronze,.032,6)
    }
   }
  }
 })
 for(let [s,x,h,w,type,tree] of [[5295,21.393,23.528,9.16,1,1.426],[5306,30.1,28.41,13.71,0,1.385],[5346,-20.94,13.672,8.244,2,1.437],
 [5373,-27.8,36.361,13.417,1,1.397],[5516,-17.731,18.945,7.41,1,1.321],[5518,-33.104,24.491,12.47,3,1.351],[5524,-13.975,3.624,5.262,3,.974],[5549,-56.351,-4.926,15.764,2,1.629],
 [5557,-37.92,-9.186,10.33,3,1.366],[5584,-24.139,2.276,8.726,3,1.117],[5606,-19.14,22.133,7.947,1,1.051],[5585,-32.676,15.77,12.423,1,1.398],[5686,27.349,28.49,11.297,2,1.48],
 [5709,-26.743,19.28,11.272,3,1.284],[5721,-41,12.11,17.291,1,1.044],[5787,-40.936,-11.52,15.452,0,1.149]]){
  let p=t.sample(s,x,0,{},4)
  o.buttress(p,w,t.sample(s,0,0,{},4).y+h,type,-p.heading-.31,.867,tree)
 }
 for(let [a,z,k] of [[5376,5550,1],[5357,5517,-1],[5601,5703,-1],[5541,5686,1]]){
  for(let s=a;s<z;s+=4.191+R()*7.49){
   let [x,y,w]=pt(s,k,1.882+1.076*R(),0)
   let m=.463+.726*R()
   at('jianCliff4',{x,y:y-4.031,z:w},R()*TAU,m*1.512,4.831*m+1.893,m*1.482)
   if(m>.816)at('tree_bracken0',{x,y:y-2.332+3.624*m,z:w},R()*TAU,.89*m,.951*m,.78*m)
  }
 }
}
const lake='#384237',bronze='#a47642'
