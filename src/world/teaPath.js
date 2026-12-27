import {rng,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {spear} from './saplings.js'
import {beam,jewel,chain} from './toolkit.js'
import {piece} from './fabrication.js'
import {ridgeAt} from './azureLedge.js'

const {sin,cos,abs,min,max}=Math
const coal='#163b3a',ink='#20302d',moss='#568349',bark='#523827',wood='#805834',white='#e3cf9a',ochre='#bc7a39',dust='#d6a14a',cinnabar='#a13625'
const pair=[-1,1]
const verdant=['#194d41','#246050','#316a48','#5b8f48','#64974a','#8abe6e']
const far=['#163e37','#225a48','#386a3b','#517947','#71904a','#99a950']

function clump(b,index){
 const R=rng(165989+119*index),C=index===1?far:verdant
 const low=index===3
 for(let j=0;j<(low?4:5);j++){
  let root=(j-2)*.661+.481*R(),x=1.734*R()-.88,h=(low?3.78:11.34)*(.511+.612*R())
  let base=(.061+.037*R())*(low?.728:1)
  let lean=(R()-.54)*.512,tip=(R()-.5)*.437
  let sections=Math.floor(h*.737+5)
  const pt=u=>[x+lean*(.617*u+.527*u*u)*h,h*u,root+tip*h*u+.083*sin(u*4.114)]
  beam(b,pt(-.31),pt(0),base*1.079,C[j%2],base,6)
  for(let m=0;m<sections;m++){
   let u=m/sections,v=(m+1)/sections,r=base*(1-.814*u)
   const begin=pt(u),a=pt(v)
   beam(b,begin,a,r,C[j%3+1],r*.98,5)
   b.detail=true
   beam(b,[begin[0],begin[1]-.013,begin[2]],pt(u+.005),r*1.119,m%2?C[4]:'#909761',r*1.163,6)
   b.detail=false
   if(u<.34||m===sections-2||R()>.891)continue
   let angle=m*2.412+j*.931+R()*.261
   let reach=(.73+.637*R())*(low?.515:1)*(1.48-.783*u)
   let branch=t=>[a[0]+cos(angle)*t*reach,a[1]+(.481*t+.243*sin(t*2.617))*reach,a[2]+sin(angle)*reach*t]
   let cp=branch(.516),end=branch(1)
   chain(b,[[...a,.023],[...cp,.016],[...end,.008]],C[j%2],.015,3)
   for(let e=0;e<4;e++){
    let group=branch(.511+.15*e),dir=angle+(e%2?1:-1)*(.91-.171*e)
    let u=.332+.316*R(),h=(.331*R()-.066)*u
    let v=[group[0]+u*cos(dir),group[1]+h,group[2]+u*sin(dir)]
    b.detail=e%2===1
    beam(b,group,v,.014,C[2],.006,3)
    let tone=clamp((.69+R()*2.28+.997*e*.62)|0,0,4)
    for(let i=0;i<6;i++){
     b.detail=e%2===1||i>3
     let q=group.map((x,k)=>mix(x,v[k],.402+i*.119))
     let theta=dir+(i-2.5)*.317+.218*R(),w=.226+.461*R()
     let drop=w*(.311-.223*i-.291*R())
     let c=C[tone+(i%2)]
     spear(b,...q,theta,w,drop,.082+.033*R(),c,.864+.274*R())
    }
    b.detail=false
   }
  }
 }
}

export function bambooKit(make){
 for(let i=0;i<4;i++)make('arborBamboo'+i,b=>clump(b,i))
 make('lingTea',b=>{
  for(let k of pair)for(let z of pair)b.clad(skin.wood,k*.492,.031,z*.269,.094,.559,.098,bark)
  b.clad(skin.wood,0,.551,0,1.291,.122,.781,wood)
  b.prism(0,.665,0,1.164,.03,.677,ink)
  b.pole(.04,0,.694,.062,.172,dust,.173,11)
  jewel(b,.04,.858,0,.187,.143,.174,'#834330',14,6)
  b.pole(.04,0,.964,.043,.127,bark,.127,10)
  jewel(b,.04,1.033,0,.036,.036,.036,wood)
  chain(b,[[.212,.817,0,.063],[.266,.862,0,.041],[.316,.993,0,.022]],wood,.028,7)
  chain(b,[[-.124,.816,0],[-.249,.806,0],[-.279,.932,0],[-.11,.953,0]],bark,.026,5)
  for(let k of pair){
   b.pole(.451*k,.159,.695,.137,.067,white,.109,8)
   b.pole(.451*k,.159,.828,.011,.086,wood,.091,7)
   b.pole(k*1.212,0,.017,.346,.19,bark,.169,8)
   b.pole(k*1.212,0,.361,.097,.259,ochre,.271,8)
  }
 })
 make('hillKiosk',b=>{
  b.clad(skin.rock,0,-.86,0,10.02,.934,8.755,'#737971')
  b.clad(skin.brick,0,-.303,0,10.144,.323,8.883,'#adab8d')
  b.clad(skin.wood,0,.004,0,9.703,.142,8.544,'#a77550')
  for(let k of pair){
   for(let i=-1;i<=1;i++){
    let x=i*4.2,z=k*3.681
    b.pole(x,z,-11,16.617,.182,cinnabar,.174,8,skin.wood)
    b.pole(x,z,-.038,.481,.294,'#a4916d',.176,8)
    for(let h of [1.145,4.142])b.pole(x,z,h,.106,.199,dust,.199,8)
    for(let side of pair){
     beam(b,[x,3.976,z],[x+side*.973,4.736,z],.109,moss,.091,5)
     beam(b,[x,-3.996,z],[x+side*1.786,-.894,z],.147,bark,.133,4)
     b.clad(skin.lintel,x+side*.349,4.578,z,.823,.22,.611,cinnabar)
    }
    if(i===0||k<0)b.lantern(x+.541,3.769,z+.33,'#bd4c22',1.07)
   }
   b.clad(skin.lintel,0,4.756,k*3.69,10.291,.516,.48,'#257574')
   b.clad(skin.lintel,4.201*k,4.756,0,.546,.516,9.074,'#317978')
   b.clad(skin.rail,0,.197,k*3.763,8.361,.948,.189,wood)
   b.clad(skin.rail,k*4.19,.197,0,.174,.948,7.613,wood)
  }
  b.roof(0,5.282,0,12.663,11.135,3.319,'#244149','#9e8738',false,.813)
  for(let i=-1;i<=1;i++)b.clad(skin.screen,i*2.873,1.06,-3.64,2.734,3.716,.112,'#b8a371')
  b.clad(skin.lintel,0,4.243,3.978,3.176,.854,.136,ink)
  b.prism(0,4.274,4.092,2.973,.667,.089,'#385446')
  for(let x of [-.884,0,.884])b.prism(x,4.467,4.175,.189,.182,.041,dust)
 })
}

function teaWalk(o){
 const {t,at,terrain}=o
 const s=7006,k=1.291,p=t.sample(s,20.212,1.143)
 const angle=-p.heading-1.135
 at('hillKiosk',p,angle,k)
 for(let x of [-1,1]){
  let loc={x:p.x+cos(angle)*2.034*k*x+sin(angle)*1.961*k,y:p.y+.157*k,z:p.z-sin(angle)*2.034*k*x+cos(angle)*1.961*k}
  at('lingTea',loc,angle+.183*x,k)
 }
 // The ledge steps with the slope. Each foot is set below the actual bank.
 piece(o,'ledgesTea',b=>{
  const origin=6957,end=7061,n=26
  for(let i=0;i<n;i++){
   const a=mix(origin,end,i/n),z=a+4
   let h=t.sample(a).y+.666+sin(i*.173)*.427
   const loc=(d,x,y)=>{let w=ridgeAt(t,d,x,0);w[1]=h+y;return w}
   const board=(x0,x1,y,c,slot)=>{
    const l=loc(a,x0,y),r=loc(z,x0,y),A=loc(a,x1,y),B=loc(z,x1,y)
    b.quad(l,r,B,A,c,1,slot,[0,0,1,0,1,1,0,1])
    b.quad(l,r,loc(z,x0,y-.627),loc(a,x0,y-.627),bark,.791,skin.wood)
    b.quad(l,A,loc(a,x1,y-.627),loc(a,x0,y-.627),wood,.762,skin.wood)
   }
   let core=abs(a+2-s)<10
   board(12.41,core?25.63:15.38,0,wood,skin.wood)
   for(let x of [12.717,15.237]){
    const q=t.sample(a,x),y=terrain.at(q.x,q.z)
    b.pole(q.x,q.z,min(h-3,y-2.516),h-min(h-3,y-2.516)+(core?.93:1.157),.204,bark,.142,7,skin.wood)
    if(core&&x>14)continue
    b.pole(q.x,q.z,h+.964,.289,.177,ochre,.103,7)
    beam(b,loc(a,x,.981),loc(z,x,.793),.108,cinnabar,.108,6)
    beam(b,loc(a,x,.421),loc(z,x,.232),.078,wood,.078,5)
    for(let j=1;j<5;j++){
     let d=a+.8*j
     beam(b,loc(d,x,.23-.033*j),loc(d,x,.96-.033*j),.046,wood,.046,5)
    }
    if(i%4===1&&x>14){
     beam(b,loc(a,x,0),loc(a,x,3.286),.093,wood,.063,6)
     beam(b,loc(a,x-.683,3.251),loc(a,x+.42,3.274),.069,wood,.087,6)
     let q=loc(a,x-.461,2.657)
     b.lantern(...q,'#c1532c',1.083)
    }
    for(let m of pair)beam(b,loc(a,x,-3.293),loc(a+1.852*m,x,-.617),.091,bark,.142,5,skin.wood)
   }
  }
 })
}
export function riverTea(o){
 const {t,at,terrain,clear,model}=o
 const R=rng(559188)
 for(let i=0;i<4;i++){
  const a=model['arborBamboo'+i],b=model['arborBamboo'+i+'_sprigs']
  a.reach=i===3?91:141
  if(b)b.reach=82
 }
 // Short sprays hide the toe of a slope. Long stems lean over the
 // bamboo rail, with leaves above the height of an airborne cockpit.
 function line(start,end,side,gap,kind,near=14.41,swell=3.076){
  for(let s=start+R()*2.841;s<end;s+=gap*(.544+.86*R())){
   let x=side*(near+swell*R())
   let p=t.sample(s,x),h=terrain.at(p.x,p.z),edge=t.sample(s).y
   if(h<edge-16.423||h>edge+26)continue
   let h0=h-edge
   let low=kind===3,spine=kind===1
   let w=spine?min(1.243,1-h0*.028)*(.737+.459*R()):low?.63+.517*R():.643+R()*.262
   let v=low?w:kind===0?.393+R()*.531:w*(.891+.463*R())
   let style=low?3:Math.floor(R()*3)
   if(!clear.rim(p,w*(low?1.822:2.497)))continue
   p.y=h-.092*w
   let yaw=-p.heading+1.571*(R()-.499)
   const spread=clear.rim(p,w*3.42)?w:w*.723
   at('arborBamboo'+style,p,yaw,spread,v,spread*.916)
   if(!spine&&R()>.571)at('arborFern'+Math.floor(R()*3),p,yaw,w*1.271,w*1.768,w*1.166)
  }
 }
 for(let args of [
  [6341,6391,-1,5.81,1],[6404,6443,1,5.33,1],[6469,6528,1,6.147,1],
  [6389,6436,1,4.21,3],[6463,6537,1,3.389,3],[6563,6592,1,3.414,0],
  [6639,6716,1,4.641,1],[6626,6755,1,4.079,3],[6671,6745,-1,6.617,1,18.291,12],
  [6737,6821,-1,3.741,1],[6751,6830,-1,3.13,3],[6861,6975,-1,3.964,1],
  [6863,6989,-1,3.366,3],[6982,7052,-1,5.277,0],[6947,6992,1,6.11,1,21,14],
  [7018,7086,1,7.16,1,21,7],[7072,7103,1,2.792,3],[7131,7227,1,6.416,0],
  [7191,7264,1,3.914,3],[7041,7113,-1,6.426,0,18,8]
 ])line(...args)
 for(let [a,z,k] of [[6328,6381,1],[6446,6714,-1],[6701,6761,1],[6910,7073,1],[7067,7286,-1]]){
  for(let i=0;i<(z-a)/3.144;i++){
   let d=mix(a,z,R()),x=k*(17.642+R()*43.022)
   let w=6.287+R()*10.171,q=t.sample(d,x),h=terrain.at(q.x,q.z)
   if(d>6945&&d<7017&&x<30||h<1.5||!clear.rim(q,max(7,w*.703)))continue
   let yaw=-q.heading+TAU*R()
   q.y=h-.11*w
   const wide=min(w,max(4.332,(abs(x)-12.613)*.714))
   at('arborPine'+(i%4),q,yaw,wide*.824,w,wide*.761)
   if(R()<.42){
    let d=w*.47
    at('qStone'+(i%4),q,yaw,d,.803*d,d*.942)
   }
  }
 }
 teaWalk(o)
}
