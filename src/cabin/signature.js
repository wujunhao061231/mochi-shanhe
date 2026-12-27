import {paintMark} from '../marks.js'
import {CARS,rng} from '../data.js'
import {canvas,texture,TAU} from '../util.js'
import {tones} from './studio.js'

// Gold-blocked or underglaze lettering is baked once, at the size of
// individual inlays. The dash and the steering cap share one tiny atlas.
export function signature(id){
 const b=tones(id),g=canvas(1024,512),car=CARS[id]
 let cocoa=[0,4,6,10,14,20,22,23].includes(id)
 let warm=cocoa?b.deep:b.gold
 // The steering cap repeats the active vehicle's brushwork in bone and ink.
 g.save();g.translate(128,384)
 g.fillStyle='#eadaba';g.beginPath();g.ellipse(0,0,121,119,-.116,0,TAU);g.fill()
 paintMark(g,id,0,0,218,false);g.restore()
 g.save();g.translate(643,377);g.rotate(-.027)
 g.textAlign='center';g.textBaseline='middle';g.font='157px Brush,serif'
 g.fillStyle=warm;g.fillText(car.name,0,0,719);g.restore()
 g.save();g.translate(8,4);g.scale(.985,.954)
 g.lineCap='round';g.lineJoin='round'
 const paint=d=>{g.fill(new Path2D(d))}
 const pen=(d,w=3)=>{g.lineWidth=w;g.stroke(new Path2D(d))}
 g.fillStyle=g.strokeStyle=warm
 if(id===51){
  g.fillStyle=b.light
  g.font='209px Brush,serif';g.textAlign='center';g.textBaseline='middle'
  Array.from('长风万里').forEach((c,j)=>g.fillText(c,128+256*j,126,218))
 }else if(id===23){
  g.textAlign='center';g.textBaseline='middle';g.font='107px Brush,serif'
  g.fillStyle='#352627'
  Array.from('长风破浪会有时直挂云帆济沧海').forEach((v,i)=>g.fillText(v,(i%7+.5)*1024/7,i<7?64:196))
 }else if(id===0||id===9||id===17){
  for(let j=0;j<4;j++){
   let shift=144*(j%2)
   for(let i=-1;i<4;i++){
    let x=i*288+shift,y=237-j*51
    g.save();g.translate(x,y)
    for(let k=0;k<5;k++){
     g.globalAlpha=.54+.09*k
     g.beginPath();g.arc(0,0,142-15*k,3.39,6.038);g.lineWidth=k===4?12:5;g.stroke()
    }
    g.restore()
   }
  }
 }else if([1,3,5,11,18,21].includes(id)){
  for(let j=0;j<4;j++){
   g.save();g.translate(256*j-19,25+11*(j%2));g.rotate(-.072)
   paint('M0 171 Q42 65 114 79 C152 89 159 137 126 149 C87 165 75 118 105 111 C86 129 121 147 126 123 C125 75 54 110 42 130Z')
   pen('M59 133 C91 61 157 26 228 47 C275 64 282 113 237 125 C213 135 180 126 181 99 C187 63 238 70 223 97',10)
   pen('M93 170 Q164 176 254 124 Q210 184 55 198',5)
   g.restore()
  }
 }else if([2,7,13,16,19,23].includes(id)){
  for(let j=0;j<6;j++){
   g.save();g.translate(170*j+5,32)
   pen('M0 144 V15 H146 V107 H43 V47 H112 V77 H81 M35 144 H147',12)
   pen('M20 144 V31 H128 V93 H61 V65 H99 M175 166 H0',4)
   g.restore()
  }
 }else{
  const r=rng(4837+id)
  for(let k=0;k<10;k++){
   g.save();g.translate(k*107,134+r()*74);g.rotate(-.39+r()*.76)
   for(let j=0;j<5;j++){
    g.rotate(TAU/5);g.globalAlpha=.48+.52*r()
    paint('M0 0 Q-27 -20 -13 -59 Q0 -80 11 -62 Q25 -29 0 0')
   }
   g.fillStyle=b.edge;g.beginPath();g.arc(0,0,12,0,TAU);g.fill();g.restore()
  }
 }
 g.restore()
 return texture(g.canvas)
}
