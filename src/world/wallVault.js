import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {piece} from './fabrication.js'
import {beam,chain,jewel} from './toolkit.js'
import {nineWaters} from './waterGates.js'
import {icicle} from './hoarfrost.js'

const {sin,cos,abs,sqrt,hypot}=Math,pair=[-1,1]
const ink='#1c2c45',rock='#364662',blue='#5a7592',jade='#1b6b71',ice='#8ccac8'
const gold='#c58940',honey='#ffda8c',paper='#ffe6ad',red='#972f23',oak='#603129',brown='#442e30'
const snow='#e9f6ff',frost='#b9d7ec',glaze='#789ab9',shade='#243752',dark='#291918'
const stone=['#465779','#486081','#586e83','#475771','#607595','#6d7995','#475c77']
const uv=(w,h)=>[0,0,w,0,w,h,0,h]
const hypot2=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
function paving(b,a,c,d,e,tint,s=1,tile=skin.brick,scale=.21){
 b.quad(a,c,d,e,tint,s,tile,uv(hypot2(a,c)*scale,hypot2(c,d)*scale))
}
// The far and near springings are sampled in the coordinate frame of
// the upper deck. The soffit remains level across the cambered wall.
function frame(t,s,route=0){
 const scale=t.forks[route-1]?.scale||1
 const at=d=>t.sample(s+d/scale,0,0,{},route)
 const axis=(d,k,y,side=0,follow=false)=>{
  const p=at(d),x=k*((k<0?p.left:p.rightEdge)+side)
  return [p.x+p.right*x,(follow?p.y+x*p.bank:0)+y,p.z+p.sin*x]
 }
 const lip=(d,k,y,side=0)=>axis(d,k,y,side,true)
 return {axis,lip,at}
}
function vault(o,s,r,h,crown,tall=false){
 const {t,lights}=o, {axis,lip,at}=frame(t,s)
 const R=rng(23+Math.floor(s*5)),spring=crown-h,barrel=(d,x)=>axis(d,x,spring+h*sqrt(Math.max(0,1-(d/r)**2)),-.312)
 const count=s<7600?57:69,steps=7
 piece(o,'snowVault_'+Math.round(s),b=>{
  for(let i=0;i<count;i++){
   const u=PI*i/count,v=PI*(i+1)/count
   const d=r*cos(u),D=r*cos(v)
   for(let j=0;j<steps;j++){
    let k=-1+2*j/steps,K=k+2/steps
    const brightness=.615+.13*R()+.23*abs(k)
    paving(b,barrel(d,k),barrel(D,k),barrel(D,K),barrel(d,K),stone[(j%2+i)%7],brightness,skin.brick,.24)
   }
   for(let k of pair){
    const face=(a,g,f)=>axis((r+g)*cos(a),k,spring+(h+g)*sin(a),-.311+f)
    const top=p=>lip(p,k,-1.483,-.329)
    // Taper the spandrels towards the keystone. Keystones alternate
    // sawn pale faces with the darker, longer radial blocks.
    const first=face(u,1.388,0),last=face(v,1.388,0)
    const a=(r+1.388)*cos(u),c=(r+1.388)*cos(v)
    paving(b,first,last,top(c),top(a),tall?rock:blue,.923+.08*R())
    let tone=R(),z=.44+.087*R()
    for(let [lo,hi,f,col] of [[0,.267,.348,ink],[.258,1.218,z,stone[i%7]],[1.207,1.431,.379,glaze]]){
     let A=face(u,lo,f),B=face(v,lo,f),C=face(v,hi,f),E=face(u,hi,f)
     let e=lo===.258?.91+.27*tone:1
     paving(b,A,B,C,E,col,e,skin.wall,.681)
     paving(b,A,B,face(v,lo,0),face(u,lo,0),col,.681)
     paving(b,E,C,face(v,hi,0),face(u,hi,0),col,1.08)
     paving(b,E,A,face(u,lo,0),face(u,hi,0),col,.758)
     paving(b,B,C,face(v,hi,0),face(v,lo,0),col,.762)
    }
    if(i===Math.floor(count/2)){
     let p=face((u+v)/2,.755,.589)
     jewel(b,...p,.822,1.064,.822,jade,10,7)
     jewel(b,...face((u+v)/2,.771,1.037),.49,.567,.49,honey,9,5)
    }
    if(sin(u)>.26){
     const p=face(u,1.38,.393),q=face(v,1.38,.393)
     beam(b,p,q,.145,snow,.141,6)
     if(R()>.151){
      const a=face(u,1.332,.638)
      icicle(b,...a,.069+.139*R(),.294+2.381*R()**2,.15*R(),.14*R(),true,true)
     }
    }
    // At the inside of the barrel the final strip meets this same edge.
    // The outer face is bevelled separately to read against the snow.
   }
  }
  for(let k of pair){
   const rate=Math.ceil((r+2)*2/2.4)
   for(let i=0;i<rate;i++){
    let d=mix(-r-1.388,r+1.388,i/rate),D=mix(-r-1.388,r+1.388,(i+1)/rate)
    for(let [w,z,h,c] of [[-.211,-1.941,.514,ink],[.021,-2.313,.245,blue],[.168,-1.88,.176,glaze],[.014,-1.631,.14,gold]]){
     const q=(p,H)=>lip(p,k,z+H,w)
     paving(b,q(d,0),q(D,0),q(D,h),q(d,h),c,1,skin.wall)
     paving(b,q(d,0),q(D,0),lip(D,k,z,-.38),lip(d,k,z,-.38),c,.654)
     paving(b,q(d,h),q(D,h),lip(D,k,z+h,-.38),lip(d,k,z+h,-.38),c,1.041)
    }
   }
  }
 })
}

