import * as T from 'three'
import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {articulate,buildPart} from './movingPart.js'
import {beam,chain,jewel,relief,carved} from './toolkit.js'
import {lines,glideLane,strideAt} from './ribbonCourt.js'
import {fabric} from './windSleeves.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {mod,clamp,smooth} from '../data.js'

const {cos,sin,sqrt,abs,atan2,hypot}=Math
const red='#bc2922',carmine='#f53b24',gold='#e7a52e',cream='#ffe7a2'
const ink='#191720',black='#271c1e',navy='#233a53',slate='#202b3b',fur='#655048',paper='#f1debc'
const complexion='#f3b785',umber='#622b20',bronze='#925225',both=[-1,1]
const dyes=[[red,gold,carmine],['#226993',cream,'#35a8bf'],[gold,red,'#f6dc8f'],[paper,'#312a44','#e1fdff']]

function bearer(b,group,role){
 const [coat,rim,ribbon]=dyes[group],flag=role===0,arm=role===1?1:-1
 // Padded split tunic. The inflated upper sleeve ends at a separate
 // dark cuff. A braided sash binds the back flag and the two quivers.
 for(let i=0;i<24;i++){
  let a=i*TAU/24,d=(i+1)*TAU/24
  const p=(u,z,y,x=0)=>[x+z*sin(u),y,.766*z*cos(u)+.1*Math.max(0,-y/.42)]
  const line=(y,h,w,v,c,s=1)=>{
   const qu=(t,r,l)=>p(t,r,l-.034*cos(t*4)*Math.max(0,-y/.43))
   b.quad(qu(a,w,y),qu(d,w,y),qu(d,v,h),qu(a,v,h),c,s*(.921+.233*cos(a)+.046*sin(6*a)),skin.cloth)
  }
  line(-.33,-.292,.386,.387,rim)
  line(-.292,.131,.391,.229,coat)
  line(.131,.173,.253,.256,rim)
  line(.161,.271,.258,.244,ink)
  line(.27,.573,.245,.313,coat)
  line(.573,.653,.315,.242,ribbon)
  line(.653,.713,.243,.124,navy)
 }
 jewel(b,0,.192,-.2,.056,.06,.024,gold,7,4)
 for(let k of both){
  beam(b,[k*.185,.683,-.139],[-.067*k,.218,-.205],.027,rim,.017,5)
  beam(b,[k*.176,.679,.144],[-.114*k,.116,.183],.043,navy,.033,5)
  let shoulder=[.267*k,.555,.006],elbow=k===arm?[k*.573,.298,-.083]:[k*.612,.492,.131]
  let hand=k===arm?(flag?[.601*k,.626,-.446]:[k*.676,.241,-.467]):[k*.842,.298,.288]
  beam(b,shoulder,elbow,.145,coat,.109,9,skin.cloth)
  jewel(b,...shoulder,.144,.151,.133,coat,8,5)
  jewel(b,...elbow,.116,.124,.114,coat,8,5)
  beam(b,elbow,hand,.113,coat,.076,9,skin.cloth)
  const cuff=elbow.map((a,i)=>a*.41+hand[i]*.59)
  beam(b,cuff,hand,.123,navy,.086,7)
  beam(b,cuff,cuff.map((a,i)=>a*.64+hand[i]*.36),.123,gold,.112,7)
  jewel(b,...hand,.066,.075,.094,black,7,5)
 }
 jewel(b,0,.855,-.079,.152,.194,.153,complexion,12,8)
 for(let k of both){
  jewel(b,k*.147,.844,-.094,.031,.053,.038,complexion,7,5)
  beam(b,[k*.031,.874,-.213],[k*.102,.887,-.195],.012,ink,.011,5)
  beam(b,[k*.039,.852,-.221],[k*.083,.861,-.2],.008,umber,.009,5)
 }
 jewel(b,0,.825,-.221,.023,.038,.027,complexion,6,5)
 beam(b,[-.035,.775,-.209],[.038,.775,-.209],.009,umber,.008,5)
 // Upturned fur brim, vermilion silk tassel and gilt finial.
 b.pole(0,-.064,.899,.112,.186,ink,.224,11)
 b.pole(0,-.064,1.004,.044,.228,fur,.218,12)
 b.pole(0,-.064,1.048,.093,.205,carmine,.078,12,skin.cloth)
 b.pole(0,-.064,1.123,.054,.054,bronze,.081,8)
 jewel(b,0,1.192,-.064,.05,.047,.055,gold,9,6)
 for(let j=0;j<7;j++){
  let u=TAU*j/7
  beam(b,[0,1.139,-.064],[.204*sin(u),1.047,.222*cos(u)-.064],.012,red,.024,4)
 }
 for(let j=0;j<8;j++)jewel(b,0,.909-.076*j,.054+.076*j,.047-.002*j,.065,.062,ink,7,4)
 beam(b,[0,.421,.548],[0,.225,.77],.043,red,.016,5)
 if(flag){
  beam(b,[-.516,-.137,-.216],[-.711,2.383,-.851],.043,bronze,.023,7)
  jewel(b,-.712,2.397,-.85,.061,.083,.068,gold)
  beam(b,[-.649,1.312,-.626],[-.718,2.508,-.879],.037,red,.019,5)
  beam(b,[-.241,.074,.123],[-.154,1.67,.714],.036,umber,.031,6)
 }else{
  beam(b,[.196,.036,.181],[.272,1.117,.664],.119,umber,.133,7)
  for(let i=0;i<4;i++){
   let x=.25+(i-1.5)*.064
   beam(b,[x,1.047,.615],[x+(i-1.5)*.064,1.416+.043*i,.791],.014,gold,.017,4)
   beam(b,[x,1.327,.734],[x+(i-1.5)*.067,1.442+.051*i,.786],.043,i%2?red:paper,.024,5)
  }
  const bow=[[.724,-.382,-.339],[.841,-.19,-.649],[.746,.111,-.503],[.637,.356,-.481],[.684,.744,-.671],[.401,.966,-.363]].map(([x,y,z])=>[arm*x,y,z])
  carved(b,bow,bronze,.027,5,3)
  beam(b,bow[0],bow[5],.008,cream,.008,4)
 }
}

