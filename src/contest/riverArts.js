import {TAU} from '../util.js'
import {mix,clamp,smooth} from '../data.js'
import {sides,ink,cinnabar,honey,gold,ivory,milk} from './paper.js'
import {tassel,slip,totem,bud,petal,sprig,ribbon} from './ornament.js'
import {light,glint,curl,rise,sparkDust,droplet,envelope} from './filaments.js'
const {cos,sin,PI,abs,min,max,sqrt}=Math
const floor=PI*.5,celadon=[.528,.901,.76],cypress=[.103,.427,.421],mist=[.819,.965,.95],warm=[.977,.417,.219],orange=[1,.607,.141]
const iridescent=[.789,.832,.978],peach=[1,.724,.683],grass=[.579,.738,.311],fresh=[.777,.914,.508],umber=[.368,.156,.121]
// Brocade. Warp threads run the length of the tail, with a second
// diagonal set passing alternately under and over the shuttle.
export function loom(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const count=p.low?4:8
 const ph=p.pose?.phase||0,burst=smooth(b.glow||0,.044,.631),turn=a.steer||0
 const n=p.low?9:17
 for(let k of sides){
  const x=k*1.176,y=.616,z=-1.139
  const q=sin(t*7.529+ph+k*.716)
  const w=.687+.24*burst,lung=2.367+.618*burst
  for(let j=0;j<=count;j++){
   const v=j/count
   const c=j===0||j===count?gold:j===count/2?mid:j%2?deep:rim
   for(let i=0;i<=n;i++){
    let u=i/n,angle=7.61*u-4.726*t+ph
    const centre=x+k*(.327*sin(u*3.114)+.441*u)+turn*u*.483
    const rotate=.276+.731*sin(angle*.746)
    const width=w*(.316+.691*sin(PI*u*.891))*(1-smooth(u,.734,1))
    const dx=k*width*cos(rotate),dy=width*sin(rotate)
    const h=y+.177*sin(angle)+.411*sin(PI*u)-.164*u
    p.edge(centre+dx*(v-.5)*1.238,h+dy*(v-.5),z-u*lung,dx*(p.low?.191:.081),dy*.093,.063*dy,c,.959*(1-smooth(u,.679,1)),
     u*1.638,11,i===0)
   }
  }
  if(!p.low)for(let i=0;i<9;i++){
   const u=(.113*i+1.711*t+.135*ph)%1,angle=7.61*u-4.726*t+ph
   const centre=x+k*(.327*sin(u*3.114)+.441*u)+turn*u*.483
   const rotate=.276+.731*sin(angle*.746),w0=w*(.316+.691*sin(PI*u*.891))*(1-smooth(u,.734,1))
   const h=y+.177*sin(angle)+.411*sin(PI*u)-.164*u
   const d=i%2===0?1:-1
   for(let j=0;j<=6;j++){
    const v=j/6-.5
    p.edge(centre+v*1.238*k*w0*cos(rotate),h+v*w0*sin(rotate),z-u*lung+.516*(.5-abs(v))*d+(j%2?.017:-.077),
     0,.019,.042,i%3?honey:celadon,.971*sin(u*PI),v+.5,2,j===0)
   }
  }
  if(!p.low)for(let j=0;j<3;j++){
   const u=(.333*j+.113*ph+t*.813)%1,angle=7.61*u-4.726*t+ph
   const cx=x+k*(.327*sin(u*3.114)+.441*u)+turn*u*.483
   const cy=y+.163*sin(angle)+.431*sin(PI*u)-.164*u,cz=z-u*lung-.143
   const r=.143+.051*burst
   curl(p,cx,cy,cz,r,r,k,angle,6.946,.039,ivory,sin(PI*u),6,15,.861)
  }
  // Pointed shuttle and spool
  const px=x+k*(.438+.513*q),py=.984+.373*abs(q),pz=z-1.142
  p.path([[px-.481,py-.117*k,pz,.006],[px,py,pz,.123],[px+.467,py+.136*k,pz,.008]],deep,.986,7)
  p.oval(px,py,pz-.047,.298,.074,gold,.986,k*.257,.163,6,8)
  p.oval(px,py,pz-.08,.194,.035,mid,.969,k*.258,.096,11,7)
  p.curve(px,py,pz-.082,k*1.67,.281,-2.726,k*1.29,.238,-3.083,.026,honey,.967,2,0,.84,.68)
  glint(p,px-.286,py-.062*k,pz-.112,.141+.216*burst,honey,.691+.269*q*q,.231*k)
  if(!p.low&&burst>0)for(let j=0;j<7;j++)sparkDust(p,j,x,.337,z,(t*2.096+j*.167)%1,.616+.128*j,.216+.119*j,j%2?rim:celadon,burst,k)
 }
}
export function wovenTrack(p,m,t){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.inkTail?.phase||0,k=m.side||1,w=m.w
 const n=p.low?6:13
 for(let j=-2;j<=2;j++){
  const step=j*.426,colour=j===0?mid:j===1?celadon:j===-1?deep:gold
  for(let i=0;i<=n;i++){
   const v=i/n,l=2*v-1
   const z=step*w+.517*k*l+.471*sin(v*PI+t*2.547+ph)*k
   const y=.117+.046*(j+2)+.117*sin(8.341*v+ph+t*3.118)**2
   p.edge(l*w,y,z,0,.064,j%2===0?.249:.327,colour,.948,2*v,11,i===0)
  }
 }
 for(let j=-2;j<=2;j++){
  const offset=j*w*.347
  for(let i=0;i<=n;i++){
   const u=i/n,f=2*u-1
   p.edge(offset-k*.674*f,.124+.177*(1+sin(12.94*u+j*PI+ph)),m.len*f,
    .103,.017,0,j%2===0?rim:pale,.974,u*1.939,11,i===0)
  }
 }
 if(!p.low)for(let i=-1;i<=1;i++){
  const x=i*.684*w
  const h=.44+.086*sin(t*4.26+i),r=.619
  p.path([[x-r,h,0,.046],[x,h,r*1.48,.052],[x+r,h,0,.045],[x,h,-r*1.48,.052],[x-r,h,0,.043]],gold,.914,2,1)
  glint(p,x+r,h,0,.122,honey,.784,.184)
 }
}
// 泉州帆船. Each stitched panel bows between battens as the slipstream
// is banked. A sheet tightens when releasing the wind into the hull.
export function sails(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0,q=b.charge||0,pulse=smooth(b.glow||0,.056,.644)
 const l=rise(t,.013,.329)
 for(let k of sides){
  const x=k*1.233,z=-1.073,y=.348
  const height=(1.411+.687*q+.236*pulse)*l,tilt=k*(.158+.103*sin(t*1.87+k+ph))
  const billow=.137+.638*q+.113*pulse
  const end=x+tilt
  const size=.873+.257*q
  const n=p.low?7:13
  const count=p.low?4:6
  for(let j=0;j<count;j++){
   const f=j/count
   const step=height/count
   const h=height*f+y,d=size*(1-.329*f*f)
   for(let i=0;i<=n;i++){
    const u=i/n
    const px=x+k*d*u+tilt*f
    const py=h+.507*step-.129*u+.069*sin((t+u)*5.33+ph)*u*u
    const curve=sin(PI*u)*(1+.061*sin(t*4+ph+u))*billow
    const colour=u<.184?deep:u<.654?mid:pale
    p.edge(px,py,z-curve-u*.167,k*.024,.548*step,.013*cos(u*PI),colour,.972,u,11,i===0)
   }
   p.curve(x+tilt*f,h,z-.069,x+k*d*.51+tilt*f,h-.071,z-2.14*billow-.107,x+k*d+tilt*f,h-.131,z-.228,
    .023,j%2?rim:honey,.97,6,0,.844,.548,8)
  }
  p.path([[x,y-.117,z-.143,.057],[end,y+height+.219,z-.153,.029]],dark)
  p.path([[x-.011,y-.118,z-.181,.017],[end-.013,y+height+.223,z-.186,.008]],gold,.976,6)
  p.curve(end,y+height,z-.146,x+k*.74,1.363+.591*q,z-.73,x+k*.982,y,z-.038,.017,deep,.943,1,0,.673,.753)
  p.curve(end,y+height+.156,z-.147,end+k*.432,y+height+.117,z-.624,
   end+k*(.674+.169*q),y+height+.228+.131*sin(t*8.341+k+ph),z-.899,.078,cinnabar,.971,11,0,.781,.073)
  for(let i=0;i<3;i++){
   const f=1-i*.137,dx=x+k*.417,sz=-1.831-.19*i
   p.curve(.786*k,.113,.284,dx,.061,sz-.613,k*2.487*f,.167+.16*f,sz-.966,.136-.048*i,
    i===0?deep:i===1?mid:ivory,.923,7,1,.066,.021)
   if(i===0)curl(p,dx,.341,sz,.483,.286,k,-1.427,7.418,.081,mid,.923,7,19,.07,ivory)
  }
  const n1=p.low?4:12
  for(let j=0;j<n1;j++){
   const f=(t*(.918+.31*q)+ph+j*.193)%1
   const dx=x+k*f*(.516+.069*j)
   droplet(p,dx,.243+sin(PI*f)*(.317+.39*pulse+.207*q),z-.839-1.647*f,.031+.014*(j%2),-k*f*1.24,1.917,j%2?mist:celadon,sin(PI*f))
  }
  if(pulse>.013)glint(p,end,y+height,z-.241,.384,honey,pulse,.235)
 }
}

