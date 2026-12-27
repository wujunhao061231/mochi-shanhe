// A window between opposed granite sheets, following the curved inside
// line of the hairpin. Cross sections are measured from the kerb, so
// every overhanging ledge stays clear of the roof in all six lanes.
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {rng,smooth} from '../data.js'
import {wellOfLight} from './sunbeams.js'
const {sin,cos,abs,PI,max,min}=Math
const heights=[-1.17,-.46,-.16,-.028,.054,.157,.255,.266,.284,.455,.571,.6,.612,.741,.864,.906,.961,.983,.998,1]
const throat=[1.16,1.126,1.102,1,.981,.906,.885,.819,.871,.82,.792,.706,.765,.681,.564,.503,.386,.257,.152,.071]

export function stoneNeedles(o){
 const {t,at,lights,terrain,model}=o
 const f=t.forks.find(v=>v.name==='石笋门')
 const S=d=>f.s+d/f.scale
 const pos=(d,x=0,y=0)=>t.sample(S(d),x,y,{},f.id)
 const R=rng(347161)
 function fluting(b,d,off,length,breadth,h,shear,edge,lean,hue,style){
  const k=Math.sign(off),n=29,top=heights.length-1,base=pos(d),foot=base.y
  const phase=R()*3,tip=R()-.5
  const ribs=Array.from({length:n},(_,i)=>{
   const a=2*PI*(i+.42*(R()-.5))/n
   const curl=q=>Math.sign(q)*abs(q)**.68
   const slot=i%7===3?.094+.157*R():i%11===6?.108:0
   return {a,x:curl(cos(a)),z:curl(sin(a)),v:.859+.081*cos(a*3+phase)+.081*R()-slot,slot}
  })
  let ring
  const tilt=sin(phase*6+off*.55)*.148
  const joint=(phase*.371)%1
  for(let j=0;j<=top;j++){
   const v=heights[j],above=max(v,0)
   const weather=sin(v*PI*1.13-1.14)*.71+sin(3.26*v+.171)
   const axis=off+shear*smooth(v,-.03,.89)+weather*breadth*.118
   const radius=throat[j]+(.053*cos(phase+v*4)+.125*style)*smooth(v,.43,.795)*(1-smooth(v,.839,.992))
   const row=ribs.map(({a,x,z,v:shard,slot})=>{
    let r=(shard+R()*.044+.046*cos(a*6+3.8*v)+.024*sin(a*7-7.64*v))*radius
    let u=z*r*length+lean*above+.056*length*weather
    let width=k*axis+(.186*z+x)*r*breadth
    // The near lips tilt inwards only above the sight triangle.
    const recess=k>0?3.4*smooth(10-abs(d+u-38),0,6):3.65*smooth(12-abs(d+u-151),0,7)
    width=max(width,edge+recess-.642*cos(d*.348+v*1.872)-smooth(v*h,10,21)*min(5.05,abs(shear)))
    const basal=(1-above)**.62
    const fault=.015*sin(a+v*3.1)+.021*sin(a*2-4*v+phase)+.063*slot+.018*sin(4*a+phase-v)
    const bedding=(tilt*z+(joint-.5)*.32)*sin(PI*above)
    const diff=above**3*(.018*tip+.064*cos(a)*basal)
    const p=pos(d+u,k*width)
    const y=foot+h*(v+(fault-.007+.014*R()+bedding)*basal+diff)
    return [p.x,y,p.z]
   })
   if(j){
    for(let i=0;i<n;i++){
     const l=(i+1)%n,{a,slot}=ribs[i]
     const diagonal=sin(3*a+2.84*phase+j*.36)+.61*cos(a*7-5.61*phase)
     const cut=diagonal>.136&&(j===7||j===11)
     const c=slot>.127?'#5a4741':cut?'#65554c':diagonal>.28&&(j===8||j===12)?'#798054':j>=17?'#c49868':hue
     const p=.74+.197*sin(a+.37)+.112*cos(4*a+phase)+.18*R()
     b.quad(ring[i],row[i],row[l],ring[l],c,p)
     if(j===top){
      const g=pos(d+lean,axis,0)
      b.quad(row[i],row[l],[g.x,foot+h,g.z],[g.x,foot+h,g.z],c,p)
     }
    }
   }
   ring=row
  }
  const tree=pos(d+lean,off+shear+sin(1.83)*breadth*.058)
  tree.y=foot+h-.181-.003*h
  return tree
 }
 // Each shoulder has a broken silhouette and a different dominant joint.
 const stone=model.huangshi0.mat
 const shoulders=[
  [[53,-9.61,6.131,2.03,9.413,-.6,6.614,1.97,1],[66,-11.656,9.661,4.176,16.517,1.5,7.113,2.84],
   [81,-14.4,12.42,8.014,24.1,3.71,7.101,5.9,3],[104,-23.149,20.28,12.24,36.611,5.71,10.06,3.86],
   [99,-11.57,12.58,4.18,20.29,2.615,6.689,-1.01,2],
   [123,-16.77,16.57,10.163,47.26,11.51,6.94,-2.114],
   [136,-27,16.39,11.32,55.096,8.357,9,-5.493,4],
   [139,-9.81,9.762,3.51,16.59,4.574,6.44,-3.1],
   [153,-15.37,14.63,7.81,29.32,5.147,6.894,-4.78,1],
   [165,-12.171,11.911,5.14,12.83,.474,6.951,-1.19,3],
   [176,-9.441,8.821,2.31,5.239,-.173,6.875,2.624,2]],
  [[24,14.121,14.6,6.67,7.21,.182,7.649,1.74,1],
   [47,19.314,19.653,10.89,22.18,-4.851,8.143,-3.846,5],
   [64,13.451,15.43,6.114,15.6,-2.217,6.831,4.733],
   [67,27.1,21.94,12.93,36.12,-4.785,9.38,5.11],
   [89,16.417,13.483,9.183,40.133,-10.872,7.757,5.692,4],
   [97,10.43,10.535,3.41,20.13,-4.934,6.48,-3.118,2],
   [118,25.6,24.2,14.64,49.99,-8.6,9.75,1.7],
   [129,12.11,17.35,5.23,12.179,-3.315,6.952,-5.384,1],
   [143,16.73,15.14,9.901,32.675,-8.355,7.443,-1.451],
   [165,19.39,15.465,9.88,25.41,-7.1,7.18,6.13,3],
   [183,11.836,12.63,5.17,10.41,-1.03,6.91,-2.94,2],
   [202,21.61,15.71,13.1,23.83,-1.411,7.39,-3.451,4],
   [216,12.946,10.669,5.16,4.716,-.681,7.223,1.66,1]]
 ]
 for(const [side,group] of shoulders.entries()){
  const face=piece(o,'shiSun'+side,b=>{
   for(let [j,[d,x,dz,w,h,lean,wall,turn,tree]] of group.entries()){
    const tint=['#ba815f','#998679','#b99673','#856653','#ba977a'][j%5]
    const p=fluting(b,d,x,dz,w,h,lean,wall,turn,tint,(j+1)%3)
    if(!tree)continue
    const key=['','redMaple','honeyMaple','cloudPine','venerable1','venerable2'][tree]
    const sc=(tree>3?1.22:tree===3?.993:.804)*(.952+.353*R())
    const yaw=-p.heading+(tree>3?.151:.712)*Math.sign(x)
    at('tree_'+key,p,yaw,Math.sign(x)*sc,sc,sc*.88)
   }
  },stone)
  face.reach=345
 }
 for(let [d,x,w,h,tree] of [[17,9.3,3.53,-.122,0],[47,10.169,2.89,3.41,2],[84,-9.45,3.51,3.45,1],[166,10.172,3.97,4.317,2],[193,11.331,4.27,8.13,0],[230,12.411,4.69,.564,1]]){
  const p=pos(d,x),bottom=min(terrain.at(p.x,p.z)-6,p.y-18)
  at('huangshiCliff2',{...p,y:bottom},-p.heading-R(),w,p.y+h-bottom,w*.91)
  if(tree)at('tree_'+(tree===1?'redMaple':'honeyMaple'),{...p,y:p.y+h-.389},-p.heading+.591*Math.sign(x),.746,.867,1.01)
 }
 inscription(o,pos(38,7.983,.027),'石笋门',1,5.403,9.863,'#ffdf9f','山',.793,'#754c3c')
 inscription(o,pos(151,-8.119,.217),'归云',-1,5.026,8.432,'#aa301a','墨',.807,'#c59c76')
 // Eroded ledges are continuous in the open gaps between the spires.
 // Scatter bent fronds only in the damp seams, in small groups.
 for(let side of [-1,1]){
  const ledges=[]
  piece(o,'shiSunApron'+side,b=>{
   let last
   const lo=side>0?24:56,hi=side>0?214:177
   for(let u=lo;u<hi;u+=.697+1.216*R()){
    let d=u+.35*R(),w=6.328+.27*cos(d*.32)+.586*R()
    let h0=(.92+.75*sin(d*.372+side)+.43*sin(d*.742)+R()*.44)
    let h=h0+.55+.23*sin(d)+.493*R()
    const point=(x,y)=>{
     let a=pos(d+.713*(R()-.49),side*(x+w),y)
     return [a.x,a.y,a.z]
    }
    const slab=[point(-.587,-6.38),point(-.284,h0-.453),point(0,h0-.283),
     point(.15,h0-.213),point(.41,h),point(1.39,h+.171),point(5.317,h+1.462),point(7.325,-3.944)]
    if(last)for(let j=1;j<slab.length;j++){
     let color=['','#594742','#946e5b','#433d3b','#926e50','#786941','#8c7853','#7f6851'][j]
     b.quad(last[j-1],slab[j-1],slab[j],last[j],color,.716+R()*.476)
    }
    last=slab
    if(u>lo+2&&u<hi-3&&R()<.465)ledges.push([d,w+.492,h-.164])
   }
  },stone).reach=206
  piece(o,'shiSunFrond'+side,b=>{
   for(let [d,w,h] of ledges){
    const p=pos(d,w*side,h),n=6+Math.floor(R()*5)
    const amber=R()<.217
    for(let i=0;i<n;i++){
     let angle=(R()-.5)*4.29
     const length=.38+.974*R(),rise=.47+.762*R(),drop=.48+R()*.661
     const leaf=(u,v=0)=>{
      let t=length*(.037+u**1.2)
      let x=side*(-t*cos(angle)+v*sin(angle)),z=t*sin(angle)+v*cos(angle)
      return [p.x+p.right*x+p.sin*z,p.y+u*(rise*1.886-u*drop)-abs(v)*.42,p.z+p.sin*x-p.right*z]
     }
     const tone=(amber?['#a45333','#d68037','#a88245']:['#495a41','#617044','#7c803e','#214a3c','#767844'])[Math.floor(R()*(amber?3:5))]
     let stem=.014+R()*.012
     for(let j=0;j<9;j++){
      let u=j/9,v=u+1/9
      b.quad(leaf(u,-stem),leaf(u,stem),leaf(v,stem),leaf(v,-stem),tone,1.056)
      if(j)for(let k of [-1,1]){
       const lateral=k*sin(PI*u)**.527*min(.213,.193*length)
       b.quad(leaf(u),leaf(u+.032,lateral*.67),leaf(v+.099,lateral),leaf(v-.019,lateral*.111),tone,.58+.61*v+R()*.36)
      }
     }
    }
   }
  },stone).reach=121
 }
 // A wind-carried boulder lodged across the gap, high above the racing line.
 const c=pos(111,0,14.079)
 at('huangshi4',c,-c.heading-.167,14.24,7.363,5.87,.115,-.108)
 const sapling=pos(112,-.18,21.05)
 at('tree_redMaple',sapling,-c.heading-.75,.929,1.063,.916)
 wellOfLight(o,[[pos(65),-2.042,0,18.91,4.19,3,3.15,-4],
  [pos(97),1.61,0,18.17,6.61,7.95,-3.393,-4.87],
  [pos(99),3.35,0,18.17,1.38,3.473,-3.113,-4.675],
  [pos(128),-.912,0,16.22,7.726,4.37,2.25,-4.826],
  [pos(133),-3.3,0,16.22,2.982,5.17,2.28,-4.13],
  [pos(162),1.658,0,15.93,5.79,4.743,-1.332,-3.116]],'#ffdc98',.159)
 for(let [d,k] of [[46,1],[71,-1],[91,1],[113,-1],[141,1],[167,-1],[197,1]]){
  const q=pos(d,k*(pos(d).width+1.031),.067)
  at('stoneLamp',q,-q.heading,.884)
  lights.push({...q,y:q.y+2.34})
 }
 t.shelters.push({s:S(111),route:f.id,back:24/f.scale,front:30/f.scale,h:17})
}
