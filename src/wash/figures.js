import {pen,plate,put,spot,rice,sun} from './nib.js'
import {rng} from '../data.js'
const shapes=[
 [[24,5,.9,14,7,5,7,18,10,5,36,11,9,49,8,18,55,6,28,52,6,34,40,10,35,23,12,31,10,10,25,5,8,17,4,3,12,7,.4]],
 [[3,16,1,10,14,5,19,7,8,23,4,6.1,23,17,10,20,42,11,20,53,9,22,56,.6],[6,58,.7,14,55,3.8,29,53,6.6,36,54,.4]],
 [[3,22,.3,7,12,9,18,6,8,29,7,9,34,15,11,29,27,10,15,40,7,5,52,6,6,55,8,16,53,9,28,52,10,36,54,6,39,57,.3]],
 [[0,16,.2,8,10,6,22,6,10,33,8,8,32,15,9,22,24,7,13,28,5,22,26,5.6,32,31,9,34,41,11,27,51,10,14,55,6.2,4,51,6,2,46,.2]],
 [[23,2,1,21,6,9,10,21,8,2,35,6,4,38,6.3,16,36,7,31,33,6,40,35,.8],[29,12,1.1,28,18,9,26,36,9.5,26,52,10,23,61,.3]],
 [[13,8,.7,10,12,7,6,28,8,9,30,8,19,25,5.7,30,28,9,34,39,11.5,27,51,9,16,55,7,6,53,6,2,48,.2],[5,3,.2,10,7,6,22,6,8,32,4,9,39,5,.3]],
 [[34,7,.3,28,4,5,17,10,8,8,23,11,5,40,11,12,52,10,23,55,6,32,49,7,35,37,10,31,27,9,21,25,6,10,32,4,12,41,.4]],
 [[0,4,.6,6,9,6,21,7,9,33,5,9,36,9,8,28,19,7,20,34,10,15,49,12,13,59,4,11,60,.3]],
 [[24,5,.3,13,6,6,7,14,10,10,22,9,24,30,8,33,38,10,32,49,9,21,55,6,9,53,7,5,43,10,12,33,7,24,26,6,32,18,7,30,9,9,22,5,5,17,5,.4]],
 [[31,11,.3,26,6,7,16,6,8,6,16,11,6,28,11,12,34,8,22,32,6,32,23,5,34,14,8,32,30,11,25,45,10,15,54,7,4,56,2,.5,54,.3]],
 [[4,33,.8,16,30,7,26,29,7,34,30,.3]]
]
function numberTile(){
 return plate('speed-numbers',54*11,81,g=>{
  g.translate(-54*5-19,-30)
  for(const [i,paths] of shapes.entries()){
   let rand=rng(1145+i*3971)
   for(const path of paths){
    let h=[]
    for(let j=0;j<path.length;j+=3)h.push(path.slice(j,j+3))
    pen(g,h,'#fff6dc',113+i,24,.976,1.24)
    g.save()
    g.globalCompositeOperation='destination-out'
    for(let j=0;j<124;j++){
     g.globalAlpha=.116+.439*rand()
     spot(g,rand()*42,rand()*60,.17+.691*rand(),rice,-.83,.313)
    }
    for(let j=0;j<8;j++){
     const k=Math.floor(rand()*(h.length-2))
     const a=h[k],b=h[k+1]
     g.strokeStyle=rice;g.lineWidth=.239+.43*rand()
     g.beginPath();g.moveTo(a[0]+rand()*4-2,a[1]);g.lineTo(b[0]+rand()*4-2,b[1]);g.stroke()
    }
    g.restore()
   }
   g.translate(54,0)
  }
 },2)
}
function tinted(color){
 const img=numberTile()
 if(color===rice)return img
 return plate('figures'+color,594,81,g=>{
  put(g,img)
  g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(-298,-41,596,82)
 })
}
// Tabular advances keep a 209 -> 210 change still. There are no layout
// measurements on live frames and the digits also work on a 3D material.
export function figures(g,value,x,y,h,color=rice,limit=Infinity,shadow=true){
 let word=String(value),k=h/60,b=Math.min(k,limit/(word.length*42))
 const img=tinted(color)
 g.save()
 g.translate(x,y);g.transform(b,0,-.107*k,k,0,0)
 if(shadow){g.shadowColor='#091315c8';g.shadowBlur=3;g.shadowOffsetY=1.34}
 for(let i=0;i<word.length;i++){
  let n=word[i]==='-'?10:Number(word[i])
  g.drawImage(img,n*108,0,108,162,42*(i-.5*(word.length-1))-27,-40.5,54,81)
 }
 g.restore()
}
