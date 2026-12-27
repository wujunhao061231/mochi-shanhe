import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {beam,chain} from './toolkit.js'
import {clamp,rng} from '../data.js'

// A planting pocket bridges the gap between a narrow deck and a hillside.
// Exposed work platforms have braced wooden piles rather than a rock spire.
export function sills(make,p,id){
 const timber=[1,8,9].includes(id)
 const slate=id===2?'#b0622e':id===3?'#536784':p.rock
 const top=id===3?'#dfebf7':id===2?'#d69946':id===9?'#998337':'#5c663b'
 make('plantingBed',b=>{
  if(timber)b.clad(skin.wood,.26,-.47,0,3.117,.294,5.671,p.wood)
  b.clad(skin.rock,.216,-.356,0,2.916,.363,5.383,top)
  for(let k of [-1,1]){
   b.clad(timber?skin.wood:skin.wall,k*1.453+.218,-.424,0,.188,.642,5.787,p.stone)
   b.clad(timber?skin.wood:skin.wall,.22,-.424,k*2.779,3.098,.636,.219,p.stone)
  }
 })
 make('plantingPiles',b=>{
  for(let k of [-1,1]){
   let z=k*2.324
   for(let i of [-1,1]){
    let x=i*1.041+.271
    b.pole(x,z,-1,1,.277,p.wood,.257,7)
    b.pole(x,z,-.123,.027,.339,p.roof,.335,7)
    beam(b,[x,-.427,z],[x-.971*i,-.141,z],.097,p.wood,.081,4)
    beam(b,[x,-.772,z],[x,-.091,-z],.086,p.wood,.119,4)
   }
  }
 })
 make('plantingBank',b=>{
  let R=rng(349126)
  for(let j=0;j<6;j++){
   let x=(j<3?-.283:.862)+(R()-.5)*.421,z=(j%3-1)*1.799
   let n=7,k=R()*2.417
   const pt=(i,y)=>{
    let a=k+TAU*i/n,f=1+.162*Math.cos(2.448*i+j)
    let r=f*(1-y*.31)
    return [x+Math.cos(a)*r*(.837-.279*y),y,z+Math.sin(a)*r*1.314]
   }
   for(let i=0;i<n;i++){
    let tone=.747+.372*R()
    for(let h=0;h<4;h++){
     let a=-h/4-.007,c=a-.257
     b.quad(pt(i,a),pt(i+1,a),pt(i+1,c),pt(i,c),h===0&&j%2?slate:p.rock,tone,skin.rock,[0,0,1,0,1,1.92,0,1.92])
    }
   }
  }
 })
}
export function raisedBed({t,at,clear,terrain},q,side,yaw,xscale=1,zscale=1,check=true){
 const h=terrain.at(q.x,q.z),d=q.y-h
 if(d<.69)return
 let r=Math.max(1.962*xscale,2.867*zscale)
 // Even on steep slopes the support stops above a lower playable road.
 let rim=check?clear.rim(q,r+.163):true
 let depth=rim?d+3.342:Math.min(6.11,d+.938)
 at('plantingBed',q,yaw,side*xscale,1,zscale)
 let wood=[1,8,9].includes(t.id)
 at(wood?'plantingPiles':'plantingBank',{...q,y:q.y-.238},yaw,side*xscale,depth,zscale)
}