function heels(o,s,r,end,spring,route=0){
 const {t,terrain,lights}=o,{axis,lip,at}=frame(t,s,route)
 for(let sign of pair){
  piece(o,'sleeperBank_'+Math.floor(s)+'_'+sign,b=>{
   const foot=d=>{
    let y=99
    for(let k of [-1.1,-.6,0,.6,1.1]){
     const q=axis(d,k,0)
     y=Math.min(y,terrain.at(q[0],q[2]))
    }
    return Math.min(y-8.71,spring-18.2)
   }
   const xs=route?-.52:-.309
   const left=sign*r,start=sign*(r+(route?0:1.388))
   const low=foot(left)
   paving(b,axis(left,-1,low,.76),axis(left,1,low,.76),axis(left,1,spring,xs),axis(left,-1,spring,xs),blue)
   if(route)paving(b,axis(left,-1,spring,xs),axis(left,1,spring,xs),lip(left,1,-1.553,xs),lip(left,-1,-1.553,xs),rock)
   for(let k of pair){
    if(!route){
     const x=axis(left,k,spring,xs),y=axis(start,k,spring,xs)
     paving(b,x,y,axis(start,k,foot(start),.76),axis(left,k,low,.76),rock)
    }
    const D=sign*end
    if(k<0){
     const y=foot(D)
     paving(b,lip(D,-1,-1.532,xs),lip(D,1,-1.532,xs),axis(D,1,y,.76),axis(D,-1,y,.76),rock)
    }
    let n=Math.ceil(abs(end*sign-start)/2.3)
    for(let i=0;i<n;i++){
     let u=mix(start,sign*end,i/n),v=mix(start,sign*end,(i+1)/n)
     const p=lip(u,k,-1.49,xs),q=lip(v,k,-1.49,xs)
     const l=axis(u,k,foot(u),.76),f=axis(v,k,foot(v),.76)
     b.quad(p,q,f,l,blue,.862,skin.brick,[u*.246,p[1]*.237,v*.246,q[1]*.237,v*.246,f[1]*.237,u*.246,l[1]*.237])
     for(let [offset,depth,w,col] of [[.338,2.36,.319,ink],[.489,2.733,.107,frost],[.071,3.195,.215,rock]]){
      beam(b,lip(u,k,-depth,offset),lip(v,k,-depth,offset),w,col,w,5,skin.wall)
     }
    }
    for(let j=0;j<3;j++){
     const a=axis(left,k,spring-j*.74,.361),e=axis(left+sign*1.79,k,spring-j*.74,.338)
     beam(b,a,e,.331,j===0?frost:ink,.321,5,skin.wall)
    }
   }
  })
 }
}

function timber(o,s,route,r){
 const {t,lights}=o,{axis,lip,at}=frame(t,s,route)
 const n=16,step=2*r/n
 piece(o,'sleepingTruss_'+Math.round(s),b=>{
  for(let i=0;i<=n;i++){
   let d=i*step-r,top=k=>lip(d,k,-2.316,.324)
   beam(b,top(-1),top(1),.613,i%2?brown:oak,.611,8,skin.wood)
   if(i%4===0){
    for(let k of pair){
     let p=lip(d,k,-2.55,.776)
     b.pole(p[0],p[2],p[1]-.495,.621,.332,red,.368,8)
     b.pole(p[0],p[2],p[1]-1.171,.834,.371,honey,.376,8,skin.lamp)
     b.pole(p[0],p[2],p[1]-1.344,.291,.432,red,.412,8)
     b.pole(p[0],p[2],p[1]-1.759,.476,.091,red,.023,6)
     lights.push({x:p[0],y:p[1]-1.027,z:p[2]})
    }
   }
   for(let k of pair){
    let ring=(v,lower=0,delta=0)=>lip(v,k,lower?-6.91-3.546*(v/r)**4:-2.473,delta-.271)
    beam(b,ring(d),ring(d,1),.282,red,.269,8,skin.wood)
    if(i<n){
     const e=d+step
     for(let j=0;j<=1;j++){
      beam(b,ring(d,j),ring(e,j),j?.344:.534,oak,j?.344:.534,8,skin.wood)
      beam(b,ring(d,j,.479),ring(e,j,.479),.126,j?red:frost,.126,5)
      beam(b,ring(d,j),ring(e,1-j),.198,j?red:brown,.18,8,skin.wood)
     }
    }
    for(let j=0;j<=1;j++){
     let p=ring(d,j,.447)
     jewel(b,...p,.263,.254,.27,gold,7,5)
    }
    if(i===4||i===12){
     let m=ring(d,1),p=ring(i===4?-r:r,1)
     let q=[p[0],p[1]-8.746,p[2]]
     beam(b,m,q,.635,brown,.752,9,skin.wood)
    }
   }
  }
 })
}
export function winterBridges(o){
 const frameArch=(s,r,h,c,l,high)=>{
  vault(o,s,r,h,c,high)
  heels(o,s,r,l,c-h)
 }
 frameArch(5664,52.6,7.36,27.43,81.7)
 vault(o,7309.5,23.2,15.325,24.087)
 nineWaters(o,frame(o.t,7309.5))
 frameArch(8070,32.85,33.468,63.612,62.3,true)
 timber(o,8112,6,25.73)
 heels(o,8112,25.73,37.71,54.3,6)
 for(let [a,h,r=0] of [[4697,4777],[5414,5494],[7076,7170],[7720,8070,6],[8153,8289,6],[9646,9888.41],[10516,10902]])spars(o,a,h,r)
}

