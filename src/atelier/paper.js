import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {mix} from '../data.js'
import {DRY,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {FOLD} from './life.js'
import {fold} from './crane.js'
// Paper patterns are cut in polar coordinates. Small lancet-shaped holes
// sit between the principal petals, open right through to the scenery.
export function sunCut(b,map,c,edge,opts={},n=8){
 let pts=(m,f)=>Array.from({length:m},(_,i)=>f(TAU*i/m))
 let edge2=r=>pts(n*(b.lod?6:10),a=>{
   let h=r*(.892+.094*Math.cos(n*a))
   return [.5+h*Math.cos(a),.5+h*Math.sin(a)]
 })
 let outline=edge2(.5)
 let holes=[pts(12,a=>[.5+.061*Math.sin(a),.5+.061*Math.cos(a)])]
 for(let i=0;i<n;i++){
  function lozenge(angle,start,stop,w,power){
   const f=a=>{
    const u=(1-Math.cos(a))*.5,r=mix(start,stop,u),s=w*Math.sin(a)*(.487+.513*u)
    return [.5+r*Math.cos(angle)-s*Math.sin(angle),.5+r*Math.sin(angle)+s*Math.cos(angle)]
   }
   holes.push(pts(b.lod?10:18,f))
  }
  lozenge(i*TAU/n,.087,.421,.109*(7/n),.75)
  if(!b.lod)lozenge((i+.5)*TAU/n,.206,.355,.036*(7/n),.4)
 }
 b.cut(outline,holes,map,c,opts)
 let loop=edge2(.485).map(p=>map(...p))
 b.line(loop.concat([loop[0]]),edge,.008,{...opts,n:loop.length,m:4})
 if(!b.lod)for(let r of [.076,.449]){
  let pts=Array.from({length:61},(_,j)=>{
   let a=TAU*j/60,w=r>.4?r-.033+.039*Math.cos(n*a):r
   return map(.5+w*Math.cos(a),.5+w*Math.sin(a))
  })
  if(r<.4)b.line(pts,edge,.009,{...opts,n:61,m:4})
 }
}
export function windowFlower(b){
 const [burgundy,red,scarlet,peach,gold]=inks[13],dark='#291628',ivory='#fff5d3'
 baseWash(b,.416,.47,1.947)
 b.ridge([[-2.168,.221,.463,-.086,.037],[-1.603,.48,.626,-.161,.125],[-.733,.49,.642,-.136,.068],[-.159,.441,.624,-.174,.024],[.929,.434,.604,-.203],[1.983,.383,.59,-.209,-.116],[2.176,.177,.451,-.063]],red,{shape:1.003,shade:scarlet})
 canopy(b,[[-.803,.281,.654,-.074,.149],[-.392,.396,.951,-.319,.086],[.044,.487,1.194,-.593,.111],[.497,.514,1.207,-.618,.073],[.957,.449,.932,-.298,-.082],[1.204,.291,.628,-.152]],{rail:scarlet,fine:gold,glaze:'#6e283d',arch:3.4,spine:red})
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.023,.371,k*2.192],[.368,.506,k*2.048],[.534,.729,k*1.697],[.578,.813,k*1.219],[.611,.614,k*.783]],
    [[.023,.253,k*2.196],[.364,.231,k*2.056],[.499,.236,k*1.579],[.551,.293,k*1.112],[.591,.361,k*.797]],dark,{shade:burgundy,bulge:.021})
   let move={life:FOLD,phase:.12*k,range:.56}
   let root=[.368,.623,1.017*k],a=[.133,.371,2.242*k],e=[.704,.726,1.983*k]
   let shoulder=[.772,.859,1.262*k],corner=[1.009,.793,1.681*k]
   fold(b,root,a,e,scarlet,{...move,lift:.072})
   fold(b,root,shoulder,e,red,{...move,lift:.186})
   fold(b,e,shoulder,corner,scarlet,{...move,lift:.148})
   fold(b,[.256,.296,2.271*k],[1.078,.426,2.114*k],corner,red,move)
   b.ribbon([[.066,.268,2.201*k,.004],[.677,.273,2.197*k,.094],[1.076,.426,2.111*k,.058],[1.129,.921,1.706*k,.003]],scarlet,{...move,shade:red,axis:'y',mode:DRY})
   const panel=(u,v)=>[.855+(v-.5)*.679,(.834+.071*Math.sin(PI*u))+(u-.5)*.108+(v-.5)*.219,k*(1.386+(u-.5)*1.283)]
   const holes=Array.from({length:4},(_,i)=>{
    let u=.202+.178*i
    return [[u,.481],[u+.078,.278],[u+.157,.495],[u+.087,.724]]
   })
   let band=[[0,.5],[.13,.241],[.637,.036],[.956,.117],[1,.482],[.687,.794],[.374,.856]]
   b.cut(band,holes,panel,scarlet,{...move,range:.449,shade:red})
   b.line(band.slice(3).map(q=>panel(...q)),peach,.011,{...move,range:.449})
   seam(b,[[1.069,.363,2.053*k],[1.077,.746,1.93*k],[1.09,.946,1.558*k],[1.084,.896,1.188*k],[.853,.601,.837*k]],gold,.014,move)
   b.ribbon([[.983,.663,1.012*k,.011],[.832,.436,.791*k,.156],[.713,.243,.473*k,.073],[.638,.201,.118*k,.011]],red,{shade:burgundy,axis:'y',mode:DRY})
  }
  b.ribbon([[.575,.713,-1.047,.012],[.661,.666,-.751,.074],[.603,.673,.227,.064],[.604,.732,.608,.113],[.847,.938,1.083,.002]],scarlet,{axis:'y',shade:red})
  b.ribbon([[.893,.337,-.903,.006],[.922,.207,-.682,.091],[.908,.17,.116,.067],[.867,.211,.63,.082],[.958,.434,.921,.007]],scarlet,{shade:red,axis:'y'})
  const map=(u,v)=>[.918+.044*Math.sin(u*PI)+.04*v,.232+.664*v-.144*Math.abs(u-.5),(u-.5)*1.624]
  sunCut(b,map,scarlet,peach,{life:FOLD,phase:1.27},8)
  const chain=[[0,.17],[.167,.05],[.333,.16],[.5,.038],[.667,.16],[.833,.05],[1,.17]]
  b.line(chain.map(p=>map(...p)),red,.037,{life:FOLD,phase:1.27})
  seam(b,[[.721,.813,-.957],[.68,.776,-.413],[.589,.77,.417],[.696,.836,.821]],gold,.011)
  // Concertina fold connecting the cutwork to the tail.
  for(let j=0;j<5;j++){
   let x=.491+.132*j,y=.624+.093*j,z=2.273-.141*j
   let start=[.32,.632,1.168],end=[x,y,z]
   fold(b,start,[x-.092,y+.03,z+.194],end,j%2?red:scarlet,{life:FOLD,phase:.3*j})
  }
  b.ribbon([[.136,.311,2.186,.009],[.586,.381,2.19,.114],[.96,.507,2.114,.121],[1.052,.767,1.971,.021]],burgundy,{axis:'y',shade:red})
 })
 // A single upswept peony floats between the two rear wheels.
 sunCut(b,(u,v)=>[(u-.5)*1.354,.536+v*.783,2.214-.531*v+.092*Math.abs(2*u-1)],scarlet,gold,{life:FOLD,range:.842},8)
 lights(b,[[.023,.477,-2.239],[.549,.441,-2.245],[1.044,.532,-2.139],[1.111,.713,-1.922]],
 [[.051,.391,2.242],[.586,.428,2.281],[.958,.541,2.193],[1.104,.813,1.923]],ivory,'#ff7a35')
 signature(b,.306,2.271,.238)
 return {lamps:[.68,.449,2.236],exhausts:[[-.579,.245,2.158],[.579,.245,2.158]],radius:.355,shift:.042}
}