// The changing moon is already a real piece of the car. Give it a
// branch to illuminate and a rabbit whose leap belongs to a clean 2 s.
// The three buds progressively open along one stem. No duplicated discs.
function rabbit(p,x,y,z,r,t,hop,q){
 const [dark,deep,mid,pale,rim]=p.w
 const crouch=1-.158*q+.27*hop
 const lift=.167*hop
 const coat=[.977,.951,.897],shadow=[.737,.673,.778],inner=[.874,.437,.429]
 const ear=.125*sin(5.661*t)+.668*hop+.234*q
 const angle=-.416-.196*hop
 const px=x-.293*r,py=y+.36*r*crouch
 const olt=p.al
 light(p,x,y+r*.217,z,.873*r,ivory,.38+.249*hop)
 // Distant ear, pivoting at the nape, followed by the curved back leg.
 for(let j=0;j<2;j++){
  const theta=1.821-.529*j-ear,dx=cos(theta)*r,dy=sin(theta)*r
  const a=px+(.042+.097*j)*r,b=py+.132*r
  let arc=(.86-.064*j)
  p.curve(a,b,z,a+dx*.206+dy*.058,b+dy*.536,z+.177*r,
   a+dx*arc,b+dy*arc,z-.022,.123*r,j?coat:shadow,.99,11,0,.337,.026)
  p.curve(a,b+.019,z-.024,a+dx*.258+dy*.052,b+dy*.516,z+.088*r,
   a+dx*arc*.872,b+dy*arc*.872,z-.07,.04*r,j?inner:mid,.814,1,0,.081,.046)
 }
 p.oval(x+.498*r,y+.203*r,z+.035,.162*r,.144*r,ivory,.981,.216,.087,8,9)
 p.oval(x+.09*r,y+.136*r,z,.471*r,.319*r*crouch,coat,.985,angle,.231,1,17)
 p.oval(x+.223*r,y-.027*r,z-.038,.293*r,.274*r,shadow,.86,.054,.176,8,11)
 p.oval(x+.238*r,y+.015*r,z-.061,.283*r,.231*r,coat,.961,-.066,.176,1,11)
 for(let sign of sides){
  const dx=(sign<0?-.19:.278)*r+r*lift*sign
  const dy=y-.175*r
  p.oval(x+dx-.047*r,dy,z-.066,(.199+hop*.107)*r,.081*r,coat,.988,sign*hop*.28,.147,1,8)
  if(!p.low)p.curve(x+dx-.134*r,dy,z-.077,x+dx,dy-.126*r,z-.111,x+dx+.103*r,dy,z-.071,.02*r,deep,.844,0,0,.182,.139,6)
 }
 p.oval(px,py,z-.091,.306*r,.258*r,coat,1,.12,.047,1,13)
 p.oval(px-.143*r,py+.043*r,z-.127,.036*r,.049*r,cinnabar,.994,-.17,.1,7,7)
 p.oval(px-.302*r,py-.035*r,z-.124,.041*r,.022*r,inner,.99,.127)
 p.curve(px+.115*r,py-.141*r,z-.109,px-.186*r,py-.336*r,z-.133,px-.311*r,py-.059*r,z-.119,.019*r,deep,.862,0)
 if(!p.low){
  p.curve(x+.521*r,y+.182*r,z-.124,x+.383*r,y+.568*r,z-.131,x-.053*r,y+.441*r,z-.147,.031*r,honey,.987,2)
  p.curve(x+.259*r,y-.163*r,z-.161,x-.073*r,y-.169*r,z-.178,x+.061*r,y+.146*r,z-.176,.023*r,mid,.862,0)
  for(let j=-1;j<2;j++)p.curve(px-.248*r,py-.077*r,z-.174,px-.37*r,py+(j*.017-.097)*r,z-.136,px-.518*r,py+(.113*j-.092)*r,z-.121,.009*r,dark,.973,1,0,1,.023,5)
 }
 p.al=olt
}
export function moon(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const q=b.charge||0,active=smooth(b.glow||0,.012,.646)
 const phase=max(q,active)
 const flourish=rise(t,.013,.386)
 const hop=sin(PI*active)**2
 const h=.715+.133*sin(3.717*t)+.513*hop
 const x=1.957-.431*hop-.174*phase
 const z=-1.839
 light(p,0,1.327,-2.071,.691+.379*phase,honey,.164+.372*phase)
 if(p.visor){
  const rr=.491
  for(let i=0;i<=17;i++){
   const v=2*i/17-1,u=rr*sqrt(max(0,1-v*v)),w=(.16+.84*phase)*u
   p.edge(-1.861-u+w,1.679+v*rr,z+.15,w,0,0,ivory,.746+.171*phase,i/17,7,!i)
  }
 }
 for(let k of sides){
  const w=k===1?h-.173:.441
  const column=k===1?x:1.782
  const len=1.061+.456*flourish
  const sx=k*column
  const x1=sx-.917*k,x2=x1+k*len*1.231
  p.curve(x1,.42,z,sx,w-.254,z-.511,x2,w+.11,z-.077,.21,mid,.79,8)
  p.curve(x1,.49,z-.116,sx,w-.081,z-.673,x2,w+.133,z-.108,.076,pale,.913,12)
  curl(p,x2,w+.163,z-.081,.348,.169,k,.512,6.847,.039,honey,.936,8,16)
  if(!p.low){
   p.curve(x1,.21,z-.061,sx,w-.374,z-.679,x2-.233*k,w-.157,z-.096,.048,rim,.826,14)
   curl(p,x2-.417*k,w-.091,z-.309,.247,.105,-k,.316,5.882,.026,ivory,.875,0,12)
  }
 }
 // Dry bark and rounded clusters of four petals on a single branch.
 const sway=.122*sin(t*2.933)+.276*hop
 p.curve(-.704,.546,z-.146,-1.937,.113,z-.716,-2.587,1.816+sway,z-.031,.113,dark,.959,0,0,.724,.039)
 p.curve(-.957,.551,z-.186,-1.912,.163,z-.781,-2.642,1.836+sway,z-.072,.034,gold,.892,12)
 for(let j=0;j<3;j++){
  const x=-1.416-j*.413,y=.619+.317*j+sway*(.23+.331*j)
  const th=j===0?1.591:j===1?1.156:2.327
  sprig(p,x,y,z-.263,.757+.087*j,th,t,p.low?3:6)
  const d=b.count>j?1:j===b.count?.37+.51*q:.173
  const py=y+.613*sin(th),px=x+.439*cos(th)
  light(p,px,py,z-.187,.524*d,gold,.64*d)
  for(let i=0;i<(p.low?2:5);i++){
   const a=2.399*i+.36*t,jitter=sin(j*2.49+a)*.021,rr=i?.193:.027
   petal(p,px+rr*cos(a),py+rr*sin(a),z-.387-.029*i,(.129+jitter)*(.627+.483*d),a+.274,
    d>.916?gold:mid,4,.391*sin(a),.39+.61*d)
  }
  if(d>.817)glint(p,px,py,z-.318,.203*d,honey,.921)
 }
 rabbit(p,x,h,z-.209,.819*flourish,t,hop,phase)
 if(!p.low)for(let j=0;j<23;j++){
  const u=(.416*t+j*.7325)%1
  const y=.539+1.127*sin(PI*u)+.427*sin(4.143*j+7.38*u)
  const x=4.99*u-2.663
  const r=j%4?.026:.057
  p.oval(x,y,z+.293*cos(j+.73*t),r,r*.559,j%2?honey:gold,sin(PI*u)*(.47+.528*phase),t*2.013+j,.371*j,11,5)
 }
}
// 醒狮. The bead bounces after the head; the fringes catch up last.
// The two ears and the white ruff stay outside the travel line.
function pompom(p,x,y,z,r,t){
 p.oval(x,y,z,r,r,cinnabar,.982,0,.229,7,10)
 p.ring(x,y,z-.044,r*.963,r*.96,.036,honey,.981,.263,.094,0,TAU,6,12)
 if(!p.low){
  for(let j=0;j<7;j++){
   const a=j*.897+t
   p.curve(x,y,z-.071,x+r*.786*cos(a),y+r*.418*sin(a),z-.174,
    x+r*.677*cos(a+.241),y+r*.792*sin(a+.21),z-.094,r*.124,gold,.933,2,0,.589,.113,5)
  }
 }
}
function lion(p,x,y,z,k,r,t,roar,full=true){
 const [dark,deep,mid,pale,rim]=p.w
 const pulse=abs(sin(t*7.346))
 const low=p.low
 p.low=low||!full
 for(let s of sides){
  const px=x+s*.533*r,py=y+.336*r
  const d=.309*r
  p.oval(px,py,z+.081,d,d*.841,deep,.994,.443*s,.381,6,9)
  p.oval(px,py,z+.017,d*.701,d*.619,mid,.991,.446*s,.23,11,9)
  curl(p,px,py,z-.069,d*.861,d*.891,s,.327,6.392,.043,ivory,.956,1,13)
  if(!p.low){
   p.curve(px,y-.296*r,z-.149,px+s*.329*r,y-.617*r,z-.261,px+s*.187*r,y-.813*r,z-.381,.073*r,mid,.975,11,0,.821,.043)
   p.curve(px,y-.261*r,z-.166,px+s*.358*r,y-.534*r,z-.319,px+s*.251*r,y-.817*r,z-.418,.026*r,gold,.968,2)
  }
 }
 totem(p,x,y,z-.037,r,t,19)
 const mouth=y-r*(.396+.134*roar+.068*pulse)
 p.curve(x-r*.384,y-.284*r,z-.361,x,mouth-.159*r,z-.442,x+r*.384,y-.284*r,z-.354,r*.092,deep,.979,7,0,.587,.561)
 p.curve(x-r*.31,y-.316*r,z-.412,x,mouth-.083*r,z-.477,x+r*.303,y-.315*r,z-.416,r*.031,gold,.992,2)
 for(let j=-3;j<=3;j++){
  const h=mouth-.413*r*(1-.146*abs(j))+.077*cos(t*9.7+j*.736)
  const u=x+j*.081*r,f=.121*r*sin(t*6.172+.246*j)
  p.curve(u,mouth+.066*abs(j)*r,z-.317,u+f,h+.19*r,z-.317,u+f*.319,h,z-.491,r*.046,j%2?rim:ivory,.973,11,0,.691,.097,6)
 }
 const hy=y+r*(.842+.167*abs(sin(t*7.346-.62)))
 const px=x+k*.119*r*cos(t*5.138)
 p.path([[x,y+.437*r,z-.136,.039],[px,hy,z-.181,.024]],rim,.94,6)
 pompom(p,px,hy,z-.216,r*.143,t*4.42)
 if(!p.low)for(let s of sides)glint(p,x+.31*r*s,y+.189*r,z-.419,.094+.169*roar,honey,.913,-.238*s)
 p.low=low
}
export function dance(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,g=rise(t,0,.181),life=1-smooth(t,.631,1.796)
 const ph=p.pose?.phase||0
 for(let k of sides){
  const leap=abs(sin(6.644*t+ph*.227+k*.288))
  let x=k*(1.683+.21*leap),y=.761+.486*leap,z=-1.983+.341*leap
  p.al=old*(.527+.469*life)
  const r=(.561+.346*life)*g
  light(p,x,y,z,1.216,warm,.213+.223*leap*life)
  // Gold-edged sleeves pull apart to clear the lion's leap.
  const angle=.331+.34*leap,phase=t*5.671+k+ph,top=y+.273*life
  for(let i=0;i<(p.low?2:4);i++){
   const h=.39+i*.144,d=(.733+.151*i)*g
   const cx=x+k*(.351+i*.073),cy=.346+.477*life
   const tx=cx+k*(.161+.128*i+sin(phase+.271*i)*.153)
   const ty=cy+(.487+.169*i)*r
   p.curve(k*.937,h,-1.471,cx+.358*k,cy-.487,z-.571,tx,ty,z-.153,
    .151-.016*i,i%2?mid:deep,.953,11,0,.614,.077,11)
   p.curve(k*.937,h+.054,-1.517,cx+.423*k,cy-.424,z-.617,tx,ty+.067,z-.167,
    .031,i%2?honey:ivory,.991,2,0,.437,.112)
  }
  if(!p.low){
   pompom(p,x+k*.374,y+.144*life,z-.142,.152+.05*leap,phase)
   tassel(p,x+.353*k,top-.099,z-.167,.447,t,mid)
   glint(p,x+k*.566,y+.133*life,z-.181,.164,honey,.641,k*.468)
  }
  p.ring(x,.091,z,.63+leap*.268,.891,.048,gold,.864,floor,.316*k,t*2.361,5.883,2,17,true)
  if(!p.low)for(let j=0;j<9;j++){
   const u=(t*1.538+j*.117+ph)%1,g=.66+.381*cos(j*2.721)
   p.oval(x+k*u*g,.167+(.351+.127*j)*sin(u*PI),z-1.317*u,.046,.106,j%2?mid:honey,sin(PI*u),u*5.563,j*1.246,11,4)
  }
 }
 p.al=old
}
export function roar(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const w=m.width,ph=p.inkTail?.phase||0
 const q=sin(PI*d),y=1.211+.271*q
 for(let i=0;i<(p.low?2:4);i++){
  const h=.327+i*.163,r=w*(1-i*.057)
  p.curve(-r,h,-1.21,.03,h+.631+.199*q,.914,r,h,-1.214,.18-.017*i,i%2?rim:mid,.939,i%2?7:0,0,.216,.224,22)
 }
 for(let k of sides){
  const x=k*w*.763
  curl(p,x,.816,-.361,q*.441+.421,.461,k,.241,6.917,.129,mid,.93,7,18,.216,honey)
  if(!p.low)for(let j=0;j<9;j++){
   const u=(d*1.27+j*.132+ph)%1
   const r=w*u
   glint(p,k*r,.57+.829*sin(u*PI),-.662-r*.09,.138+.111*sin(j*5.7),j%2?honey:ivory,sin(PI*u),u*.871*k)
  }
 }
 if(!p.quiet)lion(p,0,y,-.521,1,.921+.517*q,t+.04*ph,q,!p.low)
 else pompom(p,0,y*.721,-.641,.344,t*6.191)
}

