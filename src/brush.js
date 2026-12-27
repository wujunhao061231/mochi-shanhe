import {canvas,PI,TAU} from './util.js'
import {rng,clamp,smooth,mix} from './data.js'
import {paintMark} from './marks.js'
import {stamp} from './inscriptions.js'
import {lettering} from './lettering.js'

// Pen centre and pressure on a 100-unit square. A stroke may join several
// radicals with a hairline. Coordinates are authored separately from the font.
const script={...lettering,
 风:[
  [18,12,.5,26,16,9,27,25,11,26,44,9.5,21,65,7.2,11,84,4,1,93,.6],
  [24,21,2,41,19,4.8,61,14,6,69,11,9,76,16,10,73,33,6,72,56,9,76,74,11,85,85,13,92,86,10,94,77,3,96,59,.5],
  [51,27,1,58,31,8,56,40,9,42,60,6.3,23,76,.5],
  [30,36,.7,44,44,4,59,59,8,64,68,8.8,63,72,.4]],
 飞:[
  [9,19,.5,18,23,7,39,18,6,52,11,8,61,15,10,54,31,7,51,51,8,57,69,11,72,81,13,87,85,10,91,75,3,94,56,.6],
  [71,24,.7,79,27,8,76,32,8,63,41,4,43,51,.5],
  [26,39,.7,47,46,4,67,53,6,77,60,9,78,64,.6]],
 云:[
  [25,24,1,32,26,6,54,20,7,67,17,8,72,20,.4],
  [10,50,.7,19,53,8,42,46,5.5,68,41,7,81,39,10,89,42,.5],
  [48,46,1,50,51,8,43,60,9,29,74,6,25,81,9,32,81,8,51,77,5,74,71,2.3],
  [60,58,.5,73,66,5,82,76,9,84,85,8,80,87,.5]],
 行:[
  [31,9,.5,37,14,8,32,21,7.6,17,32,4,4,38,.5],
  [32,28,.4,36,34,7,32,40,10,17,54,6,0,65,.8],
  [24,50,3,27,56,8,24,82,10,22,91,6,21,83,.4],
  [54,20,.5,58,22,7,74,17,7,83,17,8,87,20,.5],
  [39,46,.8,44,49,6,69,42,5,88,39,9,96,41,.6],
  [69,44,2,73,50,8,72,68,9,68,85,11,62,91,7,53,84,3,45,77,.5]],
 山:[
  [43,9,.6,53,12,8,54,19,10,51,42,9,49,72,6,47,77,.5],
  [15,43,.7,20,50,8,18,70,8,19,81,9.4,28,79,6,51,75,4.1,77,74,6,81,76,1],
  [80,37,.6,88,44,10,86,56,12,83,72,9,80,85,7,77,87,.6]],
 千:[
  [57,7,.5,67,12,9,64,17,10,43,26,6,17,32,.4],
  [8,49,.6,16,53,9,42,46,5,71,41,7,85,39,10,94,42,.4],
  [43,25,1,52,29,9,52,46,11,50,71,9,48,89,6,46,97,.4]],
 一:[[6,51,.7,12,55,7,20,55,10,41,51,6,61,48,7,81,44,11,91,46,8,96,49,.4]],
 龙:[
  [11,39,.5,19,42,7.8,44,36,5,75,31,7.4,84,33,.6],
  [40,11,.5,48,16,9,45,33,9,37,55,9,25,74,6,4,91,.5],
  [52,39,.4,57,44,8,54,57,7,53,77,9,59,82,11,76,83,11,88,79,8,89,61,.5],
  [72,44,.6,76,48,8,70,54,9,57,64,5,27,79,.6],
  [61,8,.5,72,13,6,77,20,9,70,22,.7]],
 天:[
  [24,24,.7,32,26,7,58,20,6,70,18,9,77,20,.6],
  [13,46,.6,20,49,8,42,43,5,73,39,9,85,42,.6],
  [46,23,2,51,30,9,49,44,9.7,43,58,8,30,75,6,8,89,.6],
  [49,46,.7,59,58,5,72,72,10,83,79,14,97,84,.5]],
 日:[
  [23,15,.5,29,19,9,30,36,11,30,69,9,29,81,8,26,85,.6],
  [29,21,2,52,17,5.6,69,13,9,76,18,11,74,39,9,70,68,11,67,80,11,63,87,6,60,77,.6],
  [31,49,.5,42,47,6,52,44,7,57,46,.7],
  [31,77,2,50,73,6.5,67,73,7]],
}
script.梭=[
 [4,38,.7,10,40,5.2,19,38,6,32,33,7.1,38,34,1.2],
 [22,5,.7,28,10,8.1,28,22,6.6,24,58,6,21,83,8.9,18,92,4.7,14,81,.45],
 [25,36,3.4,20,49,6.83,11,62,5.2,1,71,.6],
 [24,47,.4,32,50,5.44,37,57,4,36,60,.68],
 [65,5,1.4,67,10,7.35,58,20,6.1,45,29,7,57,27,5.34,79,22,3.41],
 [71,15,.53,80,19,5.45,87,29,7.65,84,31,1.12],
 [54,32,1.7,55,36,6.17,47,45,4.77,37,50,.48],
 [68,31,.59,78,34,4.96,88,41,7,88,45,.83],
 [56,44,.72,58,47,6.13,49,58,6.71,38,66,2.43,34,66,.53],
 [53,55,1.28,63,54,5.4,73,50,6.61,79,51,7.48,72,62,5.51,59,75,7.12,43,85,5.23,27,90,.48],
 [47,60,.74,57,66,4.4,68,77,6.52,80,85,9.3,96,87,2.75,82,81,.42]
]
script.凤=[...script.风.slice(0,2),
 [31,38,1,38,39,6,54,34,7,58,38,6,50,53,7,37,69,5,22,77,.6],
 [34,44,.5,42,51,5,60,64,8,63,71,.5]]