function legSet(o){
 const thigh=buildPart(o,'hunterCoat',b=>{
  b.pole(0,0,0,.545,.142,navy,.104,9,skin.cloth)
  jewel(b,0,.491,0,.113,.119,.107,navy,7,5)
 })
 const shin=buildPart(o,'hunterLeg',b=>{
  b.pole(0,0,.016,.489,.106,black,.078,9)
  b.pole(0,0,.088,.107,.126,navy,.114,8)
  b.pole(0,0,.132,.032,.121,bronze,.119,8)
 })
 const skate=buildPart(o,'hunterSkate',b=>{
  jewel(b,0,-.031,-.036,.092,.077,.19,ink,10,5)
  jewel(b,0,-.011,-.181,.086,.067,.072,black,8,5)
  b.prism(0,-.098,-.036,.143,.029,.363,bronze)
  b.prism(0,-.117,-.037,.023,.029,.418,'#9aaebe')
  carved(b,[[0,-.128,-.241],[0,-.112,-.276],[0,-.086,-.29],[0,-.073,-.278]],paper,.012,5)
 })
 return [thigh,shin,skate]
}

const vec=(x,y,z)=>({x,y,z})
// Align the model's +Y axis with the knee-to-ankle vector in the
// skater's frame. Neither foot has to follow the torso's turn.
function axis(move,a,b,matrix){
 const [x,y,z]=b.map((v,i)=>v-a[i])
 move(vec(...a),0,1,-atan2(x,hypot(y,z)),atan2(z,y),matrix)
}
export function flagRun(o){
 let limbs=legSet(o),ribbons=fabric(o),scratch=new T.Vector3(),p=scratch.clone(),q=p.clone()
 let groups=lines.map((d,i)=>{
  const track=glideLane(o.t,d)
  const members=Array.from({length:d.count},(_,m)=>{
   const role=m%3,colour=(d.color+Math.floor(m/3))%4
   const stance=buildPart(o,'skate'+role+'_'+colour,b=>bearer(b,colour,role))
   const root=vec(671,-1150,142)
   const body=articulate(o,stance,root)
   const flag=role===0?ribbons.cut(17,.664,dyes[colour][0],dyes[colour][2],3,true):null
   const legs=both.map(()=>limbs.map(part=>articulate(o,part,root)))
   return {m,body,flag,legs}
  })
  return {i,d,track,members}
 })
 ribbons.build()
 const spray=foil(o,406,['#d9f7ff','#6baacf','#f4f8fb','#dedec2','#ccf8fb']),cuts=filament(o,59)
 const root=new T.Object3D(),main=new T.Object3D(),turn=new T.Matrix4()
 const temp=new T.Vector3()
 const prev=new T.Vector3(),brink={x:0,y:0,z:0,right:1,sin:0}
 let inside=false
 return r=>{
  let s=mod(r.me.s,o.t.L)
  let visible=s>4355&&s<5790
  if(!visible&&!inside)return
  inside=visible
  let t=r.t
  let eye=o.t.sample(s,r.me.x)
  for(let {i,d,track,members} of groups){
   for(let {m,body,flag,legs} of members){
    const x=t*d.speed+d.phase*track.len-m*d.gap+.174*sin(t*.61+m*4.386)
    const amp=1.262+.061*cos(m*7.216)
    track.at(x,p);track.at(x+.74,q)
    const yaw=atan2(p.x-q.x,p.z-q.z)
    track.at(x+1.941,scratch)
    const bend=clamp(sin(atan2(q.x-scratch.x,q.z-scratch.z)-yaw)*1.4,-.256,.256)
    const phase=t*(6.683-.157*i)+.716*m+.10*cos(.397*t+3.16*m)
    const near=visible&&(p.x-eye.x)**2+(p.z-eye.z)**2<134**2
    const k=sin(phase),v=cos(phase)
    p.x+=.116*k*cos(yaw);p.z-=.116*k*sin(yaw)
    root.position.copy(p);root.rotation.set(0,yaw,0,'YXZ');root.scale.setScalar(amp);root.updateMatrix()
    main.position.set(.087*k,.882+.054*v*v,0)
    main.rotation.set(-.217-.052*k,.123*v,.072*k+bend,'YXZ')
    const l=main.rotation
    body(main.position,l.y,1,l.z,l.x,root.matrix)
    if(flag&&visible){
     main.updateMatrix()
     turn.multiplyMatrices(root.matrix,main.matrix)
     for(let j=0;j<=flag.count;j++){
      let u=j/flag.count
      let angle=t*6.362-u*7.56+m*1.33
      scratch.set(-.694+.237*u*sin(angle)-.179*u,1.924+.287*u*cos(angle*.688)-.363*u,-.749+u*2.708)
      scratch.applyMatrix4(turn)
      flag.section(j,scratch,1.-.668*u,.44*cos(angle)*u)
     }
    }
    for(let j=0;j<2;j++){
     let [thigh,shin,skate]=legs[j],side=both[j]
     const {hip,knee,foot,far,lift}=strideAt(phase,side)
     axis(thigh,hip,knee,root.matrix)
     axis(shin,knee,foot,root.matrix)
     skate(vec(...foot),-.14*side*(1-far),1,.09*side*lift,-.358*lift,root.matrix)
     if(near&&side*v<0){
      temp.set(foot[0],foot[1]-.132,foot[2]).applyMatrix4(root.matrix)
      const ox=temp.x,oz=temp.z
      const right=cos(yaw),up=-sin(yaw)
      const offX=ox-p.x,offZ=oz-p.z
      const d0=5.841+.66*sin(m*2.131)
      cuts.brush(f=>{
       track.at(x-f*d0,prev)
       let u=offX+right*(side*.171*sin(f*PI*1.592+.485)-k*f*.191)
       let w=offZ+up*(side*.171*sin(f*PI*1.592+.485)-k*f*.191)
       return prev.set(prev.x+u,17.141,prev.z+w)
      },right,up,2,.069,.314,phase)
      brink.x=ox;brink.y=17.127;brink.z=oz;brink.right=right;brink.sin=up
      let sprayAmount=abs(v)*.674+.327
      for(let n=0;n<9;n++){
       let seed=m*1.714+n*6.188,f=mod(phase*.562+n*.386,1)
       let w=.037*(1-f*f)*sprayAmount
       spray.leaf(brink,side*f*(.476+.311*cos(seed*5.83)),.352*sprayAmount*sin(PI*f)*(.65+.32*cos(4*seed)),.131+f*(.463+.857*abs(sin(seed))),w,w*1.83,seed,seed*3,n%5,.871-f*.37)
      }
     }
    }
   }
  }
  spray.flush();cuts.end()
  ribbons.refresh(visible)
 }
}