// 紫砂. A concave meniscus rises inside the lip. Once the player lets
// go, the contents, steam, and the final amber drops travel separately.
export function tea(p,a,b,t){
 const [dark,deep,clay,pale,rim]=p.w,ph=p.pose?.phase||0
 const elapsed=b.fired?max(0,t-b.pourAt):0
 const q=b.fired?b.windup:b.charge
 const empty=b.fired?rise(elapsed,.089,.856):0
 const life=b.fired?1-smooth(elapsed,.582,1.538):1
 if(life<.018)return
 const g=rise(t,0,.256),flow=b.fired?envelope(elapsed,0,.116,.505,1.152):0
 for(let k of sides){
  const x=k*(1.734+.081*cos(3.172*t+ph+k)-.238*flow),y=.822+.099*sin(3.46*t+k)+.448*flow,z=-1.721+.191*sin(k+2.282*t)
  const r=(.521+.09*q)*g,tilt=.236+.079*sin(3.416*t+ph)
  const slope=-k*.653*flow
  const n=p.low?5:10
  for(let i=0;i<=n;i++){
   const u=i/n,f=r*(.382+.65*sin(u*1.387))
   const u0=r*(u-1)*.878
   p.edge(x-u0*sin(slope),y+u0*cos(slope),z,
    f*cos(slope),f*sin(slope),0,u<.142?dark:u<.51?deep:clay,life*.996,u,6,i===0)
  }
  const dx=sin(slope)*r*.887,dy=cos(slope)*r*.887
  p.oval(x+dx,y-dy,z-.051,r*.427,r*.124,deep,.957*life,slope,.067,7,8)
  p.ring(x+dx,y-dy,z-.083,r*.421,r*.109,.019,pale,life,.117,slope,PI,PI,6,10,true)
  p.oval(x,y,z-.092,r,r*tilt*1.289,umber,.985*life,slope,.108,7,14)
  const liquid=(1-empty)*(.41+.574*q)
  p.oval(x,y,z-.117,r*liquid,r*tilt*liquid,orange,.924*life,slope,0,7,12)
  p.ring(x,y,z-.164,r,r*tilt*1.248,.029,pale,life,.064,slope,0,TAU,6,18)
  if(!p.low){
   const cx=x+dx*.381,cy=y-dy*.381
   p.curve(cx-k*r*.547,cy+.031,z-.199,cx-k*r*.263,cy-.311,z-.262,cx+k*r*.52,cy+.126,z-.213,.021,honey,life,6)
   for(let j=0;j<3;j++){
    const d=j*.092
    bud(p,cx-k*d,cy-.073,z-.197,r*(.321+.124*j),k<0?.667+d*3:2.476-d*3,honey,.931*life,.111,null)
   }
   glint(p,x+k*r*.633,y-.021,z-.256,.132+.104*q,honey,life*(.657+.3*sin(6.71*t)),.196*k)
  }
  if(!empty||elapsed<.383)for(let j=0;j<(p.low?1:3);j++){
   const height=.732+.987*q,step=p.low?8:17
   for(let i=0;i<=step;i++){
    let u=i/step,c=u*6.841-3.293*t+ph*.276+j*.853
    let s=k*(.125+.162*u)
    let d=.122+.066*q+.167*u
    p.edge(x+k*(j-1)*.112+s*sin(c),y+u*height,z+.173*cos(c)-.181*u,
     d,.036*cos(c),.086*sin(c),j===1?rim:ivory,.733*life*(1-u)*(1-empty),u*1.539,8,i===0)
   }
  }
  if(flow>0){
   const sx=x-k*r*cos(slope),sy=y-k*r*sin(slope)
   const u=rise(elapsed,.041,.477)
   for(let j=0;j<3;j++){
    const tx=k*(.794+.116*j),ty=.408+.086*j,tz=-2.464-.144*j
    const d=.223+.066*j
    p.curve(sx,sy,z-.231,sx-k*.403,sy-.126,z-.517,mix(sx,tx,u),mix(sy,ty,u*u),mix(z-.231,tz,u),
     (.097-.029*j)*(.874+.443*q),j===0?orange:j===1?honey:ivory,flow,7,0,.438,.676,12)
    if(j===0)curl(p,tx,ty,tz,d*1.577,d,k,PI*.5,6.44,.087,warm,flow*u,7,15,.38,honey)
    if(!p.low)glint(p,tx,ty,tz-.147,.11+.177*q,honey,u*flow,.416)
   }
  }
  for(let i=0;i<(p.low?4:11);i++){
   const f=(i*.141+t*(.72+.531*q)+ph*.232)%1,l=f*TAU+ph*.32+i
   const dx=x+k*(.427*f*cos(l)-flow*f*.387)
   const dy=y+sin(f*PI)*(.411+.612*q)-f*flow*1.451
   const dz=z-.082-f*.741
   if(i%4===0)bud(p,dx,dy,dz,.319+.11*q,l,grass,(.758+.183*q)*sin(PI*f)*life,.184,honey)
   else droplet(p,dx,dy,dz,.024+.046*(i%3===0),l,1.638,i%2?honey:orange,life*sin(PI*f)*(.56+.44*q))
  }
 }
}

