// A different pierced motif between the two leading feathers of each
// jumping board. Silhouettes are wide enough to read at a low angle.
import {coloursOf} from './journeys/atlas.js'
const palette=[
 ['#643f29','#d49b51','#28605c'],['#862f22','#f1bc65','#713224'],
 ['#89442b','#e5b76f','#195363'],['#6a3322','#ffc571','#38465a'],
 ['#714526','#e7b371','#2c5858'],['#7c2b1c','#f0ad4f','#733518'],
 ['#793523','#e8a957','#314c42'],['#7c382b','#ffca70','#4c455d'],
 ['#89331d','#ecb46b','#254e57'],['#793c22','#e7b051','#63602c'],...coloursOf('mark')
]
export function inlayColours(id,pad){
 let [main,trim,edge]=palette[id]
 return pad?['#16534f','#76d8c3',edge]:[main,trim,edge]
}
export function cutMark(g,id,pad,main,trim,edge){
 const ink='#251e1d',leaf='#ffeda4',pearl=pad?'#edffef':leaf
 const raw=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))}
 const pen=(d,c,w=3)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))}
 const disk=(x,y,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 const mirror=f=>{
  for(let k of [-1,1]){g.save();g.scale(k,1);f(k);g.restore()}
 }
 g.save()
 g.translate(256,pad?736:847)
 g.scale(.91,pad?.96:1.278)
 g.lineCap='round';g.lineJoin='round'
 const panel='M-122 0L-75 -17Q-47 -45 -40 -56L0 -94L40 -56Q47 -45 75 -17L122 0L75 19Q39 49 33 59L0 87L-33 59Q-39 49 -75 19Z'
 pen(panel,ink,15);pen(panel,trim,9);raw(panel,edge)
 const tone=g.createLinearGradient(0,-72,0,79)
 tone.addColorStop(0,ink+'21');tone.addColorStop(.473,ink+'36');tone.addColorStop(1,ink+'ac')
 raw(panel,tone)
 mirror(()=>{
  raw('M0 -78 Q16 -52 37 -48 Q20 -48 0 -63Z',pearl)
  raw('M125 0 Q167 -38 192 -40 Q180 -24 143 -11 L174 -19 Q164 -6 137 .4 Q167 21 196 18 Q171 37 125 0Z',trim)
  pen('M1 75Q35 46 40 33Q20 57 0 56',trim,2.47)
 })
 switch(id){
  case 0: // overlapping blue-green peaks
   raw('M-78 6L-50 -2L-39 -19L-31 -16L-12 -38L-3 -17L5 -9L24 -39L38 -14L44 -18L54 -2L76 4L21 3L-9 8L-39 4Z',trim)
   raw('M-51 2L-36 -16L-31 -14L-13 -32L-18 -12L-33 -1ZM-3 2L24 -35L16 -17L21 -16L9 1Z',pearl)
   pen('M-54 10Q-24 16 19 11Q33 8 44 12M-25 19Q10 16 25 20M-16 26H8',pearl,3)
   disk(4,-36,'#fd8855',7)
   break
  case 1: // lantern
   raw('M-21 -28Q-41 -22 -41 -3Q-41 15 -21 21H21Q41 15 41 -3Q41 -22 21 -28Z',pearl)
   pen('M-21 -33H21M-18 26H18M0 32V44',trim,6)
   for(let j of [-1,1])pen('M'+j*14+' -32 Q'+j*35+' -6 '+j*14+' 24',edge,4)
   pen('M0 -29V21',main)
   break
  case 2: // rosette on the painted ceiling
   for(let i=0;i<8;i++){
    g.rotate(Math.PI*.25);raw('M0 -43Q17 -26 0 -11Q-16 -24 0 -43',i%2?trim:pearl)
    raw('M0 -34Q5 -22 0 -16Q-6 -21 0 -34',edge)
   }
   disk(0,0,pearl,9)
   break
  case 3: // towers in the snow
   raw('M-56 -6H-18V-27H-23V-40H-14V-33H-6V-40H6V-33H14V-40H23V-27H18V-6H56V12H18V27H-18V12H-56Z',trim)
   raw('M-9 29V11Q0 -6 9 11V29Z',edge)
   for(let k=-3;k<=3;k++)g.fillRect(k*14-3,-5,6,6)
   pen('M-50 8H-21M21 8H49M-24 -26H24',pearl,4)
   break
  case 4: // ribbed paper parasol
   raw('M-67 3Q-47 -20 -12 -27L0 -36L12 -27Q50 -17 67 3Q52 -3 39 5Q28 0 15 5Q0 0 -15 5Q-28 0 -39 5Q-51 -3 -67 3Z',pearl)
   mirror(()=>pen('M0 -29Q34 -11 39 5M0 -29L15 6',edge,3))
   pen('M0 -37V25Q-13 37 -16 24',trim,4)
   break
  case 5: // red autumn leaf
   raw('M0 -54Q-9 -35 -11 -14L-40 -32L-30 -8L-66 -16L-47 5L-56 10L-11 17L-25 31L0 19L25 31L11 17L56 10L47 5L66 -16L30 -8L40 -32L11 -14Q9 -35 0 -54Z',trim)
   pen('M0 -35V13L-41 -3M0 13L41 -3',edge,3)
   pen('M0 -31L0 14Q-2 40 -11 46',pearl,3)
   break
  case 6: // upright sword
   raw('M0 -57L-13 -27L-9 11H9L13 -27Z',pearl)
   raw('M0 -52L0 11H9L12 -27Z',trim)
   mirror(()=>raw('M0 10Q22 12 38 -1L55 -3L34 17L9 20L4 38L0 42Z',pearl))
   disk(0,14,edge,6);disk(0,14,trim,3);break
  case 7: // the pierced arch
   raw('M-57 11L-39 -19L-32 -15L-12 -41L-7 -37L2 -46L28 -29L34 -15L46 -8L54 11H18L13 -16L-2 -24L-14 -17L-20 11Z',pearl)
   pen('M-58 19Q-28 8 -17 16Q0 25 16 17Q29 12 40 18M-19 28Q-8 21 8 27',trim,3)
   break
  case 8: // two sails
   raw('M-58 8Q15 12 57 5L41 23H-42ZM-40 1Q-2 -11 -8 -41L-4 1ZM0 1V-33Q28 -25 40 1Z',pearl)
   pen('M-1 -43V10M-18 34L23 33',trim,3)
   pen('M-9 -31L-15 -3M5 -12H31M4 -22H22',edge,3)
   break
  case 10: // meiping
   raw('M-13 -46H13V-40L9 -39Q5 -31 15 -29Q37 -24 34 -9C32 6 14 18 22 34H-22C-14 18 -32 6 -34 -9Q-37 -24 -15 -29Q-5 -31 -9 -39L-13 -40Z',pearl)
   pen('M-33 -13Q0 -7 33 -13M-27 6Q0 10 27 6M-23 12Q0 15 23 12M-23 28H23',main,3)
   mirror(()=>pen('M0 5Q3 -6 19 -3Q22 2 13 2Q9 2 12 -3',edge,3))
   disk(0,-20,trim,5)
   break
  case 9: // ears of rice
   mirror(()=>{
    pen('M-6 34 Q51 -9 15 -41',pearl,3.2)
    for(let j=0;j<4;j++){
     g.save();g.translate(20-2.35*(j-1.5)**2,16-13*j);g.rotate(-.051-.214*j)
     raw('M3 -4Q-12 -6 -12 -27Q0 -24 3 -4M7 1Q12 -17 27 -19Q25 -4 7 1',j%2?trim:pearl)
     g.restore()
    }
   })
 }
 g.restore()
}