// Lapped girders descend with the ski slope. Each pier is founded
// separately, and the last strut stops just short of the takeoff.
function spars(o,a,h,r){
 const {t,terrain}=o,{lip}=frame(t,a,r)
 const span=(h-a)*(t.forks[r-1]?.scale||1)
 const bays=Math.max(2,Math.round(span/(r?17.4:20.2))),pitch=span/bays
 const cut=h>9887&&h<9889,wide=!r
 const joint=(j,u,k)=>lip(j*pitch+.14+u,k,-2.47,-.341)
 for(let lo=0;lo<bays;lo+=5)piece(o,'timberBent_'+a+'_'+lo,b=>{
  for(let j=lo;j<Math.min(lo+5,bays);j++){
   for(let e=0;e<=Number(j===bays-1);e++){
    const i=j+e
    const d=i*pitch+(i===0?.361:i===bays?(cut?-1.184:-.282):0)
    const at=(k,z=0,s=0)=>lip(d+s,k,z-2.574,.021)
    let ends=[at(-.78),at(.78)]
    const fy=ends.map(p=>terrain.at(p[0],p[2]))
    if(Math.max(ends[0][1]-fy[0],ends[1][1]-fy[1])<.941)continue
    beam(b,at(-1),at(1),.824,brown,.824,8,skin.wood)
    for(let k of pair){
     const m=.739*k,p=at(m),g=fy[k<0?0:1],height=p[1]-g
     if(height<=.384)continue
     const toe=at(.811*k,-height-5.266)
     const brace=at(m,-Math.min(6.321,height*.627))
     beam(b,p,toe,wide?.912:.596,oak,wide?1.229:.81,8,skin.wood)
     beam(b,brace,at(-.247*k),wide?.42:.264,red,.301,7,skin.wood)
     for(let l of pair){
      if(!i&&l<0||i===bays&&l>0)continue
      beam(b,brace,at(m,.37,l*5.414),.396,oak,.283,7,skin.wood)
     }
     if(height>5.117){
      const z=g+Math.min(2.331,height*.273)
      const x=mix(p[0],toe[0],(p[1]-z)/(p[1]-toe[1])),y=mix(p[2],toe[2],(p[1]-z)/(p[1]-toe[1]))
      b.pole(x,y,g-6.32,z-g+6.32,wide?2.201:1.813,blue,1.315,10,skin.brick)
      b.pole(x,y,z-.311,.425,1.457,rock,1.477,10,skin.wall)
      b.pole(x,y,z+.084,.186,1.487,frost,1.396,10)
      beam(b,at(m,-1.967),at(m,-2.438),wide?.989:.728,dark,wide?1.036:.773,9)
      beam(b,at(m,-.843),at(m,-1.177),wide?.969:.709,gold,wide?.989:.738,9)
     }
    }
   }
   for(let f=0;f<4;f++){
    let u=f*pitch/4,v=(f+1)*pitch/4-(cut&&j+1===bays&&f===3?.46:0)
    if(f>0)beam(b,joint(j,u,-.894),joint(j,u,.894),.46,brown,.46,6,skin.wood)
    for(let k of pair)for(let l of (wide?[.461,.739,.974]:[.739,.953])){
     let p=joint(j,u,l*k),q=joint(j,v,l*k)
     p[1]+=.324;q[1]+=.324
     beam(b,p,q,l>.8?.509:.651,l>.8?oak:brown,l>.8?.509:.651,8,skin.wood)
    }
   }
  }
 })
}