// 沙燕. Two painted wings tied over a stiff bamboo bow. Let the two
// tails respond to steering before the head banks into the turn.
function swallowKite(p,x,y,z,r,t,k,air,small=false){
 const [dark,deep,mid,pale,rim]=p.w
 const angle=.222*sin(4.29*t+k)+.107*k
 const low=p.low||small
 for(let s of sides){
  const y0=y+s*angle*r
  const tip=x+s*r*1.113
  const h=y0+r*(.666+.098*air),g=z+r*.213
  p.path([[x,y+.127*r,z,.178*r],[x+s*r*.35,y+.394*r+s*angle*r*.35,z,.263*r],
   [x+s*r*.763,y0+.349*r,z+.067*r,.181*r],[tip,h,g,.008]],dark,.989,7)
  p.path([[x,y+.192*r,z-.048,.147*r],[x+s*r*.49,y+.348*r+s*angle*r*.49,z-.062,.152*r],
   [x+s*r*.83,y0+.331*r,z,.076*r],[tip,h,g-.073,.006]],mid,.992,11)
  p.curve(x,y+.412*r,z-.048,x+s*r*.478,y0+r*.597,z-.089,tip,h,g-.084,.031*r,gold,.996,2,0,.871,.381)
  const u=x+s*.637*r
  const v=y0-r*.948
  p.path([[x+s*r*.04,y-r*.127,z,.171*r],[x+s*r*.286,y-.477*r,z-.163,.161*r],[u,v,z-.287,.012]],
   deep,.995,7)
  p.curve(x,y-r*.242,z-.141,x+s*r*.441,y0-r*.484,z-.272,u,v,z-.348,.081*r,rim,.967,11,0,.436,.04)
  p.curve(x,y-.068*r,z-.201,x+s*.236*r,y-.552*r,z-.213,u,v,z-.384,.024*r,honey,.978,2,0,.808,.135)
  if(!low){
   curl(p,x+s*r*.43,y+s*angle*r*.43+.368*r,z-.124,r*.185,r*.171,s,PI,6.817,.043*r,pale,.971,2,15)
   for(let j=0;j<3;j++){
    const q=.347+j*.13
    p.oval(x+s*q*r,y+(.093+.093*j+q*angle*s)*r,z-.107,.083*r,.032*r,j%2?gold:cinnabar,.976,s*.513,.093,2,5)
   }
   ribbon(p,s,u,v,z-.249,1.634,.074,t+.144*s,s<0?mid:rim,honey,-.319)
  }
 }
 p.oval(x,y-.037*r,z-.149,.266*r,.501*r,pale,.994,angle,.144,6,11)
 p.oval(x,y+.338*r,z-.189,.313*r,.334*r,dark,.987,angle,.219,7,11)
 p.oval(x,y+.103*r,z-.223,.269*r,.201*r,rim,.99,angle,0,11,9)
 for(let s of sides){
  const u=x+s*.148*r,v=y+.397*r
  p.oval(u,v,z-.242,r*.115,r*.073,ivory,.994,s*.438,0,1,7)
  p.oval(u,v+.008,z-.278,r*.049,r*.058,ink,.996,-s*.382,0,1,6)
 }
 p.path([[x-.084*r,y+.301*r,z-.251,.019*r],[x,y+.282*r,z-.323,.098*r],[x+.089*r,y+.297*r,z-.253,.021*r]],gold)
 if(!low)petal(p,x,y-.182*r,z-.179,r*.145,t*.32,mid)
}
export function kites(p,a,b,t){
 const ph=p.pose?.phase||0,turn=a.steer||0
 const g=rise(t,.02,.248),pulse=smooth(b.glow||0,.024,.681)
 const air=a.air?1:0
 const old=p.al
 for(let k of sides){
  const x=k*(1.943+.228*sin(t*3.28+ph)+.247*air)-.256*turn
  const y=1.121+.427*air+.184*pulse+.169*sin(3.182*t+k+ph),z=-1.72+.276*sin(4.221*t+ph*.63)
  const r=(.597+.071*air+.092*pulse)*g
  const hx=k*.891,hy=.683,hz=-1.61
  p.curve(hx,hy,hz,x-k*.533,.292+air*.512,z-.146,x,y,z-.209,.024,p.w[1],.989,1,0,.939,.741)
  p.curve(hx,hy+.022,hz-.023,x-k*.533,.31+air*.513,z-.176,x,y+.019,z-.228,.012,honey,.996,2,0,.811,.938)
  swallowKite(p,x,y,z,r,t+ph*.117,k,air)
  if(!p.low){
   for(let j=0;j<3;j++){
    const u=(j*.337+t*1.432)%1
    const v=1-u
    glint(p,v*v*hx+2*u*v*(x-k*.533)+u*u*x,v*v*hy+2*u*v*(.29+air*.512)+u*u*y,
     v*v*hz+2*u*v*(z-.146)+u*u*(z-.236),.097+.058*pulse,honey,sin(u*PI),.72*k)
   }
  }
 }
 p.al=old
}
export function kiteThread(p,m,t){
 const [dark,deep,mid,pale,rim]=p.w
 const w=m.w,h=m.len
 const phase=p.inkTail?.phase||0
 const k=m.hand||1
 const n=p.low?9:19
 for(let s of sides){
  for(let j=0;j<(p.low?1:2);j++)for(let i=0;i<=n;i++){
   const u=i/n,v=2*u-1
   const rad=u*9.427+t*3.21+phase
   const x=s*w*(.628*cos(PI*v)+.287*sin(rad))
   const y=.21+.117*sin(rad+s)+.214*(1-v*v)
   p.edge(x,y+j*.039,h*v,.063-j*.032,.061-j*.034,0,
    j?honey:s<0?rim:deep,.947*(1-.539*v*v),2.871*u,j?2:11,i===0)
  }
  if(!p.low)for(let j=0;j<5;j++){
   const u=(j*.213+t*.668)%1,v=2*u-1
   const rad=u*9.427+t*3.21+phase,x=s*w*(.628*cos(PI*v)+.287*sin(rad))
   glint(p,x,.269+.117*sin(rad+s)+.214*(1-v*v),h*v,.157,j%2?ivory:honey,sin(u*PI),k*.581)
  }
 }
 if(!p.quiet)swallowKite(p,.117*k,.61+.064*sin(t*3.22),0,.461,t,k,0,true)
}

