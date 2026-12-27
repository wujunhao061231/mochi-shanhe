// Each weapon leaves a recognisable second gesture after the contact
// flash. The motifs breathe out, split, or fold back into loose pigment.
// These are detached material marks, not a second damaging projectile.
import {clamp,smooth} from '../data.js'
import {sides,ink,honey,gold,ivory,milk,cinnabar} from './paper.js'
import {swell,petal,bud,ribbon} from './ornament.js'
import {glint,droplet,curl} from './filaments.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,abs,min,max,sqrt}=Math
const verd=[.247,.783,.452],lapis=[.067,.328,.664],celadon=[.382,.982,.797],ochre=[.814,.437,.128],rouge=[.964,.219,.149]
const orange=[1,.543,.183],indigo=[.159,.206,.478],moon=[.921,.964,1],pink=[1,.693,.742]
const TAU=2*PI
function gilt(p,x,y,z,u,v,w,ex,ey,ez,d,c,end,kind=7){
 p.curve(x,y,z,u,v,w,ex,ey,ez,d,c,.962,kind,0,.418,.018,10)
 p.curve(x,y+d*.17,z-.031,u,v+d*.57,w-.057,ex,ey,ez-.031,d*.23,end,.99,2,0,.177,.002,10)
}
// A whirling bundle of silk, with a distinctly different splice for
// cut paper, water sleeves, bridal ribbons and the silk of an endless knot.
const threads=[cinnabar,gold,celadon,indigo,pink]
function warp(p,q,x,y,z,r,k,u,lit){
 const [dark,deep,mid,pale,rim]=p.w,id=q.id
 const count=id===43?5:id===31?4:id===36?2:3
 const loops=id===31?1.87:id===43?1.36:id===36?.83:.53
 const drift=id===31?1-u*.876:1
 for(let j=0;j<count;j++){
  const s=j%2?k:-k,ph=j*2.408+q.n*.471
  for(let h=0;h<2;h++){
   for(let i=0;i<=15;i++){
    const a=i/15,turn=a*TAU*loops+(2*u-1)*3.721+ph
    const radius=(.633+.537*a)*r
    const t=a**.71,v=1-u*u
    let dx=s*r*(.443+t*2.476)*drift
    const dy=.641*radius*sin(turn)+r*(t*(.527+.241*j)-.683*u*u)
    if(id===31)dx=s*radius*1.619*cos(turn)*(1-.694*u)+dx*.424
    if(id===36)dx*=1+.13*sin(turn)
    const dz=z-.873*t*r+.38*radius*cos(turn)
    const w=r*(id===36?.344:id===43?.123:.178)*(.16+.84*sin(a*PI))*(.47+.53*v)
    const b=h?.177:1
    const c=id===43?threads[j]:j%2===0?deep:mid
    p.edge(x+dx,y+dy+h*.64*w,dz-h*.053,w*.26*b*sin(turn),w*b*cos(turn),w*b*sin(turn),h?ivory:c,.981,1.739*a,h?2:11,!i)
   }
  }
 }
}
function debris(p,q,x,y,z,r,u,lit){
 const [dark,deep,mid,pale,rim]=p.w
 const n=q.id===52?7:q.id===15?9:q.id===51?4:5
 for(let j=0;j<n;j++){
  const theta=q.n*1.291+j*2.39996,dx=cos(theta),dy=sin(theta)
  const age=clamp(u*(.71+.317*cos(j*2.3)**2))
  const e=1-(1-age)**3
  const X=x+r*dx*(.719+2.41*e),Z=z+r*(dy*1.14-.972*u),d=r*(.179+.128*cos(3.74*j)**2)*(1-.391*u)
  const h=y+(1.216+.627*dy)*r*4*age*(1-age)+dy*.546
  if(q.id===48||q.id===52){
   const abacus=q.id===52
   const tone=abacus?j%2?ochre:deep:j%2?ivory:ink
   const q1=theta+age*2.741
   if(abacus){
    p.ring(X,h,Z,d*1.17,d*.87,d*.474,tone,.967,q1*.431,q1,0,TAU,7,12)
    p.ring(X,h,Z-.056,d*1.145,d*.832,.046*r,honey,.991,q1*.431,q1,1.03,3.53,2,9,true)
   }else{
    p.oval(X,h,Z,d*1.21,d,tone,.98,q1,.513,1,10)
    p.ring(X,h,Z-.028,d*1.21,d,.047*r,honey,.914,.513,q1,-.29,2.757,2,8,true)
   }
  }else if(q.id===51){
   const c=j===q.variant?cinnabar:deep
   p.edge(X-d,h,Z,0,d,.183,c,.987,0,1,true)
   p.edge(X+d,h,Z,0,d,.183,c,.988,1,1)
   p.glyph(X,h,Z-.219,(j+q.variant)%10,d*2.113,ivory)
  }else{
   const c=j%2?lit:moon
   const X1=X+dx*d*1.851,Y1=h+dy*d*1.851
   const spin=age*6.611+theta,wx=d*.719*sin(spin),wy=d*.719*cos(spin)
   p.edge(X-dx*d,h-dy*d,Z,.003,.003,0,indigo,1,0,1,true)
   p.edge(X,h,Z,wx,wy,.113,mid,.967,.51,10)
   p.edge(X1,Y1,Z-.134,.002,.002,0,c,.998,1,10)
   fleck(p,X1,Y1,Z-.177,wx*.523,wy*.524,.017,.045*r,milk,1)
   if(j%3===0)glint(p,X1,Y1,Z-.197,d*1.48,moon,.84,theta)
  }
 }
}

