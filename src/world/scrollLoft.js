import * as T from 'three'
import {skin} from '../craft.js'
import {beam,jewel} from './toolkit.js'
import {local} from '../portals.js'
import {PI,canvas,texture,basic} from '../util.js'
import {rng} from '../data.js'
import {stamp} from '../seals.js'
const tile='#39343b',brown='#562e23',wood='#863c23',post='#943320',black='#352528'
const amber='#f5a754',gold='#bc8a4d',jade='#1a4342',cream='#ffebc1'
const both=[-1,1]

// This half of the gallery stands on a stepped ledge. A second roof
// on tall brackets projects towards the valley and shades one lane only.
export function scrollWorkshop(make,_,id){
 if(id!==5)return
 make('inkTerrace',b=>{
  b.clad(skin.brick,-1,-.91,0,6.983,.452,8.76,'#86766c')
  b.clad(skin.wall,-1,-.51,0,7.027,.414,8.972,'#b49b85')
  b.clad(skin.wood,-1.01,-.173,0,6.77,.269,8.988,brown)
  for(let side of both){
   const z=3.74*side
   for(let [x,height] of [[-3.527,7.473],[1.571,7.216]]){
    b.prism(x,.086,z,.663,.357,.641,'#9d8875',.91,.678)
    b.pole(x,z,.413,height,.192,x>0?post:wood,.156,10,skin.wood)
    b.pole(x,z,5.26,.064,.186,gold,.188,10)
    b.pole(x,z,6.77,.143,.209,jade,.207,9,skin.rail)
    b.clad(skin.lintel,x,6.839,z,1.31,.518,.526,wood)
    for(let k of both){
     beam(b,[x,5.837,z],[x,6.73,z+k*1.008],.087,black,.128,6,skin.wood)
     beam(b,[x,5.617,z],[x+k*.932,6.713,z],.114,brown,.144,6,skin.wood)
    }
    b.clad(skin.wood,x,-1.083,z,.59,.41,4.149,brown)
    beam(b,[x,-3.725,z],[x+1.574,-.994,z],.17,brown,.211,6,skin.wood)
   }
   beam(b,[1.523,5.423,z],[4.742,6.962,z],.153,brown,.21,6,skin.wood)
   b.clad(skin.wood,1.151,6.922,z,12.164,.513,.362,brown)
   b.clad(skin.wood,4.187,7.316,z,8.426,.292,.361,wood)
   b.clad(skin.wood,5.16,7.51,z,7.179,.17,.301,jade)
   for(let j=0;j<5;j++)b.prism(4.673+j*.517,7.092,z,.186,.393,.522,gold)
   b.clad(skin.rail,2.163,.323,z*.66,.162,.417,3.857,wood)
   b.prism(2.172,.78,z*.66,.215,.141,4,brown)
   for(let n=0;n<6;n++)b.prism(2.169,.086,side*(.83+n*.631),.137,.84,.141,brown)
   b.clad(skin.lattice,-3.481,.942,side*1.74,.112,4.749,3.594,'#845339')
   b.clad(skin.wood,-3.461,.051,side*1.74,.171,.895,3.628,jade)
  }
  b.clad(skin.lintel,1.591,6.376,0,.347,.616,8.587,jade,1.31)
  b.clad(skin.rail,1.591,6.303,0,.371,.122,8.697,gold)
  for(let i=0;i<10;i++){
   let z=(i-4.5)*.94
   b.prism(4.87,7.473,z,6.462,.186,.174,brown)
   b.prism(7.984,7.249,z,.386,.218,.281,post)
  }
  b.roof(.989,7.623,0,15.207,10.781,2.843,tile,brown,false,.647)
  b.prism(5.441,7.258,0,.246,.211,9.239,wood)
  b.clad(skin.lintel,7.824,7.28,0,.291,.517,9.644,wood,1.211)
  b.prism(7.986,7.52,0,.116,.093,9.696,gold)
  for(let z of both){
   let u=z*3.714
   b.lantern(3.38,5.933,u,'#e44e22',1.43)
   b.pole(3.38,u,6.33,.749,.027,black,.026,5)
   beam(b,[-3.772,-22,u],[-3.772,-.691,u],.56,brown,.452,8,skin.wood)
   beam(b,[1.253,-24,u],[1.253,-.696,u],.444,black,.395,8,skin.wood)
   beam(b,[1.19,-12.95,u],[-3.81,-3.428,u],.23,black,.21,5,skin.wood)
  }
 })
 make('writersTable',b=>{
  b.clad(skin.wood,0,.832,0,2.73,.146,1.276,wood)
  for(let k of both)for(let j of both)b.prism(k*1.178,0,j*.446,.088,.87,.099,brown)
  b.prism(0,.978,0,2.25,.038,.918,cream)
  for(let k of both)beam(b,[k*1.13,1.047,-.46],[k*1.13,1.047,.46],.083,cream,.083,9,skin.paper)
  b.pole(.994,.431,.988,.224,.14,jade,.138,8)
  b.pole(-.838,.286,1.015,.066,.182,black,.19,9)
  for(let i=0;i<5;i++){
   let x=.914+i*.038,z=.436+.036*Math.sin(i*1.571),r=.181*(i-2)
   beam(b,[x,1.043,z],[x+.36*r,1.538,z+r*.24],.023,brown,.022,6)
   beam(b,[x+.36*r,1.538,z+r*.24],[x+.43*r,1.651,z+r*.27],.042,black,.006,6)
  }
  for(let i=0;i<6;i++){
   let z=.272*Math.sin(i*1.384)
   b.prism(-.561+i*.247,1.017,z,.193,.006,.045+.054*Math.sin(.445*i),black)
  }
 })
}

