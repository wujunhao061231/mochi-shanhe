import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {sides,ink,cinnabar,gold,honey,ivory,milk} from './paper.js'
import {bud,slip,tassel,petal,totem,ribbon} from './ornament.js'
import {rise,glint,light,curl,droplet,envelope,sparkDust} from './filaments.js'
import {landAt} from './skytime.js'
import {margins} from './tracery.js'
const {PI,sin,cos,abs,max,min,sqrt}=Math
const floor=PI*.5
const night=[.108,.134,.304],glacier=[.516,.886,.975],lilac=[.709,.67,.991],peach=[.975,.593,.474]
const garnet=[.628,.049,.063],jet=[.099,.109,.153],jadeWhite=[.811,.967,.845],jadeGreen=[.412,.819,.576]
// A star's position is fixed as soon as the brush comes down. Change
// the mineral veins, not the dimensions of the two escape lanes.
function geode(p,x,y,z,r,t,heat,full=false){
 const [dark,deep,mid,pale,rim]=p.w
 const angle=t*.573
 p.oval(x,y,z,r,r*.971,dark,.984,angle,.193,7,16)
 p.ring(x,y,z-.037,r*.949,r*.923,r*.107,mid,.942,.497,angle,0,TAU,10,19)
 p.ring(x,y,z-.067,r*.938,r*.911,r*.028,honey,.974,.398,angle,t*1.746,4.721,2,15,true)
 const count=full?11:7
 for(let j=0;j<count;j++){
  const theta=j*2.399+angle,a=(.271+.533*(j%4)/3)*r
  let dx=x+cos(theta)*a,dy=y+.814*sin(theta)*a
  const size=(.081+.042*(j%3))*r
  p.oval(dx,dy,z-.146*r,size*1.257,size*1.091,j%2?lilac:glacier,.837,theta,.218,10,7)
  p.oval(dx,dy,z-.218*r,size*.691,size*.656,j%3?deep:night,.962,theta,.219,7,6)
  if(!p.low&&j%2)glint(p,dx+.032*r,dy+.021*r,z-.273*r,.18*r,ivory,.413+.543*heat,theta)
 }
}
export function stars(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0
 const anticipate=t<=landAt?clamp(t/landAt):0
 const explode=envelope(t-landAt,-.067,.011,.059,.755)
 const g=rise(t,0,.268),f=1-smooth(t-landAt,.058,1.199)
 const old=p.al
 for(let k of sides){
  const x=k*(1.474+.331*g+.193*explode),y=.787+.12*cos(t*3.183+k),z=-1.824
  const spin=ph+t*2.419+k*1.316,h=.414+.257*anticipate
  p.al=old*(.573+.427*f)
  const r=max(.001,.641*g)
  // A tapered porcelain cup. The scattered stars live in the glaze.
  for(let i=0;i<=9;i++){
   const u=i/9,d=(.419+.617*sqrt(u))*r
   p.edge(x,y-.273+u*.463,z-.093*u,d,.047*sin(PI*u),0,i===9?mid:deep,.979,u,10,i===0)
  }
  p.oval(x,y+.163,z-.107,r,r*.397,night,.992,.023,.386,7,11)
  p.ring(x,y+.19,z-.134,r,r*.416,.036,gold,.986,.348,.027,0,TAU,6,17)
  p.ring(x,y-.289,z-.04,r*.491,r*.131,.031,mid,.969,.116,0,0,TAU,10,14)
  if(!p.low)for(let j=0;j<7;j++){
   let dx=(j-3)*.219*r,dy=y-.079+.183*(dx/r)**2
   const size=(.071+.018*cos(j*2.13))*r
   p.ring(x+dx,dy,z-.141,size*1.14,size,.014,j%2?glacier:lilac,.913,.029,.329*j,0,TAU,10,9)
  }
  const starY=y+.36+h*f+.381*explode
  if(f>.031)geode(p,x,starY,z,.261*g*f,spin,anticipate)
  for(let j=0;j<(p.low?3:9);j++){
   const u=(t*(1.218+.081*(j%3))+.19*j+ph)%1
   const th=spin+TAU*u+j
   const rad=r*(.351+.71*sin(PI*u))+.433*explode
   const px=x+cos(th)*rad,py=y+.127+u*(.47+h*f)+.193*explode,pz=z+.664*sin(th)
   const w=.069+.043*cos(j*1.84)**2
   p.curve(x,y+.194,z,px+.329*k*u,py-.181,pz-.312,px,py,pz,.029,j%2?lilac:glacier,sin(PI*u)*f,2)
   glint(p,px,py,pz,w*(1+.43*f),j%2?honey:glacier,sin(PI*u),th)
  }
 }
 p.al=old
}
export function starfall(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.inkTail?.phase||0
 const u=clamp(t/m.wait),age=t-m.wait,v=rise(age,0,.524),fall=age<0
 const heat=1-smooth(abs(age),.019,.441)
 margins(p,m,cinnabar,honey,true)
 const w=m.w,l=m.len
 // Broken pool along the full length, brightening toward contact.
 for(let j=0;j<=12;j++){
  const f=j/12,r=w*(.876+.056*sin(f*22.414))
  p.edge(0,.092,(f*2-1)*l,r,0,0,j%2?night:deep,.299+.183*heat,f*2.33,0,j===0)
 }
 p.ring(0,.117,0,w*.983,l*.943,.143,cinnabar,.974,floor,0,0,TAU,0,26)
 p.ring(0,.149,0,w*.918,l*.884,.061,honey,.991,floor,0,0,TAU,2,24)
 if(fall){
  const h=11.156*(1-u*u)
  const r=.961+.221*heat
  const g=w*(1-.714*u)
  p.ring(0,.188,0,g,g,.111,gold,.984,floor,0,t*4.613,5.984,2,19,true)
  p.oval(0,.143,0,g,g,dark,.633,0,floor,9,13)
  for(let i=0;i<(p.low?4:9);i++){
   const q=i*2.4+t*4.712+ph,dx=cos(q),dz=sin(q)
   p.curve(.263*dx,h+.74,.241*dz,dx*1.168,h+2.78,dz*1.168,cos(q-1.76)*1.81,h+6.83,sin(q-1.76)*1.82,
    i%2?.178:.078,i%2?glacier:lilac,.859,i%2?7:2)
  }
  light(p,0,h+.784,0,2.431,glacier,.533+.37*heat)
  geode(p,0,h+.77,0,r,ph+t*5.333,u,true)
  glint(p,-.371,h+1.319,-.881,.831,honey,.87,-.147)
 }else{
  const r=1.319+v*.881
  light(p,0,.713,0,r*1.33,ivory,.918*heat,.091,.687)
  for(let j=0;j<3;j++){
   const f=rise(age,.054*j,.413),th=t*.69+j*1.39
   p.ring(0,.189+j*.139,0,f*w,f*l,(.129+.061*j)*(1-f*.77),j===0?glacier:j===1?gold:ivory,.964,
    floor-.037*j,.032*j,th,5.933,7,21,true)
  }
  for(let j=0;j<(p.low?7:24);j++){
   const angle=j*2.39996+ph,q=clamp(age*(2.171+.46*sin(3.69*j)))
   const f=q*(2-q),h=.193+(1.01+.729*sin(2.74*j))*sin(PI*q)
   const x=w*cos(angle)*f,z=l*sin(angle)*f
   p.curve(x*.381,.139,z*.381,x*.816,h+.386,z*.816,x,h,z,.079,j%2?mid:glacier,1-q,2,0,.08,.58,7)
   droplet(p,x,h,z,.079,-cos(angle)*PI*q,1.669,j%3?lilac:honey,1-q)
  }
 }
}