const cache=new Map()
const forward=(a,b,c,d,x)=>b+x*.5*(c-a+x*(2*a-5*b+4*c-d+x*(3*(b-c)+d-a)))
function points(path){
 let dots=[],sum=0
 for(let arr of path){
  let prev=null
  for(let j=0;j<arr.length-3;j+=3){
   let n=Math.ceil(Math.hypot(arr[j+3]-arr[j],arr[j+4]-arr[j+1])*1.41)
   for(let i=0;i<n;i++){
    let [x,y,d]=[0,1,2].map(k=>forward(arr[Math.max(j-3,0)+k],arr[j+k],arr[j+3+k],arr[Math.min(j+6,arr.length-3)+k],i/n))
    let u=prev?x-prev.x:0,v=prev?y-prev.y:0
    let w=Math.max(.01,Math.hypot(u,v))
    sum+=prev?w:4
    dots.push(prev={x,y,d:Math.max(.26,d),dx:-v/w,dy:u/w,u:sum})
   }
  }
 }
 for(let d of dots)d.u/=sum
 return dots
}
function glyph(txt){
 if(!script[txt])return null
 if(!cache.has(txt))cache.set(txt,points(script[txt]))
 return cache.get(txt)
}
function press(g,path,p0,p1,R,tone){
 g.fillStyle=tone
 let last
 for(let p of path){
  if(p.u>p1)break
  if(p.u<=p0)continue
  last=p
  const w=p.d*(.935+R()*.107)
  g.globalAlpha=.978
  g.beginPath();g.ellipse(p.x,p.y,w*.591,w*.401,-.52,0,TAU);g.fill()
  for(let j=0;j<7;j++){
   let f=(R()-.5)*w*1.366
   g.globalAlpha=.115+R()*.661
   g.fillRect(p.x+p.dx*f+R()*.47,p.y+p.dy*f+R()*.52,.23+R()*.72,.19+R()*.71)
  }
 }
 g.globalAlpha=1
 return last
}
// A few broad hairs drag highlights and fibre gaps into the wet part.
function swash(g,r,color){
 g.save();g.translate(50,214);g.scale(1,-1)
 for(let k=0;k<436;k++){
  let t=r(),d=t-.5
  let sx=36+r()**2*79+Math.sin(t*31)*17+Math.sin(t*13)*23+41*d
  let ex=548+(r()-.51)*114-41*t-72*d*d+Math.cos(21*t)*24
  g.globalAlpha=.36+r()*.58
  g.lineWidth=.29+r()*(Math.abs(d)>.37?1.21:3.44)
  g.strokeStyle=color
  g.beginPath()
  g.moveTo(sx,19+51*d+22*Math.sin(t*1.23)+7*r())
  g.quadraticCurveTo(283,31+53*d,ex,24+21*d+33*t)
  g.stroke()
 }
 g.restore()
}
function makeBack(n,seed,caption){
 let g=canvas(720,344),R=rng(seed)
 let fill=g.createRadialGradient(332,167,18,334,166,335)
 fill.addColorStop(0,'#fff6dcc4');fill.addColorStop(.48,'#f9edd3a1');fill.addColorStop(1,'#ffefc600')
 g.save()
 g.translate(340,149);g.scale(1,.44);g.translate(-340,-149)
 g.fillStyle=fill;g.fillRect(-40,-200,775,725)
 g.restore()
 // Offset the brush trail so the silhouettes and caption remain separate.
 if(caption){g.save();g.translate(0,97);swash(g,R,'#102223');g.restore()}
 for(let j=0;j<83;j++){
  const k=j/83,side=R()>.5?1:-1
  let x=342+side*(145+160*R()),y=64+R()*176
  g.fillStyle=j%8?'#102423':'#ad2514'
  g.globalAlpha=.076+.79*R()**2
  g.beginPath();g.ellipse(x,y,R()**3*9+.62,.5+R()**2*3.7,-.642,0,TAU);g.fill()
 }
 g.globalAlpha=1
 return g.canvas
}
const motions=new Map()
function motionPaper(title,caption){
 const key=title+(!caption?0:1)
 let page=motions.get(key)
 if(!page){
  page=makeBack(title.length,title.charCodeAt(0)*3,caption)
  if(motions.size>=6)motions.delete(motions.keys().next().value)
  motions.set(key,page)
 }
 return page
}
export function brushLayer(){
 for(const c of '行云凌空飞天连笔')glyph(c)
 motionPaper('行云',true);motionPaper('凌空',false)
 let sheet=canvas(720,344),strokes=canvas(720,344)
 // Decode and composite the ink once below the loading painting. A
 // decoded image can still incur a late upload on the next canvas.
 stamp(sheet,72,68,91,'墨')
 strokes.drawImage(sheet.canvas,0,0)
 sheet.clearRect(0,0,720,344)
 strokes.clearRect(0,0,720,344)
 let active,base,prev=-1,R=rng(1414),waiting=null
 function show(title,caption,label='驰',power=1){
  if(active&&active.age<.694&&active.power>=power&&power<4)return false
  if(waiting&&waiting.power<=1&&power>=waiting.power)waiting=null
  if(active?.motion&&active.power>=3&&active.age<.586&&title!==active.title&&(!waiting||waiting.power<active.power)){
   waiting={...active,age:0,life:.977}
  }
  active={title,caption,label,age:0,power,life:title.length===1?1.38:1.69}
  base=motionPaper(title,caption)
  prev=-1
  strokes.clearRect(0,0,720,344)
  return true
 }
 // A momentary driving award may arrive during a seal or a skill stroke.
 // Wait for the current character to finish. Never back up a string of
 // captions after a busy corner or replay them after a restart.
 function award(title,caption,label,power){
  const plain=title==='凌空'
  const key=title==='行云'
  if(active?.title===title&&active.age<1.02&&!key)return true
  if(waiting&&waiting.power>power)return true
  if(active&&active.age<(plain?.723:key?.742:.707)){
   waiting={title,caption,label,power,age:0,life:plain?.717:.921}
   return true
  }
  const wrote=show(title,caption,label,power)
  if(wrote)active.motion=true
  return wrote
 }
 function clear(){active=null;waiting=null;prev=-1}
 function paint(g,w,h,dt,clearRight=false){
  if(waiting){
   waiting.age+=dt
   if(waiting.age>waiting.life)waiting=null
   else if(!active||active.age>=.761){
    let q=waiting;waiting=null
    show(q.title,q.caption,q.label,q.power)
    active.motion=true
   }
  }
  if(!active)return
  let a=active,t=(a.age+=dt)
  a.left??=clearRight
  if(t>=a.life){active=null;return}
  if(t!==prev&&prev<.869){
   let n=a.title.length
   sheet.clearRect(0,0,720,344)
   let front=clamp(t*4.9+.13)
   sheet.drawImage(base,0,0,720*front,344,0,0,720*front,344)
   let unit=n>=4?135:n===3?162:n===1?198:188
   let start=339-(n-.035)*unit*.5
   let duration=.477+Math.min(n,3)*.061
   let pen
   for(let i=0;i<n;i++){
    let local=u=>clamp((u/duration*(1+.75*(n-1))-i*.75))
    let p=local(t),old=prev<0?-1:local(prev)
    if(p<=old||p<=0)continue
    let word=a.title[i],path=glyph(word)
    let x=start+i*unit*.964,y=(188-unit)*.66+42-10*i
    strokes.save()
    strokes.translate(x+.148*unit,y+6)
    strokes.transform(1,-.097,-.159,1,0,0)
    strokes.scale(unit/100,unit/100)
    let ink=i&&n===2?'#102221':'#101e21'
    if(!path){
     strokes.save();strokes.beginPath()
     let edge=144*p-18
     strokes.moveTo(-17,-17);strokes.lineTo(117,-17)
     for(let k=0;k<=38;k++){
      let xx=118-3.6*k
      strokes.lineTo(xx,edge-(xx-50)*.185+R()*3.8+Math.cos(k*.55)*3)
     }
     strokes.closePath();strokes.clip()
     strokes.fillStyle=ink
     strokes.font='106px Brush,serif';strokes.textAlign='center';strokes.textBaseline='middle'
     strokes.fillText(word,50,48)
     strokes.restore()
     pen={x:x+unit*(.55+.316*Math.sin(TAU*p*2.4)),y:y+p*unit}
    }else{
     let v=press(strokes,path,old,p,R,ink)
     if(v)pen={x:x+unit*(.15+.01*v.x-.00159*v.y),y:y+unit*(.01*v.y-.00097*v.x)}
    }
    strokes.restore()
   }
   if(prev<duration&&t>=duration){
    // Dry-brush streaks follow the pen rather than a screen-space noise mask.
    strokes.save()
    strokes.globalCompositeOperation='destination-out'
    for(let j=0;j<n;j++){
     let q=glyph(a.title[j])
     if(!q)continue
     strokes.save();strokes.translate(start+j*unit*.964+.148*unit,(188-unit)*.66+48-10*j)
     strokes.transform(1,-.097,-.159,1,0,0)
     strokes.scale(unit/100,unit/100)
     for(let l=0;l<78;l++){
      let i=Math.floor(R()*q.length),p=q[i],b=R()-.5
      let d=Math.floor(5+R()**2*41)
      strokes.beginPath()
      strokes.strokeStyle='rgba(0,0,0,'+(.22+R()*.47)+')';strokes.lineWidth=.063+R()*.373
      for(let t=0;t<d&&i+t<q.length;t++){
       let z=q[i+t]
       if((z.dx===0&&z.dy===0)||p.d<3)break
       let x=z.x+z.dx*b*z.d,y=z.y+z.dy*b*z.d
       if(t)strokes.lineTo(x,y);else strokes.moveTo(x,y)
      }
      strokes.stroke()
     }
     strokes.restore()
    }
    strokes.restore()
   }
   sheet.save()
   sheet.shadowColor='#fff3d4';sheet.shadowBlur=6
   sheet.drawImage(strokes.canvas,0,0)
   sheet.restore()
   if(pen&&t<duration){
    sheet.fillStyle='#0c211e'
    for(let i=0;i<15;i++){
     let d=4+i*2.6,v=R()*TAU
     sheet.globalAlpha=R()**2
     sheet.beginPath();sheet.arc(pen.x+d*Math.cos(v),pen.y+d*Math.sin(v),1+R()*4,0,TAU);sheet.fill()
    }
    sheet.globalAlpha=1
   }
   let q=smooth(t,duration-.153,duration+.081)
   if(q>.01){
    sheet.save();sheet.globalAlpha=q
    if(typeof a.label==='number')paintMark(sheet,a.label,start+n*unit*.958+56,151+25*(1-q),91+45*(1-q),false)
    else stamp(sheet,start+n*unit*.958+56,164+14*(1-q),59+54*(1-q),a.label)
    sheet.restore()
   }
   sheet.save()
   sheet.translate(362,273);sheet.rotate(-.045)
   sheet.globalAlpha=clamp(9*t)
   sheet.textAlign='center';sheet.textBaseline='middle';sheet.font='38px Song,serif';sheet.fillStyle='#ffe6aa'
   sheet.fillText(a.caption,0,0,435)
   sheet.restore()
   prev=t
  }
  let out=smooth(t,a.life-.42,a.life)
  let factor=(1+.039*Math.exp(-6*t)-.033*out)
  let feat=['凌空','飞天','行云','连笔'].includes(a.title)
  let width=(a.caption?302:feat?285:245)*factor
  g.save()
  g.globalAlpha=clamp(t*14)*(1-out)
  if(a.left)g.translate(w*.163-out*37,h*.296-out*31)
  else g.translate(w*.815+out*47,h*.439-out*45)
  g.rotate(-.061+.039*Math.exp(-6*t));g.drawImage(sheet.canvas,-width/2,-width*.239,width,width*.478)
  g.restore()
 }
 return {paint,show,award,clear,get state(){return active}}
}
