import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,LANTERN,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {CAUDAL} from './life.js'
import {mix} from '../data.js'
// The scales slide under the next row. The far end tapers into two fins.
export function carp(b){
 const [dark,red,orange,silk,thread]=inks[11],honey='#ffb32c',black='#331423',white='#fff3cb'
 baseWash(b,.665,.57,2.064)
 b.ridge([[-2.285,.237,.557,-.094,.014],[-2.183,.578,.752,-.175,.143],[-1.846,.647,.887,-.294,.047],[-1.213,.711,.931,-.242],[-.236,.775,.764,-.407],[.693,.67,.749,-.368],[1.666,.511,.912,-.376],[2.211,.252,.579,-.105]],orange,{shade:red,shape:1.49,mode:LANTERN})
 canopy(b,[[-1.39,.364,.847,-.09,.088],[-.758,.487,1.173,-.339,.14],[-.104,.625,1.329,-.668,.062],[.409,.638,1.27,-.653,.009],[1.171,.508,1.049,-.361,-.163],[1.408,.37,.785,-.102]],{rail:red,fine:honey,glaze:'#713d52',arch:3.246})
 b.ribbon([[0,1.247,-.349,.021],[0,1.336,-.104,.131],[0,1.34,.389,.174],[0,1.239,.869,.104],[0,1.131,1.533,.013]],silk,{shade:orange,mode:LANTERN})
 b.pair(()=>{
  for(let k of [-1,1]){
   let arc=[[.528,.293,2.125,.04],[.868,.626,2.052,.211],[.871,.892,1.718,.241],[.858,.966,1.287,.268],[.804,.837,.948,.167],[.786,.546,.734,.077],[.706,.467,.414,.013]].map(([x,y,z,w])=>[x,y,k*z,w])
   b.ribbon(arc,k>0?red:orange,{shade:k>0?orange:silk,bow:-k*.282,mode:LANTERN})
   for(let j=0;j<2;j++){
    let a=arc.map(([x,y,z,w])=>[x+w*(.428+j*.449),y+.032,z,w*.042])
    b.line(a,j?thread:red,.01)
   }
   b.ribbon([[.264,.321,k*2.216,.003],[.674,.293,k*2.185,.077],[.97,.439,k*2.076,.08],[1.098,.723,k*1.865,.024]],red,{axis:'y',shade:orange})
  }
  // Half hoop ribs outline the rice paper belly.
  const o={life:CAUDAL,range:.284}
  b.ribbon([[.772,.737,-1.002,.015],[.791,.558,-.655,.221],[.798,.563,-.069,.273],[.768,.526,.535,.251],[.717,.685,1.066,.012]],silk,{mode:LANTERN,axis:'y',shade:honey,...o})
  for(let j=0;j<=5;j++){
   let z=-.794+j*.301
   b.line([[.594,.847,z],[.827,.782,z+.017],[.877,.518,z+.054],[.822,.305,z+.136],[.653,.204,z+.239]],red,.015,o)
  }
  b.line([[.791,.473,-.848],[.869,.231,-.623],[.888,.207,.293],[.833,.333,.748],[.861,.64,.976]],thread,.026,o)
  for(let i=0;i<2;i++)for(let j=0;j<5;j++){
   let x=.896-.024*i,y=.702-.214*i,z=-.768+j*.293+i*.114
   let pt=(u,v)=>{
    let q=(v-.5)*2,a=u*Math.PI
    return [x+.023*u+.037*Math.sin(a)+.032*(1-q*q),y+.157*q-.056*u,z+.13*q+.226*u+.15*u*Math.sqrt(1-q*q)]
   }
   let tone=(j+i)%4===2?orange:i===0?red:honey
   b.add(b.lod?5:11,b.lod?6:14,pt,tone,{mode:LANTERN,shade:i===0?red:orange,...o})
   b.line(Array.from({length:13},(_,k)=>{let p=pt(1,k/12);p[0]+=.04;return p}),i===0?red:'#bc4b23',.012,{...o,n:b.lod?6:15,m:b.lod?3:5})
   if(!b.lod)seam(b,Array.from({length:13},(_,k)=>{let p=pt(.789,k/12);p[0]+=.032;return p}),honey,.012,{...o,n:13,m:4})
  }
  // A pectoral fin slides forward on the inside of a turn.
  b.ribbon([[.797,.586,-.742,.013],[.993,.553,-.561,.135],[1.081,.488,-.306,.152],[1.104,.492,-.064,.057],[1.156,.607,.086,.009]],red,{shade:orange,axis:'y',mode:LANTERN,life:CAUDAL,range:.416})
  seam(b,[[.796,.581,-.75],[1.108,.552,-.382],[1.136,.507,-.147],[1.159,.591,.061]],thread,.013,{life:CAUDAL,range:.416})
  b.oval([.56,.706,-2.103],[.163,.136,.093],thread)
  b.oval([.554,.706,-2.126],[.133,.117,.101],black)
  b.oval([.556,.712,-2.194],[.073,.073,.047],orange,{mode:LIGHT})
  seam(b,[[.08,.535,-2.326],[.496,.43,-2.355],[.732,.344,-2.289],[.984,.369,-2.226],[1.081,.483,-2.041]],thread,.023)
  b.ribbon([[.061,.369,2.162,.044],[.412,.387,2.191,.179],[.876,.622,2.115,.097],[1.031,.813,1.969,.022]],red,{shade:orange,axis:'y',mode:LANTERN})
  const f=curve([[.031,.844,1.139],[.21,1.01,1.479],[.728,1.156,1.807],[1.031,1.136,2.192],[1.062,1.214,2.509]])
  const g=curve([[.031,.844,1.139],[.061,.724,1.452],[.115,.653,1.801],[.31,.697,2.111],[.512,.733,2.228],[.862,.958,2.213],[1.062,1.214,2.509]])
  const tail=(u,v)=>{
   const A=f(u),B=g(u),q=4*v*(1-v)
   return [mix(A[0],B[0],v),mix(A[1],B[1],v)+q*.136*Math.sin(PI*u),mix(A[2],B[2],v)+.046*Math.sin(v*6*PI)*u]
  }
  let move={life:CAUDAL,range:.829}
  b.add(b.lod?23:48,b.lod?10:28,tail,red,{shade:red,mode:LANTERN,...move})
  for(let j=0;j<6;j++)b.line(Array.from({length:22},(_,i)=>[...tail(i/21,j/5).map((v,i)=>i===2?v+.015:v),j===5||j===0?.019:.009]),j%2?thread:silk,.013,{n:b.lod?13:24,m:b.lod?3:4,...move})
  b.ribbon([[.083,.654,1.458,.01],[.176,.37,1.743,.084],[.423,.286,2.04,.083],[.664,.18,2.287,.011]],orange,{shade:red,life:CAUDAL,range:.352,axis:'x'})
 })
 lights(b,[[.044,.389,-2.325],[.416,.451,-2.29],[.778,.576,-2.201],[.939,.756,-1.995]],
 [[.124,.566,2.264],[.412,.477,2.253],[.795,.515,2.182],[.987,.714,2.028]],white,'#ff3633')
 signature(b,.339,2.284,.25)
 return {lamps:[.692,.519,2.234],exhausts:[[-.367,.231,2.17],[.367,.231,2.17]],shift:-.034}
}
