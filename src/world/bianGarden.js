import {PI,TAU} from '../util.js'
import {rng,mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {chain,beam,jewel,carved} from './toolkit.js'
import {spear,catkin,leaves} from './saplings.js'
const {sin,cos,abs,pow,max}=Math
const bark='#503022',char='#322128',umber='#704126',cream='#f8c9af',white='#fff2cf',gold='#efb85d',petal='#c85147'
const willow=['#473329','#18312d','#365047','#66783b','#aba556']
const plum=['#3d2625','#4a1824','#8b302c','#d96756','#f2af88']

function trunk(b,path,color=bark){
 carved(b,path,color,.242,9,3,skin.wood)
 for(let j=0;j<8;j++){
  const a=j*.7854
  const pt=(t,r,y)=>[cos(a+.116*t)*t+.1,y,sin(a+.116*t)*t+.04,r]
  carved(b,[pt(.171,.321,.619),pt(.552,.204,.368),pt(1.386,.087,.071),pt(2.33,.011,-.683)],color,.161,6,2)
 }
}
function willowBody(b,seed){
 const R=rng(43916+seed)
 const path=[[.027,-1.983,0,.641],[.046,.507,.06,.441],[-.441,1.672,-.156,.343],[-.57,2.637,.071,.326],[.229,3.772,.164,.288],[.786,4.417,-.104,.236],[.426,5.601,.261,.19],[.112,6.278,.463,.169],[-.619,7.151,.294,.118],[-.891,8.282,-.214,.097],[-.648,9.7,-.03,.019]]
 trunk(b,path)
 for(let i=0;i<16;i++){
  let a=i*2.417+.034*seed,l=2.92+R()*1.326
  let root=path[2+(i>>1)],h=1.872+R()*1.723
  let at=(t,r=0,f=0)=>[root[0]+l*t*cos(a+f),root[1]+h*(.191*t+.793*sin(1.543*t)),root[2]+l*t*sin(a+f),r]
  const tip=at(1,.013)
  carved(b,[[...root.slice(0,3),.147],at(.31,.121,-.14),at(.642,.083,.06),at(.849,.037,.02),tip],i%3?bark:umber,.09,5,2)
  for(let j=0;j<4;j++){
   let theta=a+(j%2?-1:1)*(.421+j*.634)+R()*.619
   let f=j===0?.99:.493+.453*R(),s=at(f,.061),w=.44+R()*.511
   let t=[s[0]+cos(theta)*w,s[1]+R()*.971,s[2]+sin(theta)*w,.013]
   let middle=[mix(s[0],t[0],.48),mix(s[1],t[1],.5)+.18,mix(s[2],t[2],.5),.033]
   chain(b,[s,middle,t],bark,.041,4)
   // A sparse cap, with individually bowed shoots, paired furled leaves
   // and exposed wood. Do not fill the open silhouette between shoots.
   if(j%2===0)leaves(b,R,t,.651,.386,theta,willow,1,1)
   for(let n=0;n<3;n++){
    let d=theta+n*2.242+.176*R()
    let end=[t[0]+cos(d)*.44,t[1]+R()*.271,t[2]+sin(d)*.44,.011]
    beam(b,t,end,.024,willow[2],.013,3)
    const reach=Math.min(end[1]-.27,2.282+R()*3.916)
    b.detail=n===2
    catkin(b,R,...end.slice(0,3),d,reach,.617+R()*.314,willow,n!==1)
    b.detail=false
   }
   for(let n=0;n<7;n++){
    const theta=a+n*2.31
    b.detail=n>2
    spear(b,t[0],t[1],t[2],theta,.429+R()*.561,.378-.872*R(),.112,willow[1+n%4],1.034)
   }
   b.detail=false
  }
 }
}
function flower(b,R,p,tint,r){
 const a=R()*TAU,slant=R()*1.41
 let u=cos(a),v=sin(a),g=cos(slant),f=sin(slant)
 const point=(a,q,h)=>{
  let x=q*cos(a),y=q*sin(a)
  return [p[0]+r*(x*u+v*(y*g-h*f)),p[1]+r*(y*f+h*g),p[2]+r*(x*v-u*(y*g-h*f))]
 }
 for(let j=0;j<5;j++){
  let alpha=a+j*TAU/5
  let tip=point(alpha,1.022,.413+R()*.37)
  b.quad(p,point(alpha-.641,.682,.214),tip,point(alpha+.653,.741,.286),tint,.821+.32*R(),42,[.5,0,0,.4,.5,1,1,.4])
 }
 if(R()>.27)b.quad(point(0,.314,.193),point(1.57,.341,.23),point(3.142,.313,.35),point(4.71,.344,.219),R()<.411?gold:white,1.86,42)
}
function flowering(b,seed){
 const R=rng(367184+seed)
 const path=[[.047,-2.3,0,.544],[.139,.338,.081,.42],[-.391,1.607,.168,.347],[-.446,2.462,-.036,.336],[.731,3.179,-.144,.246],[.564,4.327,.023,.201],[1.453,5.41,.219,.162],[1.342,6.174,-.21,.117],[.321,7.169,-.05,.091],[.516,8.7,.364,.012]]
 trunk(b,path,char)
 for(let i=0;i<15;i++){
  let root=path[2+Math.floor(.46*i)],a=i*2.317+.071*seed
  let wide=i>12?1.732+R()*1.51:2.341+R()*1.772,up=.617+R()*1.667
  let pt=(t,h,r,f=0)=>[root[0]+cos(a+f)*wide*t,root[1]+t*up+h,root[2]+sin(a+f)*wide*t,r]
  let fork=pt(.387,.16,.112),claw=pt(.813,-.218,.052,.107),end=pt(1,.226,.014)
  carved(b,[pt(0,0,.149),fork,pt(.547,.044,.082,-.032),claw,pt(.943,-.113,.034,.035),end],i%3===0?bark:char,.127,6,3)
  for(let j=0;j<6;j++){
   let th=a+2.263*j+R()*.381,s=j<2?fork:j===2?claw:end
   const span=.947+R()*.772,h=R()*.966+.41
   const tip=(t,r)=>[s[0]+span*t*cos(th+.183*t),s[1]+h*t+.176*sin(6.289*t),s[2]+span*t*sin(th-.114*t),r]
   let e=tip(1,.012)
   chain(b,[[...s.slice(0,3),.054],tip(.517,.034),tip(.837,.018),e],j%2?bark:char,.051,4)
   if(j===0||j===3||j===5)leaves(b,R,tip(.824,.02),.728,.558,th,plum,1,1)
   for(let l=0;l<5;l++){
    let p=tip(.19+l*.168,.026),f=th+.371+l*2.391
    const far=[p[0]+cos(f)*.422,p[1]+.271+.083*l,p[2]+sin(f)*.41]
    b.detail=l===1||l===3
    beam(b,p,far,.022,char,.011,3)
    // The buds follow the branch instead of a billboard plane.
    const tone=l%2?cream:R()>.33?petal:'#ef8d76'
    if(l%2===0){
     let t=far
     b.quad([t[0]-.147,t[1]-.063,t[2]], [t[0]-.026,t[1]+.222,t[2]-.121],[t[0]+.191,t[1],t[2]+.021],[t[0],t[1]-.141,t[2]+.19],tone,1.29,44)
    }
    b.detail=true
    const r=.104+R()*.127
    flower(b,R,far,tone,r)
    if(l%2===0){
     flower(b,R,[mix(p[0],far[0],.479),mix(p[1],far[1],.48),mix(p[2],far[2],.48)],R()>.46?cream:petal,r*.783)
     spear(b,p[0],p[1],p[2],f+.772,.222,.15,.209,plum[1],.944)
    }
    b.detail=false
   }
  }
 }
}
export function bianGarden(b,willow,seed=0){
 b.river=true;b.lazyShade=true
 if(willow)willowBody(b,seed)
 else flowering(b,seed)
}