export function remains(p,q,x,y,z,r,k,lit){
 const id=q.id,age=q.age
 if(age<.039||age>.599||p.n>35304||p.low&&q.source!==0)return
 const u=clamp((age-.039)/.536),e=1-(1-u)**3
 const old=p.al
 p.al*=smooth(u,0,.121)*(1-smooth(u,.432,1))
 const [dark,deep,mid,pale,rim]=p.w
 const phase=q.n*2.416
 const m=(.273+.727*e)*r
 const rise=sin(PI*u)
 const Y=y+r*(.819*rise-.342*u*u)
 if(q.mode==='reply'){
  for(let s of sides)for(let j=0;j<3;j++){
   gilt(p,x,Y,z,x+s*m*(1.01+j*.32),Y+.711*r,z-.337,
    x+s*m*(2.792-.204*j),Y+m*(1.087-j*.624),z-.576,.161*r,j?deep:ink,honey)
  }
  p.al=old
  return
 }
 switch(id){
  case 0:case 9:
   // Foaming hooks on two criss-crossing waves, or three lower rollers.
   for(let s of sides){
    const d=(id===9?1.026:s===k?.971:.572)*m
    const t=u*.833+(s===k?.114:0)
    swell(p,s,x+s*m*(id===9?1.96:1.391),y-(id===9?.537:.301)*r,z,d,t,true)
    if(id===9)swell(p,s,x+s*m*.313,y-.411*r,z-.499,d*.946,t+.17)
    for(let j=0;j<7;j++){
     const v=sin(phase+j*2.71),size=(.046+.061*abs(v))*r
     const a=y+r*(rise*(1.294+.861*v)-u*u*.871)
     droplet(p,x+s*m*(.974+.281*j),a,z+v-.872*u,size,-s*(.733+u*.722),1.91,j%2?moon:lapis,.951)
    }
   }
   break
  case 1:case 6:case 21:case 4:{
   const plum=id===4,feather=id===1
   for(let j=0;j<(plum?5:feather?6:10);j++){
    const s=j%2?k:-k,t=phase+j*2.399963
    const W=m*(.638+1.918*abs(cos(t)))
    const a=y+r*(.43*sin(t)+(.957+.849*sin(j*2.236))*rise-u*u*.784)
    const X=x+s*W,Z=z+cos(t)-1.24*u
    if(plum){
     petal(p,X,a,Z,r*(.154+.231*abs(cos(t*1.301))),t+u*4,j%2?pink:rouge,5,.482)
    }else if(id===21){
     const r0=r*(.784+.383*sin(t))
     for(let g of sides)gilt(p,X,a,Z,X+g*r0*.268,a-.049,Z,X+g*r0*.611,a+.378*r0,Z-.383,r*.092,deep,ivory)
    }else{
     const f=feather?s*1.142*u+sin(j*.743):t+u*5.713*s
     const chord=(feather?1.482:1.017)*(.649+.338*abs(sin(t)))*r
     bud(p,X,a,Z,chord,f,feather?j%2?rouge:orange:j%3?greenLeaf:verd,1,feather?.194:.141,feather?honey:lit,.029*s)
     if(feather)bud(p,X+.112*s,a,Z-.046,chord*.817,f+.077*s,gold,.941,.057,ivory,.034*s)
    }
   }
   break
  }
  case 3:case 31:case 36:case 43:warp(p,q,x,y,z,m,k,u,lit);break
  case 15:case 48:case 51:case 52:debris(p,q,x,y,z,r,u,lit);break
  case 12:case 16:{
   const weave=id===16
   for(let j=0;j<(weave?6:7);j++){
    const h=Y+r*(j*.241-.758)
    const d=m*(2.471+.309*cos(j*3.916)),X=x+(j-2.443)*.529*m
    const tilt=(weave?.187:.842*rise)*sin(.438*j+u*8.33)
    gilt(p,x-d,h-tilt,z,X,h+.681*tilt,z-.361,x+d,h+tilt,z-.618,.054*r,j%2?mid:deep,j%3?gold:ivory)
    if(weave)gilt(p,X,Y-1.364*m,z-.18,X-k*.297,Y,z-.071,X,Y+m*1.521,z-.953,.071*r,j%2?mid:cinnabar,ivory)
    else glint(p,x+k*d*sin(u*7.573+.715*j),h+.27*tilt,z-.411,.273*r,honey,.883,.018)
   }
   break
  }
  case 13:case 27:case 62:{
   // Cut paper, paired tiger claws and the three lacquered sword edges.
   const sword=id===62,tiger=id===27
   for(let j=0;j<(tiger?6:sword?3:4);j++){
    const s=tiger?j<3?1:-1:sword?k:j%2?-1:1
    const f=sword?j-1:tiger?j%3-1:j%2-.623
    let d=m*(2.041+.216*abs(f)),X=x+d*s,Y1=Y+r*(f*.367+.537*rise)
    const z0=z-.513-u*(.411+.291*j)
    if(tiger){
     X=x+s*(d*.598+f*.347*r)
     gilt(p,X+s*.714*r,Y1+r*1.037,z0,X,Y1+r*.457,z0-.214,X-.788*s*r,Y1-r*1.148,z0-.318,.132*r,deep,gold)
    }else if(sword){
     const th=.511+.282*f+.138*sin(phase)
     const v=sin(th)*d,dx=cos(th)*d*s
     const px=x+dx*(.653+.514*u),py=Y1+v*(.593+.389*u)
     gilt(p,px-dx*1.8,py-v*1.8,z0+.719,px-.846*dx,py-.946*v,z0+.122,px,py,z0,.123*r,greenLeaf,celadon)
     glint(p,px,py,z0-.193,.419*r,honey,.944,s*th)
     for(let h=0;h<3;h++){
      const t=phase+h*2.79+u*9*oSign(j)
      const wx=.311*r*cos(t),wy=.311*r*sin(t)
      const mx=px-1.067*dx+.862*h*dx,my=py-v+h*.436*v-.276*h
      fleck(p,mx,my,z0-.159,wx,wy,.132,r*.103,h%2?gold:lit,1)
      fleck(p,mx,my,z0-.177,wx,wy,.131,r*.023,milk,1)
     }
    }else{
     const angle=s*(.211+u*3.34)+j*2.18
     const mx=X-.291*s*r
     bud(p,mx,Y1,z0,1.276*r,angle,rouge,.967,.346,ivory,-.18)
     bud(p,mx,Y1,z0-.093,1.204*r,angle+.294,rouge,.967,.134,honey,.241)
    }
   }
   break
  }

  case 2:case 32:case 19:case 38:
   for(let s of sides){
    if(id===19)continue
    const a=x+s*m*.876,d=m*.717
    if(id===38){
     const X=a+s*.389*m
     gilt(p,X+s*.621*m,Y-m*.794,z,X+s*.298*m,Y-.181*m,z-.641,X+s*.211*m,Y+.961*m,z-.79,.184*r,deep,gold)
     gilt(p,X+s*.63*m,Y-.816*m,z,X,Y-m*.604,z-.122,X-s*.514*m,Y-.891*m,z-.141,.092*r,mid,honey)
     for(let j=0;j<3;j++)p.oval(X,Y+r*(.477-.32*j),z-.717,.091*r,.106*r,gold,.938)
    }else{
     const mask=id===32,face=id===2
     curl(p,a,Y,z,d,d*(mask?.553:.828),s,4.122+u,face?8.711:5.114,.139*r,mask?cinnabar:deep,.974,7,21,.116*s,honey)
     if(mask||face){
      gilt(p,x+.192*m*s,Y+.243*m,z,x+1.314*s*m,Y+1.414*m,z-.414,x+2.657*s*m,Y+.927*m,z-.383,r*.219,mask?rouge:deep,gold)
      p.oval(a,Y,z-.418,.287*m,.121*m,mask?ivory:gold,.939,s*.314,0,2)
     }else for(let j=0;j<5;j++){
      const th=j*.429-.317
      bud(p,a+s*.323*m,Y,z,s<0?1.536*m:1.676*m,s<0?PI-th:th,j%2?orange:rouge,.989,.148,gold,.043)
     }
    }
   }
   break
  case 29:case 40:case 53:case 56:
   for(let j=0;j<(id===56?9:id===40?4:5);j++){
    const s=j%2?k:-k,t=j*2.641+phase
    if(id===40){
     const h=Y-.313*r*j
     gilt(p,x-2.417*m,h,z,x+.431*m,h+sin(t)*1.161*m,z-.194,x+m*3.134,h+.186*m,z-.737,.181*r,j%2?ochre:mid,ivory,8)
    }else if(id===56){
     const th=(j-4)*.347+.129*sin(3*u+t)
     const h=m*1.963
     const X=x+sin(th)*h*1.344
     gilt(p,x,y,z,X+sin(t+u*8.31)*.913*r,Y+.608*h,z-.414,X,Y+h*cos(th),z-.84,.177*r,j%2?deep:mid,pink,11)
    }else{
     const X=x+s*m*(2.114+.891*cos(t)),h=Y+sin(t)*r*1.251
     const mx=x+.736*(X-x),my=y+cos(t)*m*1.067
     p.curve(x,y,z,mx,my,z-.741,X,h,z-.491,r*(id===29?.412:.226),dark,.931,0,0,.726,.023,13)
     p.curve(x,y+.083,z-.267,mx,my+.183,z-.801,X+.146,h,z-.673,.067*r,id===29?lapis:lit,.942,7)
     if(id===29)droplet(p,X,h,z-.614,.182*r,t+3.72*u,1.546,ink)
    }
   }
   break
  case 30:case 35:case 44:case 50:
   for(let s of sides){
    if(id===50){
     const q=x+s*1.376*m
     p.path([[q,Y-m,z,.034],[q,Y+m,z,.193*r],[x+.152*s,Y+m,z-.117,.071*r]],rouge,.951,0)
     p.path([[q,Y-.183*m,z-.271,.126*r],[q,Y-m,z-.162,.209*r],[x+.09*s,Y-m,z-.223,.041*r]],cinnabar,.943,0)
    }else if(id===44){
     const angle=5.371*u+(s<0?PI:0)
     const dx=cos(angle)*m,dy=sin(angle)*m
     p.ring(x,Y,z,1.921*m,1.38*m,.324*m,s<0?ivory:ink,.936,.583,.214*k,angle,PI,7,21,true)
     p.oval(x+1.114*dx,Y+.871*dy,z-.514,.259*m,.261*m,s<0?ink:ivory,.988,0,.43)
    }else{
     const style=id===35
     for(let j=0;j<(style?2:3);j++){
      const q=(m*(1.619-.361*j)),h=Y-styHeight(style,j,m)
      p.ring(x+s*m*(style?.684:.863),h,z-.271*j,q,q*(style?.944:.533),r*(.112-j*.026),j===0?deep:j%2?gold:mid,.93,style?.211:.727,
       -s*.328,s===1?-1.13:2.017,2.529,7,18,true)
     }
    }
   }
   break
 }
 p.al=old
}
const greenLeaf=[.053,.244,.153]
const oSign=i=>i===1?-1:1
const styHeight=(drum,j,m)=>drum?.036*m*j:.436*m*j