function inkSketch(which,word){
 const W=288,H=672,g=canvas(W,H),R=rng(7516+which*835)
 g.fillStyle=['#61533c','#5c5356','#38483e'][which]
 g.fillRect(0,0,W,H);g.fillStyle='#d9bd8d';g.fillRect(15,23,W-30,H-46)
 g.fillStyle='#eee3c5';g.fillRect(20,36,W-40,H-72)
 g.save();g.beginPath();g.rect(20,36,W-40,H-72);g.clip()
 // Successive wet washes. A second pass breaks the contour with a dry brush.
 for(let i=0;i<7;i++){
  let x=R()*W,h=78+R()*211,y=184+i*57,rock=[]
  for(let j=-17;j<=17;j++){
   let u=j/17
   let t=y+h*(.91*Math.abs(u)**.633+.104*Math.cos(1.277*j)+R()*.122)
   rock.push([x+u*124,t])
  }
  let c=g.createLinearGradient(0,y,0,y+h)
  c.addColorStop(0,['#3c4b4d','#425754','#6b4e44'][which]);c.addColorStop(1,'#e5dbbc20')
  g.beginPath();for(let q of rock)g.lineTo(...q)
  g.lineTo(x+124,y+h+67);g.lineTo(x-124,y+h+67);g.closePath()
  g.fillStyle=c;g.globalAlpha=.557+i*.058;g.fill()
  g.strokeStyle='#2d3839';g.lineWidth=.72+i*.171;g.stroke()
  for(let j=0;j<136;j++){
   let [x,y]=rock[Math.floor(R()*rock.length)]
   g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(x-.42,y+h*.07,x+R()*27-11,y+h*(R()*.686+.098))
   g.lineWidth=.28+R()*.71;g.globalAlpha=.094+R()*.277
   g.stroke()
  }
 }
 for(let i=0;i<4;i++){
  let x=R()*W,y=483+R()*147
  g.globalAlpha=.914
  g.beginPath();g.moveTo(x,y)
  g.bezierCurveTo(x+21,y-67,x-41,y-48,x-23,y-114);g.lineWidth=2.61;g.stroke()
  for(let j=0;j<268;j++){
   let t=R(),u=y-86-27*Math.sin(t*3.12)+13*R()
   g.fillStyle=which===2&&R()<.447?'#942719':'#222e2a'
   g.globalAlpha=.4+.563*R()
   g.fillRect(x+t*96-65,u,R()*12+.64,R()*4+.49)
  }
 }
 g.restore()
 g.fillStyle='#282a26';g.font='75px Brush,serif';g.textAlign='center';g.textBaseline='middle'
 for(let i=0;i<word.length;i++){
  g.save();g.translate(206+R()*5,94+74*i);g.rotate((R()-.53)*.14)
  g.fillText(word[i],0,0)
  g.restore()
 }
 stamp(g,165,232,37,'山')
 g.fillStyle='#2f2b24';g.fillRect(0,0,W,9);g.fillRect(0,H-9,W,9)
 for(let j=0;j<22381;j++){
  g.fillStyle=R()>.46?'#fff9da23':'#65422a24'
  g.fillRect(W*R(),H*R(),.88+R(),.543+1.812*R())
 }
 return texture(g.canvas)
}
function rolls(o){
 const {clock,pack,light}=o
 return ['云海','奇峰','秋声'].map((word,i)=>{
  let m=basic('#fff',{map:inkSketch(i,word),side:T.DoubleSide})
  m.onBeforeCompile=sh=>{
   sh.uniforms.scrollTime=clock
   sh.vertexShader='uniform float scrollTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float y=1.-uv.y,u=uv.x;
    float t=scrollTime*1.816+instanceMatrix[3].x*.441;
    transformed.z+=y*(.13*sin(t-y*2.11)+.067*sin(t*.711+u*2.126-y*4.676));
    transformed.x+=.041*sin(t-.146*y+u*.621)*y;
   `)
  }
  m.customProgramCacheKey=()=>'paper-scroll'
  let e=pack.asset(new T.PlaneGeometry(2.469,5.49,7,16),light.receive(m))
  e.reach=166
  if(__DEV__)e.tag='mountainStudy'+i
  return e
 })
}
export function inkStudios(o){
 const {t,at,terrain,lights,ridge}=o
 const paintings=rolls(o)
 // 走出第二折，长直道左岸才展开画坊。逐间按真实长度排开。
 const last=t.hairpins.find(a=>a.key==='song1')
 for(let [j,s0] of [207,258,314].entries()){
  let n=j===1?5:4
  for(let i=0;i<n;i++){
   let s=last.after(s0+i*8.981)
   let q=t.sample(s,-t.sample(s).left-4.973)
   q.y=t.sample(s).y+.143
   let turn=-q.heading
   const pose=(x,h,z)=>local(q,x,h,z)
   at('inkTerrace',q,turn)
   let p=pose(-3.517,-2.464,0)
   let base=terrain.at(p.x,p.z)-11.21
   at('huangshiCliff2',{...p,y:base},turn,7.192,p.y-base,11.387)
   at('huangshi2',{...p,y:p.y-12.352},turn,5.6,13.151,7.61)
   at('crossBrace',pose(3.057,.01,0),turn)
   if(i===0||i===n-1)at(paintings[(j+(i===0?0:1))%3],pose(1.411,3.758,2.783),turn+.791)
   if(i>0&&i!==n-1){
    at('writersTable',pose(.313,.128,0),turn+PI*.5)
    at('resident'+((i+3*j)%5),pose(-.541,.117,0),turn+PI*.5,1.045)
    if(i===2)at('resident3',pose(.547,.158,-2.219),turn+.67,1.021)
   }
   for(let z of j%2?[-3.724,3.724]:[3.724])lights.push(pose(3.38,5.933,z))
  }
 }
 for(let [s,x,w,h,type] of [[3609,32,15,7,2],[3679,42,19,12,0],[3692,-38,18,18,2],
 [3753,-36,16,29,1],[3802,-33,16,24,0],[3845,-46,23,43,1],[3886,-32,14,21,3],
 [3927,-47,21,26,0],[3937,37,17,23,1],[4025,34,16,6,2],[4074,-37,16,14,1],[4132,-42,16,24,2]]){
  let p=t.sample(s,x),top=ridge.stone(p,w,p.y+h,type,-p.heading+.047,.976)
  if(!top||type===1||top.y<p.y-6)continue
  at('tree_venerable'+(type===2?1:0),{...top,y:top.y-1.342},-p.heading-.427,-Math.sign(x)*1.362,1.273,1.522)
 }
}
