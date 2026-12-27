import {workshop,chisels,tooth,plank} from './stonecut.js'
import {PI,TAU,texture} from '../util.js'

const black='#172c2d',deep='#203435',sea='#415853',jade='#496b64',day='#bfcec1',smoke='#dbe0c8',warm='#cdab6b',rice='#eed7a7'
function vein(z,width,height){
 const {g,r}=z
 const u=width*r(),v=height*r(),theta=PI*(r()-.5)+.51
 g.save();g.translate(u,v);g.rotate(theta)
 const l=17+r()*74
 let dx=0,dy=0
 for(let i=0;i<l;i+=5){
  let tip=i+2+r()*6,end=dy+1.83-3.8*r()
  z.line(dx,dy,tip,end,deep+'63',.7+r()*1.15)
  z.line(dx,dy+.96,tip,end+.96,smoke+'32',.56+r()*1.16)
  if(r()<.17)z.line(dx,dy,tip+6,end+5,black+'4e',.86)
  dx=tip;dy=end
 }
 g.restore()
}
function slab(z,x,y,w,h,base){
 const {g,r,line,dot,strip,rect}=z
 g.save();g.translate(x,y)
 const pad=.73+r()*.94
 let a=pad,b=w-pad,d=h-pad
 rect(a,a,w-2*a,h-2*a,base)
 g.beginPath()
 g.rect(a,a,w-2*a,h-2*a);g.clip()
 let side=r()>.5
 g.globalAlpha=r()*.132
 rect(0,0,w,h,side?day:sea)
 g.globalAlpha=1
 let v=.64+r()*1.197
 strip(0,0,w,h,[[0,smoke+'aa'],[.027,smoke+'37'],[.095,smoke+'06'],[.76,deep+'0d'],[.959,deep+'24'],[1,black+'c1']])
 strip(0,0,w,h,[[0,day+'bb'],[.017,day+'2f'],[.126,smoke+'14'],[.869,deep+'08'],[.978,sea+'2d'],[1,black+'af']],true)
 for(let j=0;j<96;j++){
  let m=r()*w,n=r()*h,t=r()<.5?'#a7b1a1':'#1d3b3c'
  let a=(r()-.5)*.83+.21
  dot(m,n,r()**2*24+3,r()*3+.51,t+'14',a)
  if(j%3===0)dot(m,n,r()*28+4,r()*.68+.48,t+'21',a)
 }
 // Nested, slightly staggered chisel cuts. Keep the rough arris of
 // each stone exposed either side of the smoother band in the centre.
 let dir=r()<.28?-1:1
 for(let j=0;j<4+r()*7;j++){
  let x=r()*w,y=r()*h
  for(let i=0;i<13;i++){
   let a=x+r()*3+i*2.91,b=y+r()*7+i*dir
   let n=r()*21+3
   line(a,b,a+v*n,b+n*.79*dir,deep+'27',.7)
   line(a,b+1,a+v*n,b+n*.79*dir+1,smoke+'25',.94)
  }
 }
 g.globalAlpha=.686
 chisels(z,0,0,w,h,black,day)
 if(r()>.65)vein(z,w,h)
 g.globalAlpha=1
 line(a,a,a,d,day+'67',1.276)
 line(a,a,b,a,smoke+'81',1.51)
 line(a,d,b,d,black+'81',2.31)
 for(let j=0;j<17;j++){
  let m=w*r(),l=(r()-.5)*21
  line(m,a,m+l,a+r()*2.77,sea+'86',r()*2.71)
  line(m,d,m+l,d-r()*4.25,black+'61',r()*2.33)
 }
 g.restore()
}
function lotus(z,y,scale,wood){
 const {g,dot,path}=z
 g.save();g.translate(79,y);g.scale(scale,scale)
 // Each drainage rosette has seven scalloped half petals. The opening
 // is deepest under the leaf and fades toward the tip of the petal.
 for(let i=0;i<7;i++){
  g.save();g.rotate(TAU*i/7)
  for(let c of [black+'a7',wood?warm+'bf':day+'af']){
   path('M0 -15 C-6 -18 -18 -26 -17 -37 Q-14 -48 0 -57 Q12 -48 16 -37 C18 -26 8 -20 0 -15Z',c,3.6)
   path('M-1 -51 Q-2 -29 -1 -22 C-12 -32 -12 -43 -1 -51Z',c)
   g.translate(1.28,-1.553)
  }
  g.restore()
 }
 dot(0,0,13,13,deep)
 dot(0,0,10.3,10.3,warm+'bf')
 dot(0,0,6.8,6.8,black+'cb')
 g.restore()
}
function trough(z,wood){
 const {w,h,g,r,line,rect,dot,sides,path,strip}=z
 sides(k=>{
  const chalk=wood?rice:day
  strip(0,0,421,h,[[0,black+'7b'],[.527,black+'32'],[1,deep+'00']],true)
  strip(0,0,148,h,[[0,black+'dd'],[.139,sea+'b2'],[.477,jade+'bf'],[.892,deep+'ae'],[1,black+'fa']],true)
  for(let x of [14,23,134,146,153,175]){
   rect(x,0,4,h,black+'d9')
   rect(x+3,0,x===153?6:2,h,(x<140?chalk:warm)+'c7')
  }
  for(let u=0;u<h;u+=h/8){
   g.save();g.translate(0,u)
   rect(0,0,155,4,black+'c9')
   rect(0,3,152,2,day+'8a')
   lotus(z,66,.847,wood)
   g.translate(0,126);g.scale(1,(h/8-137)/229)
   for(let i=0;i<12;i++){
    let v=18.8*i+3
    for(let c of [chalk+'b2',black+'f8']){
     path('M36 '+v+' Q59 '+(v+16)+' 79 '+v+' Q98 '+(v-15)+' 122 '+v,c,8.04)
     v-=2.6
    }
   }
   g.restore()
  }
  for(let i=0;i<718;i++){
   dot(184*r(),h*r(),19*r(),2+r()*3.6,r()<.51?deep+'72':smoke+'2e',PI*(.59+.129*r()))
  }
  for(let i=0;i<20;i++){
   let x=190+179*r()**2,y=h*r()
   for(let j=0;j<36;j++){
    dot(x+63*(r()-.5),y+63*(r()-.5),2+r()*8,1+r()*3,r()>.431?black+'41':'#bcc7885a',2.31*r())
   }
  }
 })
}
export function fuyangSlate(){
 const z=workshop(434,2048,3328)
 const {w,h,rect,dot,r,strip,line,sides}=z
 rect(0,0,w,h,'#2e4342')
 // Side stones run the length of the street. A narrow inlaid band of
 // paired reeds separates them from the transverse wheel course.
 const base=['#758785','#718283','#768984','#687d7e','#708184','#667878','#768580']
 const ink=()=>base[Math.floor(r()*base.length)]
 for(let j=0;j<24;j++){
  const y=j*h/24,dy=h/24
  let x=372
  let m=104+r()*163
  while(x<w-372){
   let l=Math.min(w-372-x,x===372?m:226+r()*166)
   if(x+l>w-513)l=w-372-x
   if(x===372&&j%4===0&&l>=168){
    slab(z,x,y,l,dy*.52,ink());slab(z,x,y+dy*.52,l,dy*.48,ink())
   }else slab(z,x,y,l,dy,ink())
   x+=l
  }
 }
 sides(()=>{
  for(let j=0;j<12;j++){
   let y=j*h/12
   slab(z,0,y,184,h/12,ink())
   slab(z,184,y,91,h/12,ink())
   slab(z,275,y,97,h/12,ink())
   if(j%3===0){
    for(let i=0;i<16;i++){
     let k=i*14.7
     line(213,y+30+k,246,y+25+k,'#36484789',4)
     line(213,y+27+k,246,y+22+k,'#ddd9ba73',1.6)
    }
   }
  }
  strip(271,0,21,h,[[0,smoke+'44'],[.21,black+'82'],[.87,sea+'42'],[1,day+'5f']],true)
  rect(282,0,3.7,h,warm+'74')
  strip(432,0,297,h,[[0,black+'00'],[.391,black+'1a'],[.59,deep+'16'],[1,deep+'00']],true)
 })
 trough(z,false)
 tooth(z,14.26)
 return texture(z.g.canvas,true,8)
}
export function rainPlanks(){
 const z=workshop(1044,1664,2048)
 const {w,h,g,r,dot,line,rect,strip,sides}=z
 const bed=['#89664d','#2c221c','#e5bb85','#594339','#c19b66','#305955']
 rect(0,0,w,h,'#2d2b26')
 for(let j=0;j<42;j++){
  let y=j*h/42,dy=h/42,x=-211*r()
  while(x<w){
   const l=371+178*r()
   plank(z,x,y,l,dy,bed)
   x+=l
  }
 }
 sides(()=>{
  rect(174,0,63,h,'#373431')
  for(let j=0;j<5;j++){
   let y=h/5*j
   g.save();g.translate(234,y);g.rotate(PI*.5)
   plank(z,0,0,h/5,55,['#674634','#271a14','#ddb27a','#845435',warm,jade])
   g.restore()
   for(let i=0;i<4;i++){
    let m=85+94*i
    g.save();g.translate(204,y+m)
    g.rotate(.77)
    rect(-10,-10,20,20,black+'a7')
    rect(-9,-11,18,18,warm+'d7')
    rect(-5,-8,10,10,deep+'dd')
    g.restore()
   }
  }
  strip(241,0,286,h,[[0,black+'3f'],[.23,deep+'12'],[1,deep+'00']],true)
 })
 trough(z,true)
 tooth(z,11.1)
 return texture(g.canvas,true,8)
}
