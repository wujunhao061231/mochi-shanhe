import {PI,TAU} from '../util.js'
import {mix} from '../data.js'
import {inks} from '../washField.js'
import {curve,DRY,JADE,LIGHT,TRACE,WASH} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {LOTUS} from './life.js'
// Each petal is pulled out of a cupped shell. The edge rolls back slightly
// at full length. Pink is deposited at the tip and in the narrow veins.
function petal(b,base,r,h,width,a,c,rose,strength=1){
 let [x,y,z]=base
 const shape=(u,v)=>{
  let s=Math.sin(PI*u)**.781
  let side=(2*v-1)*width*s*(.62+u*.94)
  let roll=(2*v-1)**2*s*.073
  let d=r*(.31*u+.69*u*u)-roll
  let H=h*(1.49*u-.49*u*u)+.034*Math.sin(TAU*u)+roll
  return [x+d*Math.sin(a)+side*Math.cos(a),y+H,z+d*Math.cos(a)-side*Math.sin(a)]
 }
 const options={life:LOTUS,phase:a*b.side,range:strength}
 b.add(b.lod?12:26,b.lod?6:14,shape,c,{mode:WASH,shade:rose,...options})
 if(!b.lod){
  for(let v of [.27,.48,.73]){
   let path=Array.from({length:13},(_,j)=>{
    let t=.087+.902*j/12
    let [x,y,z]=shape(t,v)
    return [x+.004*Math.sin(a),y+.003,z+.002*Math.cos(a)]
   })
   seam(b,path,v===.48?'#ffd4cf':'#e88994',v===.48?.0052:.0027,{...options,n:22,m:4})
  }
 }
}
function pad(b,k,ink,jade,gold){
 const map=(u,v)=>{
  let theta=u*5.967-.117,d=v*(1.+.045*Math.sin(7*theta))
  let x=.717+.404*Math.cos(theta)*d,z=1.393+.809*Math.sin(theta)*d
  let y=.84+.117*v*v-.256*(z-1.393)**2+.034*Math.sin(5*theta)*v
  return [x,y,k*z]
 }
 b.add(b.lod?35:76,8,map,ink,{shade:jade,grade:-1})
 for(let j=0;j<8;j++){
  let pts=Array.from({length:9},(_,i)=>map(j/8,i/8))
  b.line(pts,jade,.009,{n:9,m:4})
 }
 b.line(Array.from({length:45},(_,j)=>map(j/44,1)),jade,.012,{n:66,m:4})
 const dew=map(.14,.363)
 b.oval([dew[0],dew[1]+.043,dew[2]],[.067,.05,.061],'#bcf6db',{mode:JADE})
}
export function lotus(b){
 const [pond,teal,jade,blush,pink]=inks[22],ivory='#fff9ee',bud='#f49fb5',wine='#ad3e64',gold='#e9cb65'
 baseWash(b,.632,.577,2.097)
 b.ridge([[-2.313,.227,.511,-.156,.098],[-2.097,.451,.624,-.153,.252],[-1.415,.628,.744,-.206,.168],[-.477,.627,.691,-.182],[.766,.629,.668,-.168],[1.643,.644,.641,-.146],[2.201,.377,.533,-.198]],teal,{shade:jade,shape:2.383})
 canopy(b,[[-1.169,.287,.709,-.057,.139],[-.558,.532,.967,-.317,.124],[.014,.59,1.289,-.689,.102],[.462,.569,1.254,-.614,.054],[1.039,.482,1.009,-.399,-.024],[1.454,.276,.661,-.122]],{rail:blush,glaze:'#5c8282',fine:pink,arch:2.666})
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.074,.381,2.193*k],[.41,.63,2.109*k],[.614,.796,1.767*k],[.573,.746,1.204*k],[.604,.647,.739*k]],
    [[.071,.302,2.176*k],[.41,.236,1.945*k],[.537,.217,1.622*k],[.56,.267,1.342*k],[.596,.284,.674*k]],pond,{shade:teal,bulge:.019})
   pad(b,k,teal,jade,gold)
   b.ribbon([[.184,.346,2.231*k,.009],[.635,.369,2.167*k,.141],[.913,.618,1.942*k,.148],[1.037,.813,1.746*k,.081],[1.071,.87,1.234*k,.012]],pond,{axis:'y',shade:teal,mode:DRY})
   b.ribbon([[.337,.431,2.21*k,.014],[.737,.693,2.044*k,.14],[.798,.906,1.689*k,.149],[.582,.851,1.104*k,.164],[.467,.747,.801*k,.011]],pink,{shade:blush,life:LOTUS,range:.326,phase:1.57*b.side})
   seam(b,[[.094,.343,2.258*k],[.631,.323,2.228*k],[.984,.589,2.011*k],[1.101,.893,1.688*k]],jade,.025)
  }
  b.ribbon([[.742,.734,-1.161,.007],[.735,.487,-.648,.21],[.72,.481,.05,.213],[.756,.528,.523,.213],[.813,.837,1.145,.017]],jade,{shade:teal,axis:'y'})
  b.ribbon([[.773,.543,-.963,.014],[.937,.223,-.73,.089],[.945,.16,-.094,.077],[.895,.296,.601,.145],[1.018,.557,.952,.004]],pond,{shade:teal,axis:'y',mode:DRY})
  const side=[.719,.245,-.161]
  for(let i=0;i<4;i++){
   let a=-.035+(i*.937)
   petal(b,[.737+.014*i,.294,-.137],.606-.371*Math.sin(a),.434+.164*Math.sin(a),.165,a,blush,i%2?pink:bud,.694)
  }
  b.ribbon([[.709,.291,-.516,.008],[.944,.269,-.204,.083],[1.056,.435,.078,.081],[.818,.578,.412,.005]],jade,{axis:'y',shade:teal,mode:DRY,life:LOTUS,phase:1.45*b.side,range:.428})
  // A single closed bud at the prow, an open blossom over the stern.
  petal(b,[.043,.534,-2.214],.944,.341,.182,.23,blush,bud,.481)
  petal(b,[.021,.521,-2.226],1.058,.297,.141,.518,blush,pink,.344)
  for(let j=0;j<4;j++){
   let a=.079+.748*j
   petal(b,[.026,.611,1.647],.638+.182*Math.sin(a),.467+.119*Math.sin(a),.292,a,blush,pink,.91)
  }
  for(let j=0;j<3;j++){
   let a=.513+.989*j
   petal(b,[.013,.716,1.661],.366,.549-.071*Math.cos(a),.18,a,ivory,bud,.79)
  }
  b.ribbon([[.031,.482,2.241,.031],[.433,.477,2.22,.144],[.751,.503,2.175,.148],[1.052,.732,1.98,.01]],teal,{axis:'y',shade:pond})
  b.line([[.058,.27,2.136],[.572,.189,2.116],[.878,.368,2.093],[1.062,.663,1.951]],jade,.039)
 })
 b.oval([0,.906,1.674],[.224,.187,.171],gold,{mode:JADE})
 lights(b,[[.048,.417,-2.354],[.414,.456,-2.268],[.818,.561,-2.135],[1.082,.818,-1.886]],
 [[.041,.531,2.298],[.546,.518,2.306],[.882,.567,2.182],[1.092,.791,1.986]],ivory,'#ff3160')
 signature(b,.371,2.298,.255)
 return {lamps:[.652,.531,2.261],exhausts:[[-.571,.265,2.174],[.571,.265,2.174]],shift:.032}
}
