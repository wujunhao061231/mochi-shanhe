import {skin} from '../craft.js'
import {beam,chain,jewel} from './toolkit.js'
import {PI,TAU} from '../util.js'

const pair=[-1,1]
export function watersideModels(make,p,id){
 if(![0,1,4].includes(id))return
 const red=id===4?'#634036':'#963926',dark='#362527',brass='#cc924b',wood='#774627',bone='#cfc1a2',tile=id===0?'#134347':p.roof
 // Open pavilion on an octagonal stone plinth. Brackets, turned corners
 // and a ridge bell are modelled on both storeys.
 make('waterTower',b=>{
  b.pole(0,0,-18,18.19,7.71,p.rock,6.823,10,skin.brick)
  for(let [y,h,r,c] of [[-.331,.183,7.19,p.stone],[-.164,.263,7.38,p.stone],[.09,.097,7.28,red],[.177,.183,7.34,bone]]){
   b.pole(0,0,y,h,r,c,r,10)
  }
  for(let i=0;i<10;i++){
   let pt=(a,r,y)=>[r*Math.cos(a*TAU/10),y,r*Math.sin(a*TAU/10)]
   b.quad([0,.36,0],pt(i,7.34,.36),pt(i+1,7.34,.36),[0,.36,0],bone)
   let p0=pt(i,6.71,.264)
   b.pole(p0[0],p0[2],.325,1.296,.139,red,.137,6)
   b.pole(p0[0],p0[2],1.624,.226,.178,brass,.02,6)
   for(let d of [.771,1.372])beam(b,pt(i,6.71,d),pt(i+1,6.71,d),.089,red,.089,4)
  }
  for(let j=0;j<2;j++){
   let k=j?.726:1,h=.329+j*6.27
   b.clad(skin.rail,0,h-.143,0,k*7.27,.436,k*7.27,red)
   for(let s of pair){
    for(let n=-1;n<=1;n++){
     let x=n*k*3.431,z=s*k*3.431
     for(let [v,w,t] of [[x,z,0],[n?0:z,0,1]]){
      if(t&&n)continue
      b.pole(v,w,h+.217,4.718*k,.231*k,red,.208*k,9)
      for(let [y,r,c] of [[.137,.31,bone],[.42,.247,brass],[3.477,.241,brass],[3.966,.307,red]]){
       b.pole(v,w,h+y*k,.187*k,r*k,c,r*k,7)
      }
      b.clad(skin.wood,v,h+3.92*k,w,.551*k,.497*k,2.84*k,dark)
      b.clad(skin.lintel,v,h+4.31*k,w,3.631*k,.434*k,.538*k,red)
      for(let d of pair){
       b.prism(v+k*d*.582,h+4.11*k,w,.273*k,.374*k,.961*k,red)
       b.prism(v,h+4.01*k,w+k*d*.726,.763*k,.432*k,.344*k,red)
      }
     }
     if(n)b.lantern(x,h+3.442*k,z+1.31*s*k,id===4?'#c87f49':'#ce4a25',1.014*k)
    }
    if(j){
     b.clad(skin.screen,0,h+.468,3.213*s*k,6.45*k,3.311*k,.17,bone)
     b.clad(skin.lattice,3.213*s*k,h+.468,0,.17,3.311*k,6.451*k,bone)
    }
   }
   b.prism(0,h+4.611*k,0,9.281*k,.246*k,9.281*k,dark)
   b.roof(0,h+4.793*k,0,12.119*k,12.119*k,k*(j?4.84:3.91),tile,brass,false,j?.009:.076)
  }
  for(let [y,r,d,c] of [[13.11,.638,.63,red],[13.714,.47,.156,brass],[13.895,.391,.426,tile],[14.341,.206,1.14,brass]]){
   b.pole(0,0,y,d,r,c,r*.29,8)
  }
 })
 make('landing',b=>{
  for(let i=-8;i<=8;i++)b.clad(skin.wood,i*.758,.03,0,.728,.233,6.293,i%3?wood:'#96674d')
  for(let s of pair)for(let i=-1;i<=1;i++){
   let x=i*5.893,z=s*2.715
   b.pole(x,z,-7,8.131,.189,dark,.194,8,skin.wood)
   for(let h of [.714,.812])b.pole(x,z,h,.083,.216,brass,.218)
   if(i===0)continue
   beam(b,[x,-3.19,z],[0,0,z],.134,wood,.14,5)
  }
  for(let n=0;n<3;n++){
   let x=3.8+.66*n,z=1.7-1.416*n
   b.clad(skin.wood,x,.264,z,1.15,1.114,1.21,'#b38b55')
   for(let h of [.388,1.127])b.prism(x,h,z,1.204,.13,1.257,wood)
  }
  for(let i=0;i<8;i++)b.pole(-3.8,-1.52,.25+i*.069,.086,.671,'#cdab69',.669,8)
 })
 make('cloudRoom',b=>{
  b.prism(0,-.924,0,12.61,.997,8.213,bone)
  for(let k of pair){
   for(let x of [-5,0,5]){
    let z=k*3.436
    b.clad(skin.wood,x,-14,z,.331,18.83,.336,dark)
    b.prism(x,3.257,z,1.419,.267,.31,red)
    b.prism(x,3.614,z,1.07,.271,.336,red)
    b.clad(skin.lintel,x,3.821,z,5.14,.614,.334,red)
    b.lantern(x+.64,2.819,z+k*.429,'#b9341b',.761)
    for(let s of pair)beam(b,[x,-3.46,z],[x+s*1.74,-.624,z],.132,red,.128,4)
   }
   b.clad(skin.rail,0,.104,k*3.391,11.272,1.124,.218,wood)
   b.clad(skin.rail,k*5.44,.104,0,.211,1.124,6.72,wood)
  }
  b.roof(0,4.52,0,15.786,10.729,3.189,tile,brass,false,.64)
 })
}
