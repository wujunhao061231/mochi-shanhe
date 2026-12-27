import * as T from 'three'
import {raisedBed} from './abutment.js'
import {approachMark} from './cues.js'
import {edge} from '../forks.js'
import {clamp,smooth,mix,rng} from '../data.js'
import {PI,TAU,canvas,texture,basic} from '../util.js'
import {nearCut} from '../crossings.js'
import {skin} from '../craft.js'
import {beam,chain,jewel,relief,ovalArc} from './toolkit.js'
import {flora,ritual,loom,weathered} from './waysides.js'
import {portico} from './vaults.js'

// Each approach has a small composition. A negative offset means the piece
// stands on the main road before the split. Distances are local metres.
// c spans the road, o stands on the outside of the entry, i on the inside.
import {journeys} from '../journeys/atlas.js'
export const compositions={
 ...Object.assign({},...journeys.map(j=>j.approaches)),
 荷风堤:'lotus o-26 o-11 c15 c34 c53',
 云中渡:'feather o-16 c11 c30',
 听泉径:'stone o-11 | bamboos i32 | ewer o25 o47 i66',
 松间栈道:'fir o-24 o3 | cables c18 c48',
 虹桥:'arch c35 | ball o-20 o-5 o9',
 灯影坊:'fringe c21 c37 c53 | booth o-8',
 竹影巷:'bamboos o-26 o2 i25 o36 i45 | print o16',
 鼓楼道:'watch c34 | drum o-18 o-4',
 鹊桥:'ball o-33 o-16 o1 c26 c42 c58 | knot o14',
 鸣沙脊:'pinion o-33 o-13 c19',
 石窟小径:'stone o-12 | fane c28 | grotto i48',
 古道关:'mud c35 | pennant o-23 o-5',
 飞天栈道:'stole c14 c49 | pinion o-14',
 月泉岸:'crescent o-15 o19 | palm o-44 i37 o46',
 北门关:'drum o-43 i27 i74',
 云中雪径:'spear o-22 o-9 o4 | frost o23',
 烽台岭:'fire o-13 c29 | spear i46 o60',
 隐龙洞:'stone o-23',
 凌霄台:'frost o-26 i22 o35 | gong o1',
 第六水门:'frost o-34 o-5 | gong o19',
 关山道:'spear o-17 c18 c35 | drum o28',
 渔舟汀:'basket o-26 i20 o43 | spar o3',
 幽篁径:'bamboos o-26 o-13 o2 i27 o37 i49 | knot o16',
 雨廊:'moon c33 | parasol o-18 o-2',
 鹭洲桥:'feather o-13 o14 | ewer i32 o54',
 白墙巷:'print o-14 | eaves c28 c53',
 枫林径:'maple o-27 o-3 i29 o44 | print o16',
 穿云关:'feather o-25 c16 | stone o7',
 鳌鱼洞:'fir o-9 o16',
 仙人桥:'knot o-27 o-8 o11',
 松谷岩:'fir o-23 i32 o49 | stone o7',
 石笋门:'fir o-17 | maple o-39',
 霞光顶:'halo o-18 | pinion c16',
 悬壁栈:'pennant o-31 o-17 | blade o-3',
 引泉埂:'rice o-23 o-8 | ewer o11',
 横剑桥:'blade o-28 c14 c35',
 古柏道:'print o14',
 猿猱径:'gong o32',
 一线天:'stone o-19',
 悬泉阁:'ewer o-18 o-3',
 金牛关:'blade o-18',
 天索桥:'pennant o-11',
 云下涧:'halo o-17 | stole c24',
 落星谷:'stone o-16 | star o8 i27 o36 i55',
 揽月台:'crescent o-27 | star o-7 | halo c35',
 归雁桥:'feather o-27 o-8 c29 | knot i42',
 扶摇廊:'star o-32 o-11 | pinion o4 | halo c37',
 燕尾巷:'eaves c29 | booth o-17',
 福船飞渡:'spar o-32 o-6 c32 | basket i54',
 珊瑚峡:'fan o-27 i25 o43 | pearl c36',
 沉舟径:'wreck o-13 i28 | fan o12 o32 i52',
 潮间滩:'spar o-22 c16 | basket o-4',
 双塔门:'fane c37 | ball o-19 o-7 o8',
 归航落桥:'drum o-21 | fringe c23',
 水车坪:'basket o-16 | indigo c28 | ewer o16',
 七星埂:'rice o-33 o-11 c15 c39 | star o25',
 龙背云桥:'pinion o-28 | cables c25 c73',
 金穗落谷:'rice o-27 o-12 o3 c29 c47 | wind o15',
 吊脚楼:'indigo c35 c68 | booth o-22',
 听泉廊:'bamboos o-28 i25 o53 | ewer o-9 o28',
 竹筏汊:'basket o-26 c26 | bamboos o-6 i44',
 晒谷台:'wind o-19 o2 | rack o16 o38 i62'
}
const berth={
 lotus:1.81,bamboos:3.43,stone:1.51,feather:1.38,drum:1.653,ball:2.49,knot:1.34,
 print:1.43,booth:2.576,ewer:1.56,spar:1.511,parasol:2.23,halo:2.26,blade:1.972,
 star:2.042,pearl:2.485,rice:2.04,rack:2.336,wind:1.93,fire:1.57,gong:1.722,
 fir:1.83,maple:1.79,fan:1.68,wreck:2.55
}
const beamWidth={moon:11.6,fort:11.51,mud:11.71,dark:18.9,eaves:7.33,fane:7.21,watch:7.67}
const archForms=new Set(['arch','watch','moon','fane','fort','dark','mud','eaves','fringe','stole','indigo','cables'])
function recipe(f){
 return compositions[f.name].split(' | ').map(row=>{
  const [art,...where]=row.split(' ')
  return {art,where:where.map(x=>[x[0],+x.slice(1)])}
 })
}
export function registerWays(make,P,id,routes){
 const need=new Set()
 for(let row of routes)for(let item of recipe({name:row[4]}))need.add(item.art)
 make('braceBase',b=>{
  b.clad(skin.wood,.35,-.587,0,1.79,.393,1.631,P.rails)
  b.clad(skin.rail,.671,-.234,0,1.247,.254,1.702,P.stone)
  for(let s of [-1,1]){
   beam(b,[-.23,-1.686,s*.482],[1.076,-.487,s*.482],.147,P.wood,.114,5,skin.wood)
   b.prism(.841,-.331,s*.843,.81,.116,.106,P.rim)
  }
 })
 const mount=(key,build)=>{
  if(need.has(key))make('apron'+key,build)
 }
 for(let fn of [flora,ritual,loom,weathered,portico])fn(mount,P,id)
}
export function prepareWays({t,at,pack,P,lights,clock,scene,clear,terrain}){
 const marks=approachMark(scene,t,clock)
 function dress(f){
  marks.place(f)
  const k=f.side
  for(let {art,where} of recipe(f)){
   const broad=archForms.has(art),tall=['fir','stone','palm','maple','wreck','wind','rack','booth'].includes(art)
   let last=-31
   for(let [which,d] of where){
    const row=d<0?0:f.id
    let s=f.s+d/(row?f.scale:1)
    if(nearCut(t,s,row,8,11))continue
    let p=t.sample(s,0,0,{},row)
    const nominal=art==='pinion'||art==='feather'?1.09:1
    const sprout=t.id===5&&(art==='maple'||art==='fir')
    const spacing=sprout?4.296:berth[art]||1.34
    if(broad){
     // A vaulted opening is always wider than the actual collision rails.
     let sx
     for(let m=Math.max(d,last+9);m<d+75;m+=2.65){
      s=f.s+m/f.scale;p=t.sample(s,0,0,{},row)
      let size=(p.width+.47)/5.35
      if(nearCut(t,s,row,12,24))break
      if(!clear.rim(p,(beamWidth[art]||6.561)*size+.553,row))continue
      sx=size;last=m;break
     }
     if(!sx)continue
     at('apron'+art,p,-p.heading,sx,1,1,p.bank,p.pitch)
     if(art==='fringe'||art==='stole'||art==='arch')lights.push({...p,y:p.y+5.7})
    }else for(let hand of which==='c'?[-1,1]:[which==='i'?-1:1]){
     const side=k*hand
     const q=t.sample(s,side*(edge(p,side)+spacing),-.041,{},row)
     const sc=nominal*(.953+.107*Math.sin(d*.845+f.id))
     if(!clear.rim(q,tall?4.96:2.327,row))continue
     if(!tall&&art!=='bamboos'){
      let foot=t.sample(s,side*edge(p,side),-.041,{},row)
      at('braceBase',foot,-p.heading,side*spacing,1,1,p.bank,p.pitch)
     }
     if(tall||art==='bamboos'){
      const rocky=art==='stone',building=art==='booth'
      const skip=art==='wreck'
      let xscale=sprout?1.626:rocky||building?1.762:art==='rack'?1.446:art==='bamboos'?1.086:.865
      let zscale=rocky||building?1.336:art==='bamboos'?1.093:.743
      const offset=(rocky?1.414:building?1.56:.43)*sc
      const foot=t.sample(s,side*(edge(p,side)+spacing+offset),-.112,{},row)
      foot.y=q.y-.063
      if(!skip&&clear.rim(foot,Math.max(2.2,zscale*3.138),row))raisedBed({t,at,clear,terrain},foot,side,-q.heading,xscale*sc,zscale*sc)
     }
     if(sprout){
      at(art==='maple'?'tree_redMaple':'tree_cloudPine',q,-p.heading-side*.23,side*.587*sc,1.242*sc,.752*sc)
     }else at('apron'+art,q,-q.heading,side*sc,sc,sc,p.bank*.3,p.pitch*.16)
     if(['fire','ball','pearl','star','drum'].includes(art)){
      const y=art==='fire'?4.53:art==='star'?3.69:3.31
      lights.push({...q,y:q.y+y*sc})
     }
    }
   }
  }
 }
 return {dress,dispose:marks.dispose}
}