// 芙蓉. The two rows of petals open with a delay. Keep the three
// remaining intercepts countable in chase and cockpit cameras.
const rose=[.824,.226,.362],pink=[1,.737,.776],blush=[1,.932,.866]
function lotusPetal(p,x,y,z,angle,w,r,open,front,alpha,hot){
 const dx=cos(angle),dz=sin(angle)
 const h=(1.023-open*.691)*r
 const stretch=r*(.271+.843*open)
 const n=p.low?4:8
 for(let i=0;i<=n;i++){
  const u=i/n,v=sin(PI*u),tip=u**3
  const breadth=w*(.019+v**.749)*(.738+.456*(1-u))
  const rad=(u+.158*v)*stretch
  const radius=rad-.119*r*v
  const c=u<.226?(front?pink:rose):u<.614?(front?blush:pink):u<.9?(hot?blush:pink):rose
  p.edge(x+dx*radius,y+h*u+.144*r*tip,z+dz*radius,-dz*breadth,-.076*r*v,dx*breadth,c,alpha,u,7,i===0)
 }
 if(!p.low){
  p.curve(x,y,z-.038,x+dx*stretch*.488,y+h*.489,z+dz*stretch*.487-.021,
   x+dx*stretch,y+h+.137*r,z+dz*stretch-.014,w*.083,front?rose:ivory,.84*alpha,2,0,.241,.049,6)
 }
}
function flower(p,x,y,z,r,t,u,life,heat){
 const n=p.low?5:9
 // Petals facing away from the viewer are drawn before the stamens.
 for(let k of sides){
  for(let i=0;i<n;i++){
   const angle=PI*(.1+.841*(i/(n-1)))+.074*sin(t*1.913+i*.514)
   const inner=i%2===0
   const open=(inner?.332:.857)*u
   const a=angle*(k<0?1:-1)
   lotusPetal(p,x,y,z,a,r*(inner?.271:.342),r*(inner?.881:1),open,k>0,life,i%3===0)
  }
  if(k<0){
   const cy=y+r*(.583+.116*u)
   light(p,x,cy,z,r*.706,honey,.537*life)
   p.oval(x,cy,z,.217*r,.175*r,gold,life,.03,.361,6,9)
   if(!p.low)for(let j=0;j<8;j++){
    const a=j*.7854+t*.484
    const px=x+.281*r*cos(a),py=cy+r*(.111+.083*sin(a)),pz=z+.191*r*sin(a)
    p.path([[x,y,z,.017],[px,py,pz,.009]],honey,life)
    p.oval(px,py,pz,r*.047,r*.052,ivory,life,.052,0,2,5)
   }
  }
 }
 glint(p,x,y+.811*r,z-.271,.123+.205*heat,honey,life,.34)
}
export function lotuses(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const left=b.petals,heat=smooth(b.glow||0,.03,.577)
 const lost=b.petalfall!=null?t-b.petalfall:2
 for(let j=0;j<3;j++){
  const broken=j>=left
  if(broken&&(j!==left||lost>.827))continue
  const k=j===2?0:j===1?1:-1
  const centre=k===0
  const x=k*(1.864+.068*sin(t*2.347+j))
  const y=centre?.153:.376+.069*sin(t*2.51+j)
  const z=centre?-3.363:-1.486+.217*sin(2.05*t+j)
  const u=rise(t,.045*j,.693),expand=rise(t,.047*j,.251)
  const r=(centre?.522:.747)*expand
  const life=broken?1-smooth(lost,0,.371):1
  // Ripples only on the ground. The middle ward rests ahead of the
  // windshield, below both side motifs, when driving from the cabin.
  const visor=p.visor
  if(centre&&visor)p.visor=0
  const lz=centre&&visor?6.511:z
  if(life>.003){
   if(!a.air)for(let i=0;i<(p.low?1:2);i++){
    const rad=r*(1.084+.31*i+.22*sin(t*2.513))
    p.ring(x,.094,lz,rad,rad*.946,.047,i?celadon:deep,life,floor,0,t*1.186+i*2.527,5.461,i?2:7,18,true)
   }
   for(let d of sides){
    const n=p.low?8:15,midx=x+d*r*.483,midy=y+.018,midz=lz
    const phi=t*1.863+j+d
    const height=(.104+.039*cos(phi))*r
    for(let i=0;i<=n;i++){
     const u=i/n,ang=.913+1.898*PI*u,ca=cos(ang)*d,sa=sin(ang)
     const mod=1+.046*sin(7*ang)+.059*cos(5*ang+phi)
     const dx=ca*r*.391*mod,dz=sa*r*.298*mod
     const dy=height*(.73+.396*cos(ang*2+phi)+.291*sin(ang*5))
     p.edge(midx+dx,midy+dy,midz+dz,dx,dy,dz,sa>.13?cypress:i%3===0?mid:deep,life,u*1.946,7,i===0)
    }
    if(!p.low)for(let m=0;m<10;m++){
     const ang=.926+.657*m,dx=r*.739*cos(ang)*d,dz=r*.583*sin(ang)
     const dy=2*height*(.73+.396*cos(ang*2+phi)+.291*sin(ang*5))
     p.curve(midx,midy+.023,midz,midx+dx*.426,midy+.271*dy,midz+dz*.477,midx+dx,midy+dy+.024,midz+dz,.012,m%2?mid:celadon,life*.873,2,1,.791,.081,5)
     if(m===4||m===7)droplet(p,midx+dx*.618,midy+dy*.631+.049,midz+dz*.625,.049,-.134*d,.81,milk,life)
    }
   }
   flower(p,x,y,lz,r,t,u,life,heat)
   if(!p.low)for(let i=0;i<5;i++){
    const f=(t*.751+i*.217)%1,th=f*3.593+i*1.251
    droplet(p,x+r*cos(th),y+.082+sin(f*PI)*r,lz+r*sin(th),.039,th,1.367,ivory,life*sin(f*PI))
   }
  }
  if(broken){
   const u=rise(lost,.021,.941)
   for(let i=0;i<(p.low?6:18);i++){
    const d=i*2.399,px=x+r*2.751*u*cos(d),py=y+r*( .517+2.213*sin(PI*lost*1.128)*(.62+.358*cos(i*1.83))),pz=lz+sin(d)*u*1.718
    lotusPetal(p,px,py,pz,d+4.61*u,r*.211,r*.734,(i%4)*.287,true,1-smooth(lost,.218,.819),true)
   }
   light(p,x,y+.31,lz,r*2.257,pink,1-smooth(lost,.05,.381))
  }
  p.visor=visor
 }
}

