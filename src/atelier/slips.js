import {PI,TAU} from '../util.js'
import {mix} from '../data.js'
import {inks} from '../washField.js'
import {curve,DRY,VERSE,LIGHT,TRACE,WASH} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {SCROLL} from './life.js'
// A bent bamboo slip with a bevel on either side. Two inked cords and
// the characters it bears move with the same stroke, not a screen layer.
function tablet(b,map,o,c,clay,paper){
 const edge=[[.036,0],[.98,0],[1,-.014],[.996,-.044],[.04,-.043],[0,-.028],[0,-.014],[.036,0]]
 for(let j=0;j<edge.length-1;j++){
  let [v,h]=edge[j],[w,d]=edge[j+1]
  b.add(b.lod?5:14,j===0?5:1,(u,t)=>map(u,mix(v,w,t),mix(h,d,t)),j===0?c:j===1||j===6?paper:clay,{...o,shade:j===0?paper:clay,mode:j===0?WASH:TRACE})
 }
 for(let u of [.083,.914]){
  b.line([map(u,0,-.01),map(u,.51,.008),map(u,1,-.01)],'#372425',.013,o)
 }
}
export function bambooBook(b){
 const [jet,wood,honey,flax,red]=inks[23],ivory='#ffe4ad',pitch='#241d22',black='#231c29',burnt='#88311e'
 baseWash(b,.656,.546,2.077)
 b.ridge([[-2.334,.46,.46,-.167,.173],[-2.136,.573,.592,-.236,.151],[-1.459,.512,.729,-.219,.129],[-.844,.558,.642,-.107,.091],[.486,.622,.696,-.272],[1.362,.544,.763,-.218],[1.973,.586,.719,-.248],[2.191,.311,.471,-.164]],wood,{shade:pitch})
 canopy(b,[[-1.154,.276,.697,-.071,.136],[-.557,.472,.983,-.218,.163],[.011,.506,1.232,-.664,.156],[.621,.493,1.221,-.647,.054],[1.13,.447,1.029,-.334,-.16],[1.5,.32,.808,-.138,-.071]],{rail:black,fine:flax,glaze:'#473436',arch:3.276})
 for(let j=-2;j<=2;j++){
  const p=(u,v,h)=>[(j+v-.5)*.179,.539+.213*u-.033*j*j+.087*Math.sin(u*PI)+h,-2.327+.04*j*j+u*1.162]
  tablet(b,p,{life:SCROLL,phase:j*.843,range:.45},honey,wood,flax)
 }
 b.pair(s=>{
  for(let k of [-1,1]){
   b.leaf([[.126,.414,2.166*k],[.411,.596,2.029*k],[.633,.853,1.643*k],[.633,.807,1.247*k],[.611,.618,.741*k]],
    [[.126,.241,2.164*k],[.442,.227,2.023*k],[.527,.249,1.791*k],[.584,.269,1.207*k],[.607,.307,.783*k]],pitch,{shade:wood,bulge:.041})
   let arch=[[.244,.29,k*2.224,.023],[.769,.438,k*2.159,.193],[.847,.841,k*1.783,.217],[.861,.909,k*1.257,.229],[.779,.731,k*.873,.188],[.696,.332,k*.556,.007]]
   b.ribbon(arch,jet,{shade:wood,bow:-k*.143})
   b.ribbon([[.469,.224,2.236*k,.008],[.964,.447,2.034*k,.116],[1.062,.868,1.641*k,.104],[1.077,.862,1.166*k,.058],[.883,.572,.686*k,.013]],red,{axis:'y',shade:burnt,mode:DRY})
   // The front corners curl back into the binding, as in a rolled scroll.
   b.line([[.547,.568,2.17*k],[.77,.78,1.945*k],[.947,.945,1.625*k],[.882,.978,1.313*k],[.729,.844,.851*k]],flax,.043)
   seam(b,[[.484,.653,1.945*k],[.65,.842,1.622*k],[.602,.796,1.166*k],[.537,.676,.678*k]],honey,.018)
  }
  b.ribbon([[.781,.683,-1.021,.003],[.764,.501,-.689,.193],[.652,.476,-.131,.146],[.709,.496,.433,.227],[.804,.812,.942,.063]],jet,{axis:'y',shade:wood})
  b.ribbon([[.899,.433,-.965,.032],[.928,.206,-.659,.107],[.883,.173,.036,.08],[.897,.269,.684,.148],[.975,.607,.949,.018]],pitch,{axis:'y',shade:wood})
  for(let j=-3;j<=3;j++){
   let p=(u,v,h)=>[.844+.074*Math.sin(u*PI)+h,.278+u*(.514+.019*Math.abs(j)),.217*(j+v*.915-.371)-u*.178]
   tablet(b,p,{life:SCROLL,phase:(j+3)*.549,range:.646},j%2?honey:'#c19657',wood,flax)
  }
  b.line([[.954,.349,-.862],[.928,.244,-.321],[.919,.323,.613],[.971,.627,1.01]],red,.027)
  b.ribbon([[.081,.47,2.218,.007],[.49,.497,2.177,.156],[.786,.558,2.167,.153],[1.063,.807,1.998,.019]],black,{axis:'y',shade:wood})
  let handle=[[.792,.677,1.875],[.913,.934,1.704],[.841,1.171,1.852],[.737,1.153,2.046],[.703,.953,2.168],[.795,.884,2.166],[.851,1.014,2.091],[.741,1.048,2.041]]
  b.line(handle,honey,.061,{shade:flax,life:SCROLL,phase:3})
  seam(b,handle.map(([x,y,z])=>[x+.017,y+.05,z+.031]),wood,.017,{life:SCROLL,phase:3})
  b.ribbon([[.776,1.014,2.111,.004],[.889,.838,2.257,.084],[.986,.636,2.248,.042],[.946,.354,2.312,.009]],red,{wind:.463,mode:DRY,life:SCROLL,phase:3})
 })
 for(let j=0;j<7;j++){
  let m=j-3
  let p=(u,v,h)=>[.184*(m+v*.946-.472),.598+.653*u+.006*m*m,2.257-.409*u-.007*m*m+h]
  let o={life:SCROLL,phase:Math.abs(m),range:.636}
  tablet(b,p,o,'#bd8e46',wood,flax)
  for(let line=0;line<2;line++){
   b.add(12,8,(u,v)=>p(.533-line*.342+.284*v,.054+.91*u,.013),flax,{...o,mode:VERSE,seed:j+line*7})
  }
 }
 b.line([[-.778,.333,2.116],[-.367,.25,2.176],[.367,.25,2.176],[.778,.333,2.116]],jet,.038)
 lights(b,[[.061,.376,-2.381],[.427,.437,-2.334],[.873,.519,-2.166],[1.061,.796,-1.944]],
 [[.046,.499,2.36],[.489,.531,2.283],[.932,.617,2.171],[1.046,.834,1.993]],ivory,'#ff3f20')
 signature(b,.326,2.364,.263)
 return {lamps:[.63,.559,2.219],exhausts:[[-.541,.276,2.226],[.541,.276,2.226]],shift:.021,radius:.383}
}