// 桐弦流泉. Seven strings are attached to the moving bridge. A small
// pulse runs out to each peg then reflects, losing its higher harmonics.
// The ride signal and the sound blade share the actual pluck index.
export function strings(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0,n=b.count
 const rise0=rise(t,.009,.342),pluck=(n===7?.65:.389)-(b.glow||0)
 const accord=n===7?1-smooth(pluck,.218,.636):0
 const count=p.low?10:22
 for(let k of sides){
  const x=k*(1.106+1.449*rise0+.152*sin(ph+t*1.76+k))
  const pos=x+k*.336
  const z=-1.814+.084*cos(t*4.856+k)
  p.curve(x,.361,z-.416,x+.39*k,1.021,z-.18,pos,1.826,z+.387,.097,deep,.959,7,0,.431,.546,10)
  p.curve(x,.317,z-.471,x+.387*k,1.046,z-.229,pos,1.87,z+.291,.026,rim,.997,6,0,.131,.263)
  curl(p,pos,1.766,z+.21,.169,.211,k,-1.873,6.603,.034,gold,.943,6,17)
  for(let j=0;j<7;j++){
   const angle=j*.136
   const tone=j<n?honey:pale
   const active=j===n-1&&n>0?1-smooth(pluck,.061,.396):accord
   const h=.392+.177*j
   const end=x+k*.36*sin(angle*1.674)
   const base=cos(t*1.818+j*.171+k*.614)*.042,z0=z-.481+.113*j
   for(let i=0;i<=count;i++){
    const u=i/count,v=1-u
    const wave=sin(u*PI)*(.169*sin(pluck*64+u*4.493+j)+.041*sin(pluck*89-u*8.11))
    const y=mix(.723*h,h+.213,u)+wave*active+base*sin(u*PI)
    const half=(.024-.0014*j+.017*active)*(.746+.254*sin(u*PI))
    p.edge(mix(.512*k,end,u),y,z0-.396*sin(PI*u),0,half,half*.571,
     active>.291?ivory:tone,(j<n?.964:.694)*(1-v*.347),u,2,!i)
   }
   p.oval(end,h+.213,z0-.036,.061,.054,j<n?gold:mid,.964,k*.178,.271,6,8)
   if(active>.019)for(let f=0;f<=(p.low?0:1);f++){
    const u=clamp((pluck-.049*f)*4.176)
    glint(p,mix(.541*k,end,u),mix(h*.723,h+.213,u),z0-.386*sin(u*PI),.274+.113*accord,honey,active,k*.239)
   }
  }
  if(!p.low){
   tassel(p,pos,1.846,z+.267,.452,t,mid)
   for(let j=0;j<6;j++){
    const u=(t*1.49+j*.164+.043*ph)%1
    sparkDust(p,j,k*1.429,.318,z-.549,u,.418+.173*j,.213+.093*j,j%2?honey:pale,.54+.419*accord,k)
   }
  }
 }
}
export function chord(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const n=m.power>1?7:2,w=m.width,ph=p.inkTail?.phase||0
 const steps=p.low?12:24
 for(let j=0;j<n;j++){
  const v=j/(n-1),z=-v*2.19
  for(let i=0;i<=steps;i++){
   const u=i/steps,q=2*u-1
   const y=.261+.84*v+.665*(1-q*q)+.14*sin(t*19.81+q*7.831+j+ph)*sin(PI*u)
   const tip=.221*q*q-.191*cos(q*4.45+t*2.84+j*.27)
   const r=.054+.073*sin(u*PI)
   p.edge(q*w,y,z-1.617*tip,0,r*.636,r,j%2?deep:mid,.916,2*u,7,i===0)
  }
  const h=.341+.92*v
  p.curve(-w,h,z-.297,.1,h+1.188,z+.176,w,h,z-.271,.034,j%2?gold:ivory,.964,2,0,.344,.319,steps)
  if(!p.low){
   const u=sin(t*9.14+j*2.64+ph)
   glint(p,u*w,h+.697*(1-u*u),z-.17,.17+.262*(1-abs(u)),honey,.891,.217)
  }
 }
 for(let k of sides)p.curve(k*w*.847,.129,-1.71,k*w*1.072,.357,.391,k*w,.968,-.131,.183,rim,.917,0)
}
// 剪纸. The two halves close about one pivot. Folded red paper opens
// one layer later, leaving negative spaces between the petals.
function cutFlower(p,x,y,z,r,th,c,turn){
 const [dark,deep,mid,pale,rim]=p.w
 const count=p.low?5:7
 for(let j=0;j<count;j++){
  const a=th+TAU*j/count
  let dx=cos(a)*r,dy=sin(a)*r
  p.path([[x,y,z,.073*r],[x+.631*dx,y+.631*dy,z-.036,.267*r],[x+dx,y+dy,z,.044*r]],c,.967,11)
  if(!p.low){
   p.oval(x+.631*dx,y+.631*dy,z-.071,.149*r,.056*r,j%2?ivory:rim,.997,a,.16,1,5)
   p.curve(x+.34*dx,y+.34*dy,z-.056,x+.419*dx-dy*.214,y+.416*dy+dx*.214,z-.091,x+.864*dx,y+.853*dy,z-.043,.023*r,pale,.992,2,0,.291,.051,6)
  }
 }
 p.ring(x,y,z-.13,.169*r,.168*r,.036*r,honey,.986,.231,0,0,TAU,2,11)
 p.oval(x,y,z-.17,.096*r,.121*r,ivory,.968,turn,.187,7,6)
}
export function scissors(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,n=b.count,age=.65-(b.glow||0),ph=p.pose?.phase||0
 if(n===2&&age>.648)return
 const closing=envelope(age,-.014,.136,.223,.617)
 const burst=envelope(age,.068,.249,.376,.647)
 const v=rise(t,0,.213)
 for(let k of sides){
  const x=k*(1.664+.249*burst),y=1.127+.136*cos(t*3.21+ph+k),z=-1.836
  const lean=k===b.previous
  const d=lean?1:.734
  const open=.166+.341*(1-closing)
  p.al=old*(n===2?1-smooth(age,.271,.647):lean?1:.869)
  for(let j of sides){
   const angle=open*k*j
   const ux=k*cos(angle)*v,uy=k*sin(angle)*v
   const tipX=x+ux*d*1.153,tipY=y+uy*d*1.153,zz=z+.07*j
   p.path([[x-ux*.297,y-uy*.297,zz,.066],[x,y,zz,.063],[x+ux*.412*d,y+uy*.41*d,zz,.116],[tipX,tipY,zz,.006]],j>0?mid:deep,.991,11)
   p.curve(x,y-.041*j,zz-.071,x+ux*.551,y+.503*uy+.099*closing,zz-.123,tipX,tipY,zz-.074,.041,
    j>0?ivory:honey,.988,2,0,.263,.193,9)
   const hx=x-.346*ux,hy=y-.226*j,hz=z-.049
   p.ring(hx,hy,hz,.217,.163,.039,mid,.966,.149,angle,0,TAU,7,15)
   p.ring(hx,hy,hz-.036,.194,.147,.013,honey,.983,.149,angle,0,TAU,2,14)
  }
  cutFlower(p,x,y,z-.186,.36+.147*burst,t*.436+ph,mid,0)
  if(burst>.004){
   const dx=x+k*(.638+.219*burst)
   glint(p,dx,y,z-.229,.471,honey,burst,.143*k)
   for(let i=0;i<(p.low?4:11);i++){
    const u=clamp((age-.087-i*.009)*2.418)
    const h=.166+.106*i,a=TAU*i/11+ph
    const ix=dx+cos(a)*h*u,iy=y+sin(a)*h*u,w=.068*(1-.791*u)
    p.oval(ix,iy,z-u*1.876,w,w*2.416,i%2?gold:mid,sin(PI*u),u*TAU+i,a,11,4)
   }
  }
 }
 p.al=old
}
export function redSweep(p,m,t,k){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=p.inkTail?.phase||0
 const f=t/m.life,r=.586+.274*sin(PI*f)
 for(let i of sides){
  let x=k*1.17,h=1.07+i*(.87-.693*f)
  p.curve(-x,.876-i*.623,-1.876,0,.611+.723*f,-.181,x,h,1.437,.184,i===1?mid:deep,.981,11,0,.178,.019,12)
  p.curve(-x,.917-i*.623,-1.926,0,.676+.721*f,-.214,x,h+.038,1.441,.041,honey,.941,2)
 }
 cutFlower(p,0,1.118,0,r,k*(phase+t*5.37),mid,.113)
 if(!p.low)for(let j=0;j<11;j++){
  const u=(phase+t*2.827+j*.119)%1
  p.oval(-k*u,.211+(j%3)*.461+.383*sin(PI*u),-1.816+j*.361,.047,.161,j%2?rim:mid,sin(PI*u),j*2.41+u*3.419,u,11,5)
 }
}

