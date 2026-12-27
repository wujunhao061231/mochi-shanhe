import * as T from 'three'
import {mix,smooth,clamp} from './data.js'

const pi=Math.PI,axis=p=>new T.Vector3(p.x,0,p.z)
const tangent=(p,a)=>new T.Vector3(p.sin*a,0,-p.right*a)
const shoulder=(p,w,d)=>Math.max(w+2.42,p.width+d)

// Coordinates here describe the two rims independently. Some lanes peel
// away from the outside of a bend and come down on the inside, so it is
// important to store the side of the merge as well as that of the split.
export function planView(base,s,e,k,ratio,w,o){
 const p=base(s),q=base(e),ds=e-s
 const inlet=shoulder(p,w,o.entry||0),outlet=shoulder(q,w,o.exit||0)
 const left=o.overIn?-k:k,right=o.overOut?-k:k
 const P=base(s,inlet*left),Q=base(e,outlet*right)
 const a=axis(base(s,inlet*k)),b=axis(base(e,outlet*k))
 const span=a.distanceTo(b)
 const arm=Math.min(span*ratio,ds*.262)
 const c=new T.CubicBezierCurve3(a,a.clone().add(tangent(p,arm*(o.start||1))),
   b.clone().add(tangent(q,-arm*(o.finish||1))),b)
 c.arcLengthDivisions=480
 const side=new T.Vector3((a.z-b.z)/span,0,(b.x-a.x)/span).multiplyScalar(k)
 let curve=c
 if(o.turns||o.overIn||o.overOut){
  curve=new T.Curve()
  curve.arcLengthDivisions=816
  const [bend=0,chicane=0,double=0,slalom=0]=o.turns||[]
  curve.getPoint=(u,v=new T.Vector3())=>{
   const t=pi*u
   const amt=Math.sin(t)**3*(bend+chicane*Math.sin(t*2)+double*Math.cos(t*2)+slalom*Math.sin(4*t))
   c.getPointAt(u,v).addScaledVector(side,amt)
   for(let sign of [-1,1]){
    let f=sign<0?o.overIn:o.overOut
    if(!f)continue
    let [start,end,drift]=f,phase=sign<0?u:1-u
    if(phase>end)continue
    // Follow the other parapet for a short while, then cross the main
    // carriageway. A fifth-order ease keeps the steering rate continuous.
    let t=clamp((phase-start)/(end-start)),corr=t**3*(10+t*(-15+6*t))
    let row=base(s+u*ds),angle=row.heading
    let offset=(sign<0?inlet:outlet)+drift*Math.sin(pi*.5*clamp(phase/(f[3]||end*.54)))**2
    let x=row.x-k*Math.cos(angle)*offset,z=row.z-k*Math.sin(angle)*offset
    v.set(mix(x,v.x,corr),0,mix(z,v.z,corr))
   }
   return v
  }
 }
 return {p,q,P,Q,bez:curve,arm,inlet,outlet,left,right}
}
// Width of the shared apron before the tip. Behind the tip the through
// lane opens independently. A short tongue makes for a sharp alley,
// a long one lets two lines run alongside each other on a causeway.
export function joinRim(rows,N,step,changes,f,index,entry,shape){
 const k=entry?f.side:f.exitSide,key=k<0?'left':'rightEdge'
 const apron=(entry?shape.approach:shape.rejoin)||94
 const braid=entry?shape.overIn:shape.overOut
 const slope=(entry?shape.release:shape.collect)||(braid?145:77)
 const shift=(entry?f.inset:f.outset)-rows[index].width
 const mouth=entry?f.w:f.outW
 const half=Math.floor(f.n*.5)
 const low=Math.max(0,index-Math.ceil((entry?apron:slope)/step))
 const high=Math.min(N-1,index+Math.ceil((entry?slope:apron)/step))
 for(let i=low;i<=high;i++){
  let a=rows[i],d=(i-index)*(entry?step:-step)
  if(d>half*step)continue
  if(entry?i<index:i>=index){
   a[key]=Math.max(a[key],a.width+(shift+mouth)*smooth(d,-apron,0))
  }else{
   a[key]=a.width+(shift-mouth)*(1-smooth(d,braid?Math.min(slope-6,88):shape.hold||13,slope))
  }
  if(i===index){
   if(!a.incoming)a.incoming={left:a.left,rightEdge:a.rightEdge}
   a.incoming[key]=a.width+shift+mouth*(entry?1:-1)
   changes.add(i)
  }
 }
}
// A clamped cubic has continuous grade and curvature at each interior
// knot. Repeated zeros leave both height and slope untouched at each join.
function crown(points,u){
 const n=points.length-3,x=n*u,j=Math.min(n-1,Math.floor(x))
 const d=points.slice(j,j+4)
 for(let r=1;r<=3;r++)for(let i=3;i>=r;i--){
  const a=Math.max(0,j+i-3),b=Math.min(n,j+i+1-r)
  d[i]=mix(d[i-1],d[i],(x-a)/(b-a))
 }
 return d[3]
}
export function verticalShape(u,lift,o){
 if(o.crown)return crown(o.crown,u)
 let y=lift*Math.sin(pi*u)**2
 if(o.deck){
  let [h,start,up,down,finish]=o.deck
  y+=h*smooth(u,start,up)*(1-smooth(u,down,finish))
 }
 if(o.saddle)y+=o.saddle*Math.sin(pi*2*u)*Math.sin(pi*u)**2
 return y
}
export function ribbonWidth(u,w,narrow,shape){
 const z=shape.necks
 if(!z)return w-narrow*Math.sin(u*pi)**2
 let d=0
 for(let [center,span,n] of z)if(Math.abs(center-u)<span)
   d+=Math.cos((u-center)*pi*.5/span)**2*n
 return Math.max(3.75,w-d)
}
import {journeys} from './journeys/atlas.js'
export const profiles={
 ...Object.assign({},...journeys.map(j=>j.shapes)),
 鹊桥:{entry:-1.1,exit:0.54,overIn:[0.071,0.431,5,0.155],overOut:[0.081,0.418,5,0.151],turns:[-2,3.42,1.6],start:2.28,finish:2.57,deck:[15,0,.224,.779,1],approach:131,surface:"timber"},
 扶摇廊:{entry:0.57,exit:1.28,overIn:[0.062,0.411,8,0.177],overOut:[0.091,0.457,6,0.15],turns:[-3,-14.55,3.42],deck:[16.674,0,0.254,0.774,1],approach:133,surface:"high"},
 晒谷台:{flare:1.28,entry:0.92,exit:-0.53,overIn:[0.094,0.388,9,0.148],overOut:[0.088,0.397,7,0.145],turns:[-54,-9.7,3.6],deck:[21,0,0.225,0.813,1],approach:137,surface:"timber"},
 荷风堤:{entry:-2.12,exit:1.3,approach:129,release:109,turns:[2.2,2.6],start:1.29,finish:2.19,necks:[[0.28,0.221,-0.47],[0.79,0.195,0.9]]},
 云中渡:{entry:1.79,exit:-1.46,approach:116,rejoin:135,turns:[-4,2.3],finish:0.86,runway:{lead:7,tail:14,back:93,front:124,cant:-0.024,slide:-1.978,shift:3.714,arms:[0.366,0.367,0.279,0.485]}},
 听泉径:{entry:-1.76,approach:69,hold:21,release:102,turns:[5,4.1,1.3],start:1.35,finish:1.55,saddle:3.3,necks:[[0.21,0.19,1.17],[0.61,0.32,0.92]]},
 松间栈道:{entry:1.53,exit:1.9,overIn:[0.041,0.58,5,0.162],deck:[26.8,0,.294,.637,.987],turns:[-4,5.49],start:.96,finish:1.76,collect:119,hold:31,necks:[[0.43,0.22,0.95],[0.84,0.15,1]]},
 虹桥:{flare:1.288,entry:0.71,exit:1.07,approach:141,turns:[5,1.072],start:1.039,necks:[[0.52,0.41,-0.62]]},
 灯影坊:{flare:1.19,entry:-1.048,turns:[7.1,-3.52,1.7],start:1.78,finish:2.33,approach:141,necks:[[0.14,0.14,1.21],[0.58,0.18,1.027],[0.831,0.109,0.67]]},
 竹影巷:{flare:1.826,entry:0.21,exit:-1.5,approach:143,rejoin:72,start:1.024,turns:[-4,-7.7,1.5],necks:[[0.51,0.395,1.36]]},
 鼓楼道:{hold:20,release:93,approach:141,flare:0.94,entry:0.643,exit:-1.13,finish:2.56,start:1.87,turns:[4.57,2.37,-1.67],saddle:2.41},
 鸣沙脊:{release:108,hold:24,entry:-1.379,exit:1.76,approach:131,start:2.2,finish:3.04,turns:[10,4.37,2.41],runway:{back:82,front:103,lead:9,tail:23,rolloff:28},necks:[[0.18,0.18,-1.1],[0.6,0.348,0.86]]},
 石窟小径:{hold:11,release:94,flare:2.035,start:1.331,entry:0.641,exit:1.348,approach:141,rejoin:84,turns:[1.817,-0.8,1.691],finish:1.12,saddle:-2.49,necks:[[0.47,0.412,1.184]]},
 古道关:{entry:-0.87,exit:-0.94,overOut:[0.052,0.385,7.8],deck:[24,0.189,0.565,0.731,1],turns:[4.8,-2.2],start:.96,finish:2.01,approach:109},
 飞天栈道:{flare:1.453,entry:0.622,exit:-.12,turns:[14,-.8,-4],start:1.12,finish:1.53,approach:123,hold:24,collect:91,
  necks:[[.41,.284,.96],[.811,.17,-.611]]},
 月泉岸:{entry:-0.76,exit:2.68,turns:[-1,5.75,1.27],saddle:2.3,necks:[[0.5,0.339,-0.52]]},
 北门关:{flare:.54,entry:-.25,exit:.95,turns:[7.25,-20.37,2.83,1.18],approach:144.51,release:91,saddle:3.64,start:.97,finish:.85},
 云中雪径:{flare:.56,start:1.14,entry:-1.09,approach:127,exit:-1.76,turns:[-8.06,2.31],
  overIn:[.074,.57,4.24,.236],deck:[17.21,0,.24,.429,.976],
  runway:{lead:10,tail:14,back:168,front:179,cant:-.39,slide:3.21,shift:9.32,arms:[.44,.45,.39,.38]},
  necks:[[.215,.183,-.45],[.374,.085,.37],[.535,.175,-.891],[.723,.124,.227]]},
 烽台岭:{entry:-1.13,exit:.08,turns:[9.07,7.93,-1.01],approach:81,release:116,start:1.06,finish:1.12,hold:20,collect:99,
  necks:[[.188,.182,.798],[.804,.189,-.521],[.491,.13,.462]],
  runway:{back:123,front:193,cant:.17,slide:-2.99,shift:-1.03,arms:[.42,.39,.43,.4]}},
 隐龙洞:{entry:1.43,exit:1.03,approach:103,turns:[-2.1,-3.7,1.47],overIn:[0.09,0.586,5.3,0.176],crown:[0,0,-6,-24,-26,-21,-16,-13,-6,0,0],necks:[[0.18,0.21,0.98],[0.67,0.286,1.12]]},
 凌霄台:{flare:.8,rolloff:40,entry:-0.33,exit:1.49,approach:111,turns:[1.15,6.94,1.21],start:0.958,finish:1.13,necks:[[.26,.23,-.65],[.583,.182,.521],[.731,.147,-1]]},
 第六水门:{flare:1.66,entry:.8,exit:.3,start:1.187,finish:.582,turns:[-27.22,-8.63,.56],release:109,collect:102,hold:16,approach:150,necks:[[.342,.234,-2.257],[.495,.151,-1.739],[.645,.172,-1.299],[.861,.138,-1.393]]},
 关山道:{entry:-.47,approach:117,exit:-1.88,turns:[4.84,-4.7],saddle:2.72,release:56,necks:[[.042,.042,-.649],[.5,.5,.78]]},
 渔舟汀:{entry:1.11,exit:0.65,turns:[10.98,0.95,-1.42,-6.38],approach:153.7,release:106.29,necks:[[0.25,0.249,-0.66],[.824,.158,.699]]},
 幽篁径:{entry:0.46,exit:2.11,approach:111.69,start:1.2,turns:[-6.78,-6.28,0.57],saddle:2.72,release:94.23,necks:[[.356,.337,.351],[.756,.242,.757]]},
 雨廊:{entry:-1.157,exit:-1.16,turns:[6.428,-7.23,-3.57,1.015],start:1.039,finish:0.931,necks:[[0.24,0.199,1.288],[0.793,0.196,1.24]]},
 鹭洲桥:{entry:0.78,exit:1.34,approach:106,rejoin:86,turns:[-5,7.82,2.86],saddle:-1.73,necks:[[.344,.343,.686],[.779,.216,.617],[.942,.052,-.31]]},
 白墙巷:{entry:-1.05,exit:-0.57,approach:108.91,turns:[-5.67,-2.96,3.76],finish:1.11,necks:[[0.273,0.192,0.739],[0.592,0.31,1.095],[0.823,0.134,-0.542]]},
 枫林径:{entry:-1.83,exit:1.73,approach:89,release:101,turns:[3.2,1.73,-0.39],finish:1.075,necks:[[0.535,0.39,1.256]]},
 穿云关:{entry:2.15,exit:0.85,approach:115,turns:[3.91,5.84,1.46],saddle:1.98,necks:[[0.18,0.166,-0.36],[0.63,0.282,0.99]],runway:{lead:8,tail:25,back:85,front:130,cant:-0.145,slide:3,shift:4,arms:[0.364,0.361,0.489,0.292]}},
 鳌鱼洞:{entry:-1.23,exit:-1.231,start:1.198,turns:[-1.68,3.6,-1.06],deck:[-8.24,0,0.425,0.534,1]},
 仙人桥:{entry:1.67,exit:0.55,overOut:[0.051,0.489,5.43,0.165],crown:[0,0,2.3315,9.6359,19.7328,28.05,31.9954,31.6176,26.9649,18.2287,5.3146,0,0],turns:[2,-3.76]},
 松谷岩:{entry:2.65,flare:1.866,exit:-1.92,approach:158,rejoin:114,turns:[-5.3,9.44,1.45],saddle:2.9},
 悬壁栈:{start:1.68,finish:1.16,entry:.72,exit:1.04,approach:142,release:88,hold:22,rejoin:87,collect:71,necks:[[.316,.202,.664],[.816,.191,.54]]},
 引泉埂:{flare:2.126,start:1.21,finish:1.4,entry:0.062,exit:1.04,approach:133,release:76,rejoin:115,collect:85,necks:[[.5,.29,-.312],[.811,.148,.433]]},
 石笋门:{start:1.16,finish:1.13,entry:.48,exit:.82,approach:116,release:98,rejoin:107,collect:109,hold:21,necks:[[.51,.315,.365]]},
 霞光顶:{entry:-1.34,exit:1.74,turns:[0.67,6.16],approach:103,necks:[[0.355,0.24,1.03],[0.735,0.182,-0.57]]},
 横剑桥:{entry:1.91,exit:-1.22,start:1.064,turns:[7.5,-2.2,-1.13],necks:[[0.526,0.413,-0.46]]},
 古柏道:{surface:'slate',entry:-1.25,exit:1.7,approach:73,release:76,turns:[3.58,4.744,2.249],saddle:1.71},
 猿猱径:{surface:'timber',entry:1.07,exit:-1.38,approach:104,turns:[-2,-2.9,-2.46],finish:1.12,necks:[[0.39,0.29,1.63]]},
 一线天:{entry:-1.4,exit:0.76,overIn:[0.054,0.473,5.43],turns:[-4.6,-6.53],deck:[-33,0,0.28,0.53,0.913],necks:[[0.432,0.398,1.486]]},
 悬泉阁:{entry:2.66,exit:-1.53,approach:131,start:1.3,turns:[3.16,3.94,-3.29],finish:1.4},
 金牛关:{entry:-2.28,exit:-1.21,turns:[9,-14,-6,4],crown:[0,0,0,-4.9,-9.3,-8.6,-4.7,-1.5,0,0],necks:[[.283,.193,.942],[.586,.169,-.593],[.819,.136,.841]],release:103,rejoin:127},
 天索桥:{entry:-.109,approach:116,exit:1.37,turns:[-1.59,3.79,-1.42],deck:[10,0,0.438,0.584,1],necks:[[0.41,0.377,1.92]]},
 云下涧:{entry:1.053,exit:-1.7,flare:2.351,approach:135,start:1.069,finish:1.17,turns:[3.9,-2.2,-0.79]},
 落星谷:{entry:-.706,approach:118,exit:-0.74,turns:[-3,-13.64,-4,2.63],deck:[-9,0.03,0.397,0.51,0.867],necks:[[0.146,0.145,0.79],[0.64,0.32,1.65]]},
 揽月台:{entry:1.24,exit:2.37,turns:[2.77,4.8,1.48],start:1.088,necks:[[0.663,0.252,-0.61]]},
 归雁桥:{entry:-1.76,exit:1.24,approach:81,release:104,turns:[4.9,10.27,-4.16,1.76],saddle:-4.4},
 燕尾巷:{start:1.062,flare:1.917,entry:0.45,exit:-0.93,approach:141,turns:[0.92,2.86,1.68],necks:[[0.215,0.208,1.12],[0.684,0.286,0.95]]},
 福船飞渡:{flare:1.465,entry:1.127,exit:1.96,approach:137,turns:[8,7.74,-5.14],necks:[[0.283,0.269,-1.08],[0.73,0.248,0.86]]},
 珊瑚峡:{approach:147,flare:1.093,entry:-0.56,exit:-2.11,turns:[11.3,-13.69,-1.12,1.91],saddle:5.9,necks:[[0.34,0.217,1.55],[0.78,0.187,1.07]]},
 沉舟径:{flare:2.01,entry:1.184,exit:2.04,approach:131,turns:[4.74,2.85,-3.5],finish:1.147},
 潮间滩:{entry:-0.91,exit:1.744,approach:144,release:112,turns:[-6,8.34,3.86,-1.88],necks:[[0.56,0.355,-0.85]]},
 双塔门:{flare:1.836,entry:0.398,exit:-1.58,approach:139,turns:[3.19,-1.68,0.54],start:1.18,finish:1.18,saddle:2.13},
 归航落桥:{flare:0.594,entry:-0.96,exit:1.727,approach:125,turns:[1.5,2.68,-0.92],necks:[[0.17,0.146,0.75],[0.615,0.33,-0.79]]},
 水车坪:{flare:0.81,entry:-0.879,exit:2.31,turns:[-0.16,6.38,-3.08],start:1.084,approach:126},
 七星埂:{entry:-.452,exit:-1.28,approach:134,turns:[12.25,16.46,-4.57,5.62],saddle:5.83,necks:[[0.43,0.163,1.75],[0.67,0.128,1.12],[0.843,0.092,0.77]]},
 龙背云桥:{flare:2.7,entry:2.077,exit:-0.85,approach:135,turns:[5.5,7.24,1.08],necks:[[0.317,0.168,-0.68],[0.681,0.25,1.31]]},
 金穗落谷:{flare:1.073,entry:-0.71,exit:0.87,turns:[-3.4,-9.6,3.24,-1.36],saddle:5.892,approach:124,release:116},
 吊脚楼:{flare:2.03,entry:1.39,exit:-0.75,approach:133,turns:[4.7,4.32,-2.06],saddle:3.72,necks:[[0.16,0.148,1.264],[0.696,0.225,1.12]]},
 听泉廊:{entry:-.858,exit:1.1,turns:[5.7,-2.2,4.42],saddle:-3.27,necks:[[0.34,0.283,1.56],[0.801,0.186,1.14]]},
 竹筏汊:{flare:2.651,entry:1.382,exit:-1.883,approach:121,rejoin:116,turns:[-1.62,0.34,-1.64],finish:1.079,necks:[[0.66,0.297,-0.679]]},
}