// 简牍. Black cord passes through alternating faces. Paired characters
// are written vertically in right-to-left groups as new actions register.
export function tablets(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const n=b.count,full=n>=3,age=b.written==null?10:t-b.written
 const hot=envelope(age,0,.08,.184,.716)
 const size=rise(t,0,.241)
 const ph=p.pose?.phase||0
 const s=size*(.749+.087*n+.095*hot)
 const ease=rise(age,0,.519)
 const wave=ph*.267+t*2.719
 for(let k of sides){
  const baseX=k*1.285,h=.958+.086*sin(wave+k)
  const width=s*(.911+.141*(max(0,n-1)+ease*(n>0?1:0)))
  let px=0,py=0,pz=0,rot=0
  for(let i=0;i<=6;i++){
   const f=i/6
   const x=baseX+k*width*f
   const y=h+.141*s*cos(3.781*f+wave)+.159*hot*sin(f*PI)
   const z=-1.471-f*f*.907+.091*sin(f*5.16+wave)
   const tilt=k*(.026+.071*f+.061*sin(wave+f*4))
   const side=i===0||i===6,w=width*.157
   const q=i<3?0:1
   const col=k===1?1-q:2+q
   const flag=1<<col,active=!!(b.slips&flag)
   const fresh=b.lastSlip===flag?hot:0
   const height=1.431*s*(side?1.104:1)
   const tone=side?deep:active?pale:i%2?mid:deep
   slip(p,x,y,z,w,height,tone,.983,tilt)
   if(!p.low){
    p.path([[x-k*w*.413,y-height*.49,z-.027,.017],[x+tilt-k*w*.412,y+height*.491,z-.029,.008]],
     side?mid:active?honey:gold,.86,6)
    p.path([[x+k*w*.343,y-height*.477,z-.024,.009],[x+tilt+k*w*.327,y+height*.464,z-.027,.008]],dark,.83,1)
   }
   if(i>0)for(let d of sides){
    p.path([[px+rot*(.5+d*.371),py+d*.528*s,pz-.054,.021],[x+tilt*(.5+d*.371),y+d*.528*s,z-.054,.023]],
     ink,.968,1)
    if(!p.low)p.path([[px+rot*(.5+d*.371),py+d*.528*s-.024,pz-.064,.008],[x+tilt*(.5+d*.371),y+d*.528*s-.024,z-.072,.009]],honey,.887,2)
   }
   if(i===2||i===5){
    const cx=(x+px)*.5+.446*tilt,cy=(py+y)*.5,cz=(z+pz)*.5-.117
    for(let j=0;j<2;j++){
     const theta=j?.348:.673,d=width*.298
     let u=cx+(theta-.5)*tilt,v=cy+(j?-.176:.178)*s
     if(active||full){
      p.glyph(u,v,cz,4+2*col+j,d,active?dark:honey,.958)
      if(fresh)glint(p,u,v+.217*(.56-ease),cz-.051,.16+.1*fresh,ivory,fresh,.221)
     }else p.glyph(u,v,cz,4+2*col+j,d,honey,.445)
    }
   }
   if(i===6){
    tassel(p,x+tilt*.366,y-.32*s,z-.066,.639*s,t,rim)
    for(let m of sides)p.oval(x+tilt*(.5+.366*m),y+m*.52*s,z-.071,.051*s,.053*s,gold,.958)
   }
   px=x;py=y;pz=z;rot=tilt
  }
  if(!p.low&&hot)for(let i=0;i<8;i++)sparkDust(p,i,k*1.471,.281,-1.71,(age*1.37+i*.176)%1,1.648-.111*i,.613+.081*i,i%2?honey:rim,hot,k)
 }
 if(full&&age<1.337){
  const u=clamp(age/.343),life=1-smooth(age,.546,1.27)
  const y=.226+1.563*(1-u*u),z=-3.107
  const r=.617*(1-.314*u)
  p.oval(0,y,z,r,r*.969,rim,life,.071,1.19*u,0,19)
  p.ring(0,y,z-.025,r*.891,r*.89,.039,honey,life,1.19*u,.074,.211,6.064,2,17,true)
  p.glyph(0,y+.057,z-.083,7,r*1.438,ivory,life,u*1.19/floor)
  if(u===1){
   const d=rise(age,.343,.878)
   p.ring(0,.166,z,r+.946*d,r+.862*d,.102,rim,life,floor,.117,.71,5.924,0,19,true)
   for(let k of sides)for(let i=0;i<7;i++)sparkDust(p,i,0,.108,z,d,.466+i*.09,.461+.197*i,i%2?rim:gold,life,k)
  }
 }
}