// A pair of carved jade huang with drill holes, grain and connected
// cloud scrolls. Light falls inside the stone behind the raised rim.
export function jadeArc(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const pulse=smooth(b.glow||0,.013,.618)
 const g=rise(t,.017,.327),al=p.al
 for(let k of sides){
  const j=k===1?1:0
  const spent=j<b.count,hot=j===b.count-1?pulse:0
  const size=(spent?.59+.43*pulse:1)*g
  const dx=k*(1.462+.657*hot+.047*cos(t*3.11+k)),dy=.886+.113*sin(t*2.316+k)
  const z=-1.741+.279*cos(t*2.91+k)
  const spin=.136*sin(t*2.44+k)+k*.173
  const n=p.low?13:25,r=.685*size
  const start=-1.849-spin,arc=3.91+.319*hot
  p.al=al*(spent?.416+.571*hot:.979)
  light(p,dx,dy,z,.988*size,jadeGreen,.384+.414*hot)
  for(let m=0;m<(p.low?4:7);m++){
   const width=[.21,.176,.117,.063,.021,.014,.014][m]
   const c=[dark,deep,mid,jadeGreen,jadeWhite,honey,rim][m]
   const f0=[0,0,.023,.066,.142,-.119,.209][m]
   for(let i=0;i<=n;i++){
    const f=i/n,th=start+arc*f
    const x=k*cos(th),y=sin(th),w=(.719+.351*sin(f*PI))*size
    const u=r+f0*w
    p.edge(dx+x*u,dy+y*u,z+.141*y-.023*m,x*w*width,y*w*width,0,c,.941,1.949*f,m>3?2:7,i===0)
   }
  }
  for(let i=0;i<=7;i++){
   const th=start+arc*(.054+.127*i),x=dx+k*r*cos(th),y=dy+r*sin(th),h=z+.141*sin(th)-.149
   if(i===0||i===7){
    p.oval(x,y,h,.072*size,.072*size,deep,.972,.076,.131,7,8)
    p.ring(x,y,h-.029,.074*size,.077*size,.016,rim,.967,.116,.029,0,TAU,6,11)
    if(i===0&&!spent)tassel(p,x,y,h-.041,.324,t,rim)
   }else if(!p.low)curl(p,x,y,h,.091*size,.091*size,k,th,6.986,.02,i%2?deep:jadeWhite,.813,2,11)
  }
  glint(p,dx+k*r*.816,dy+.369*size,z-.274,.12+.471*hot,honey,.867,k*.38)
  p.al=al
  if(hot){
   const r=1.227+(1-hot)*1.471
   p.ring(0,.126,0,r,2.714,.071,jadeGreen,hot,floor,.097,k===1?-1.571:1.571,PI,7,19,true)
   if(!p.low)for(let j=0;j<7;j++)sparkDust(p,j,dx,dy,z,clamp((1-hot)*1.316-.041*j),.386+.14*j,.413+.128*j,j%2?rim:jadeWhite,hot,k)
  }
 }
}
