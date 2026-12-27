import {strokeRow,cursor} from './ricePath.js'
import {ivory,ink,washes,gold,honey,cinnabar} from './paper.js'
import {clamp,smooth,mod,mix} from '../data.js'
const {min,max,abs,sin,cos,PI,ceil}=Math
const mineral=[[.366,.837,.733],[.964,.581,.253],[.958,.838,.584],[.429,.652,.963],[.859,.296,.224]]
const deep=[.048,.195,.227],streamInk=[.194,.647,.539]
const rice=[.921,.835,.637]
const rows=[]
const tray={x:0,route:0,s:0}
function rowAt(p,q,t,d,f){
 const h=strokeRow(q,d,f)
 tray.s=q.s+d/q.k;tray.x=h.x;tray.route=q.route
 const a=t.sample(tray.s,tray.x,0,p.frame,tray.route)
 h.dx=a.right;h.dz=a.sin;h.pitch=a.pitch;h.bank=a.bank
 h.px=a.x;h.py=a.y+h.h+.069;h.pz=a.z
 h.arch=q.span&&d>=q.span.lo-1&&d<q.span.hi+1
 h.cut=a.gap||false
 return h
}
function move(p,f){
 p.px=f.px;p.py=f.py;p.pz=f.pz;p.c=f.dx;p.s=f.dz;p.bank=f.bank;p.pitch=f.pitch
}
// 稳定的里程桩让细丝留在原来的纸面上。滑动视点只改变裁剪窗。
function lay(p,q,t,lo,hi,at,here,fx,low,reverse,hood,focus){
 const b=q.span,pier=b&&b.p
 const flat=q.id===53,roll=q.id===83,nacre=q.id===58
 const style=roll?15:nacre?16:flat?18:17
 const [black,blue,mid,white,ochre,bright]=washes[q.id]
 const span=low?3.154:1.713,begin=span*Math.floor(lo/span),frame=q.age
 const dist=frame*(flat?274:221)+3
 const life=q.occupied?1:1-smooth(q.age,q.life-.787,q.life)
 const n=ceil((hi-begin)/span)
 let count=0
 for(let i=0;i<=n;i++){
  const d=min(q.reach,begin+i*span)
  if(d>dist+3)break
  const f=rowAt(p,q,t,d,rows[count]??={})
  const kick=smooth(dist-d,-2,10)
  const near=abs(at-d),alpha=smooth(d,0,12)*(1-smooth(d,q.reach-11,q.reach))
  const wet=clamp(1-(dist-d)/29)
  const arch=f.arch
  const m=arch&&!pier&&!here&&at>b.lo+2&&at<b.hi-2?1-smooth(near,6,27):0
  f.al=life*kick*alpha*(arch?1:focus?.729:.422)*(1-.975*m)
  f.wet=wet;f.w*=.681+.319*kick
  f.fog=1-smooth(near,78,130)
  f.halt=f.cut&&!arch||f.al<.015||f.fog<.001
  count++
  if(d>=q.reach)break
 }
 if(count<2)return
 p.at(t,q,q.id);p.al=1
 function strip(pass,side){
  let first=true
  for(let i=0;i<count;i++){
   const v=rows[i]
   if(v.halt){first=true;continue}
   move(p,v)
   const u=v.d,fade=v.fog*v.al,w=v.w,arch=v.arch
   const pulse=.5+.5*sin(u*.231-q.age*7.71+side)
   const sep=side*(.947+.024*sin(u*.214+side)*(!arch||flat?1:.21))
   const h=v.wet*.076
   if(!pass){
    p.edge(0,h,0,w,0,0,white,fade*(arch?.981:flat?.661:.738),u+q.seq*.489,style,first)
   }else if(pass===1){
    const y=arch?.113:.029
    p.edge(w*sep,y+h,0,arch?.107:.126+.06*pulse,.029,0,flat?black:roll?deep:blue,fade*.921,u*.112,0,first)
   }else if(pass===2){
    p.edge(w*(sep*.982),h+(arch?.147:.039),0,.031+.029*pulse,arch?.031:.017,0,flat?white:arch?honey:gold,fade*(.793+.291*pulse),u*.136,2,first)
   }else if(pass===3){
    const k=.038+.114*v.wet+.026*pulse
    const x=w*side*(.834+.061*sin(u*.272+side)+.027*cos(u*.507))
    p.edge(x,h+.04,0,k,.012,0,flat?ivory:bright,fade*(.29+.594*pulse),u*.257,12,first)
   }else if(pass===4){
    if(!arch){first=true;continue}
    p.edge(w*.972*side,-.166,0,-side*.066,.297,0,black,.963*fade,u*.173,1,first)
   }
   first=false
  }
 }
 strip(0,0)
 for(let k=-1;k<2;k+=2){
  if(!low||b)strip(1,k)
  strip(2,k)
  if(!low)strip(3,k)
  if(b)strip(4,k)
 }
 if(!fx||low&&!b)return
 // 最前方的卷轴、细粒和飞白。画面中心只留可行驶的素面，不在车前立字。
 for(let i=0;i<count;i++){
  const v=rows[i]
  if(v.halt||v.al<.11)continue
  const d=v.d,side=i%2?1:-1
  const index=Math.floor((d+.001)/span)
  move(p,v)
  if(!low&&roll&&index%7===0&&!v.arch){
   const k=Math.floor(index/7)%4
   p.glyph(0,.063,.1,8+k,1.404,k===2?cinnabar:deep,.681*v.al,1)
  }
  if(v.arch&&index%2===0&&abs(d-at)<68){
   for(let s=-1;s<2;s+=2){
    const x=v.w*s*.957,h=nacre?.312:roll?.269:.436,z=sin(index*.283)*.162
    const goldleaf=nacre?mineral[abs(index)%5]:honey
    if(nacre){
     const spin=.129*sin(d+frame*3.6)
     p.oval(x,h*.769,0,.162,.204,blue,.872*v.al,s*.43+spin,.14,1,5)
     p.oval(x,h,z,.122,.167,goldleaf,.944*v.al,s*.31+spin,.12,10,5)
     if(!low)p.curve(x-.117,h-.057,z,x-.01,h+.152,z-.02,x+.091,h+.129,z-.071,.023,ivory,v.al,2)
    }else if(roll){
     const hh=h*(.941+.472*sin(d*7.117))
     p.oval(x,hh*.369,0,.142,.121,deep,.94*v.al,s*.38,.141,0,5)
     p.curve(x+s*.051,.117,z,x+s*.237,hh+.32,1.13,x+s*.047,.139,2.71,.071,streamInk,.829*v.al,12,0,.433,.024,6)
     if(!low)p.curve(x+s*.203,.134,z,x-s*.172,hh+.131,.89,x+s*.013,.154,1.61,.035,goldleaf,.903*v.al,2,0,.037,.224,7)
    }else{
     p.curve(x,0,z,x,.23,z,x,h+.064,z,.149,blue,.946*v.al,1,0,1,.833,3)
     p.oval(x,h+.089,z,.146,.089,honey,v.al,0,.352,10,6)
     if(!low){
      p.curve(x,h,z,x-s*.053,h-.102,1.72,x,h,3.42,.067,white,v.al,1,0,1,1,6)
      p.curve(x,.102,0,x,.47,1.7,x,.102,3.38,.034,ochre,.906*v.al,2,0,1,1,7)
     }
    }
   }
  }
  if(low||abs(d-at)>65)continue
  for(let j=0;j<(v.wet>.16?4:1);j++){
   const s=(index+j)%2?1:-1,t=mod(frame*(.974+.017*(index%7))+.3283*j+index*.403+q.seq*.167,1)
   const f=sin(PI*t)
   const x=s*(v.w*(.69+.256*t+.063*cos((index+j)*1.119))+.243*sin(t*6.1+index))
   const width=.033+.059*v.wet+.033*(index%4===1)
   const y=.016+f*(.194+.158*sin(index+q.seq)+v.wet*(j*.315+.329))
   const z=-t*1.211+.508*j
   const dye=nacre?mineral[(index+j)%5]:index%3===1?black:index%5<2?ivory:bright
   p.oval(x,y,z,width*.867,width*1.792,dye,f*v.al,.327*sin(index+t*2.8),t*1.09,13,5)
   if(j===0&&(v.wet>.17||index%7===2)){
    p.curve(x+s*.406,.028,z-.853,x+s*.351,.12+.33*f,z-.346,x,y,z,.044+v.wet*.076,side>0?honey:white,.874*f*v.al,12,0,.017,.1,6)
   }
  }
 }
 if(low||!roll||dist>q.reach+4||dist<lo||dist>hi-1||dist-at<7.47)return
 const tip=rowAt(p,q,t,dist,rows[count]??={})
 move(p,tip)
 for(let s=-1;s<2;s+=2){
  const edge=tip.w*s
  p.curve(0,.139,0,edge*.51,.213,.039,edge*1.017,.159,0,.239,rice,.95,1,0,1,1,7)
  p.curve(.03,.293,0,edge*.51,.34,.039,edge*.991,.305,0,.061,honey,.93,2,0,1,1,7)
  p.curve(edge,.15,0,edge*1.071,.168,0,edge*1.137,.169,0,.211,black,.99,1,0,1,1,5)
 }
}
export function paintRoads(p,r,hood,rear,settings,crowded){
 const list=r.duel?.ways
 if(!list?.length)return
 const a=r.me,low=!settings.fx||settings.quality===0
 const mine=a.folio?.way
 for(let band=0;band<2;band++){
  for(let q of list){
   const isMe=q.owner===a.slot,ride=mine===q,focus=ride||isMe&&!mine
   if(+focus!==band)continue
   if(q.route!==a.route&&r.actors[q.owner].route!==a.route)continue
   const d=cursor(q,a.s)
   const lo=max(0,d-(rear?102:23)),hi=min(q.reach,d+(rear?37:134))
   if(hi<=lo||d>q.reach+21&&!rear||q.age<=0)continue
   if(!focus&&crowded&&!q.span&&list.length>2)continue
   p.low=low||!focus&&(crowded||list.length>=3)
   lay(p,q,r.map,lo,hi,d,ride,settings.fx,p.low,rear,hood,focus)
  }
 }
}

