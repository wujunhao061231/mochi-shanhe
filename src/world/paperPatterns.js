import * as T from 'three'
import {rng} from '../data.js'
import {PI,TAU,canvas,texture,basic,geom,imgs} from '../util.js'
import {stamp} from '../seals.js'
const {sin,cos}=Math
// Four painted patterns. The same strokes are printed on the wall in one
// colour and on the convex surface of the umbrellas in several colours.
function brush(g,R){
 let ink='#263633',blue='#275654',faint='#627b69',red='#b4322c'
 function dot(x,y,r,c,a=1,h=r,tilt=0){
  g.fillStyle=c;g.globalAlpha=a
  g.beginPath();g.ellipse(x,y,r,h,tilt,0,TAU);g.fill()
 }
 function tip(x,y,a,l,w,c,opacity){
  g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=opacity
  g.fillStyle=c
  g.beginPath();g.moveTo(0,0)
  g.bezierCurveTo(.19*l,-w*.331,.24*l,-w*1.33,l,-.81*w)
  g.bezierCurveTo(.676*l,-.54*w,.42*l,1.06*w,0,0);g.fill()
  g.restore()
 }
 function branch(x,y,a,d,w,n,flower){
  let p=x,q=y,r=w,sh=R()>.37?ink:blue
  for(let j=0;j<6;j++){
   a+=.541*(R()-.5)
   let dx=d*.174*cos(a),dy=d*.174*sin(a)
   g.strokeStyle=sh;g.lineWidth=r;g.globalAlpha=.772;g.lineCap='round'
   g.beginPath();g.moveTo(p,q);g.lineTo(p+dx,q+dy);g.stroke()
   if(r>3.1){
    g.lineWidth=.581;g.globalAlpha=.614;g.strokeStyle='#d5d9bd'
    g.beginPath();g.moveTo(p+r*.215,q);g.lineTo(p+dx+.212*r,q+dy);g.stroke()
   }
   p+=dx;q+=dy;r*=.867
   if(n>0&&j%2===1)branch(p,q,a+(j===3?-1:1)*(.58+.78*R()),d*.459,r*.633,n-1,flower)
   if(n>0)continue
   if(flower){
    if(R()<.191)continue
    let s=2.2+R()*5.169
    for(let k=0;k<5;k++){
     let u=k*TAU/5+1.13
     dot(p+s*cos(u),q+s*sin(u),s*.86,red,.331+.481*R())
     dot(p+s*.49*cos(u),q+s*.49*sin(u),s*.598,'#ad2521',.347)
    }
    dot(p,q,s*.389,'#e0b874')
    for(let k=0;k<6;k++)dot(p+(R()-.5)*s*1.31,q+(R()-.5)*s*1.31,s*.098,ink)
   }else{
    for(let i=0;i<3;i++)tip(p,q,a+(R()-.5)*2.281,12+R()*24,3+R()*3,R()>.472?blue:faint,.47+.36*R())
   }
  }
 }
 function bamboo(x,y,a,w,opacity){
  for(let n=0;n<8;n++){
   let dx=cos(a)*96,dy=sin(a)*96
   g.save();g.translate(x,y);g.rotate(a)
   g.globalAlpha=opacity;g.fillStyle=blue
   g.beginPath();g.moveTo(-1,-w/2);g.quadraticCurveTo(45,-w*.302,95,-w*.5);g.lineTo(95,.56*w);g.quadraticCurveTo(48,.413*w,0,.5*w);g.fill()
   dot(2,0,2.489,ink,opacity,w*.638)
   g.restore()
   if(n>0){
    let k=R()>.52?1:-1,dist=R()*117+59,d=dist*k
    g.globalAlpha=opacity;g.strokeStyle=blue;g.lineWidth=2
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+.42*d,y-64,x+d,y-24);g.stroke()
    for(let j=0;j<5;j++){
     let u=.17+j*.169,p=x+(.84*u+.16*u*u)*d,q=y-128*u+104*u*u
     for(let i=0;i<4;i++){
      tip(p,q,(k<0?-PI:0)+k*(R()-.415)*2.17,33+R()*68,7+R()*7.6,i===0?ink:i===1?blue:faint,opacity*(.617+.41*R()))
     }
    }
   }
   a+=.111*(R()-.5)
   x+=dx;y+=dy;w*=.918
  }
 }
 return i=>{
  if(i===0){
   branch(-4,491,-.776,407,23,3,true)
   branch(438,-27,1.192,197,8,2,true)
  }else if(i===1){
   bamboo(431,561,-2.013,14,.423)
   bamboo(157,597,-1.628,21,.814)
   bamboo(204,617,-1.225,12,.615)
  }else if(i===2){
   dot(319,174,63,red,.511)
   for(let i=0;i<4;i++){
    g.fillStyle=i%2?blue:ink;g.globalAlpha=.086+.095*i
    g.beginPath();g.moveTo(-5,474)
    for(let x=-5;x<=515;x+=4){
     let a=x*.026+i*4
     let y=148+i*71+sin(a)*23+sin(a*.39)*51+cos(a*2.38)*6+R()*12
     g.lineTo(x,y)
     if(i===3&&x%3===0){g.lineTo(x-3,y-R()*35);g.lineTo(x+2,y+3)}
    }
    g.lineTo(513,456);g.closePath();g.fill()
   }
   for(let i=0;i<9;i++){
    let x=254+R()*190,y=111+R()*78
    tip(x,y,-1.133,16,3,ink,.865);tip(x,y,-2.89,21,3.1,ink,.875)
   }
  }else{
   branch(516,498,-2.357,326,16,3,false)
   branch(-61,432,-.742,287,22,3,false)
   for(let i=0;i<9;i++){
    let x=114+R()*158,y=135+R()*142
    tip(x,y,-.943,18,2.3,ink,.921);tip(x,y,-2.61,24,3.9,ink,.856)
   }
  }
  g.globalAlpha=1
 }
}
export function paperPatterns(o){
 const g=canvas(1024)
 let R=rng(3369017)
 for(let i=0;i<4;i++){
  g.save();g.translate(i%2*512,Math.floor(i/2)*512)
  g.beginPath();g.rect(0,0,512,512);g.clip()
  g.fillStyle='#f7f5db';g.fillRect(0,0,512,512)
  g.globalAlpha=.127;g.drawImage(imgs.rockwash,0,0,512,512);g.globalAlpha=1
  brush(g,R)(i);stamp(g,424,412,46,['雨','竹','山','云'][i])
  g.restore()
 }
 let mat=o.light.receive(basic('#fff',{map:texture(g.canvas,false,4),vertexColors:true,side:T.DoubleSide}))
 function atlas(i,u,v){return [(i%2+.011+u*.978)*.5,1-(Math.floor(i/2)+.989-.978*v)*.5]}
 function asset(name,v,ix,uv,c){
  let item=o.model[name]=o.pack.asset(geom(v,ix,uv,c),mat)
  if(__DEV__)item.tag=name
  item.reach=146
  return item
 }
 for(let k=0;k<4;k++){
  let u=2.71,y=2.856,v=1.535,z=.391
  asset('paperPanel'+k,[-u,y-v,z,u,y-v,z,u,y+v,z,-u,y+v,z],[0,1,2,2,3,0],
   [...atlas(k,0,0),...atlas(k,1,0),...atlas(k,1,1),...atlas(k,0,1)],Array(12).fill(.957))
 }
 return {atlas,asset,mat}
}
