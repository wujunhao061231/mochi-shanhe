import {coloursOf} from './journeys/atlas.js'
import {extraCuts} from './extraCuts.js'
import {newCuts} from './newCuts.js'
import {smallCuts} from './smallCuts.js'
import {canvas,TAU,imgs} from './util.js'
import {rng,clamp} from './data.js'

// Original square cuts, inspired by the negative spaces of carved seals.
// Paths are cut into the matrix here, then impressed into the paper below.
// They are game emblems, not transcriptions of historical inscriptions.
const cut={...newCuts,...smallCuts,...extraCuts,
 蝶:[6.3,'M6 58V24H35V58H6 M20 7V88 M6 91Q19 91 31 84 M30 73L35 92 M43 19H94 M48 7V47H94 M65 6V34H83V6 M41 62H94 M68 49V94 M57 68Q55 84 40 90M79 68Q82 86 94 90'],
 马:[7.1,'M88 7H24Q9 7 9 21V61H92V83Q92 94 81 94H75 M46 7V61 M12 25H82M11 43H82 M11 76V93 M29 76V89 M47 76V89 M65 76V89'],
 潮:[6.5,'M7 9Q18 11 18 25 M7 40Q17 40 17 53 M6 93Q17 88 17 69 M27 16H59 M42 7V28 M28 56V28H57V56H28 M29 42H56 M25 70H60M42 57V94 M57 94Q69 86 69 65V9H92V92H83 M69 34H91M69 59H91'],
 印:[9,'M41 7C26 9 9 12 9 25V77Q9 86 17 86H42 M11 46H39M40 29V66 M58 94V9H84Q92 9 92 19V68Q92 77 84 77H76V28'],
 墨:[7.4,'M9 43V13Q9 7 18 7H82Q91 7 91 15V43H9M50 8V43M23 21L36 32 M75 20L63 32M13 56H19M37 56H39M61 56H64M82 56H87 M15 74H86 M50 67V92 M7 93H93'],
 驰:[7.4,'M42 8H9V58H41V87Q41 94 34 94H27M26 10V57M10 26H40M11 42H40 M10 74V90M25 74V80M56 14V80Q56 93 69 93H93 M48 43Q48 35 55 33L91 20V56Q91 68 85 68 M73 7V75'],
 竞:[7.4,'M9 13H92M50 5V13M24 14V32M77 14V32M6 32H94M21 62V46H79V62H21M37 63V73Q37 91 7 93 M63 63V82Q63 93 77 93H92V80'],
 速:[7.1,'M10 7Q20 7 20 20V25 M7 40H21V72Q21 85 40 89H93 M7 88Q10 79 21 76 M35 16H93 M39 51V31H89V51H39 M64 6V77 M56 54Q54 66 34 73M71 53Q76 65 93 71'],
 收:[8.7,'M8 12V58Q8 69 18 69H34M35 6V94 M66 6Q66 27 50 40M63 23H92 M82 24C83 55 75 82 46 92 M54 47C60 66 70 87 93 91'],
 落:[7.1,'M8 16H93M30 6V24M71 6V24M9 34Q20 35 21 46M8 56H22M8 93Q21 89 22 72 M59 31Q53 40 35 44 M57 35H86C80 55 59 61 34 64 M46 42Q59 59 93 64 M42 93V76H86V93H42'],
 旋:[7.3,'M9 20H42 M23 6Q29 7 29 20 M22 20V50Q22 84 7 94M23 39H40V81Q40 93 32 93M66 6Q65 22 51 30M64 17H94M55 39H91V48M73 40V88M74 63H93M54 57V69Q54 93 78 93H94M55 71Q54 87 48 93'],
 集:[7.1,'M29 5Q24 18 7 29M22 24V53H91M20 18H92 M54 6Q62 8 62 18V52 M24 35H86 M7 68H94M50 61V95 M34 70Q29 85 8 91 M66 70Q75 87 93 90'],
 胜:[7.7,'M7 94Q13 84 13 66V8H41V93H33M14 34H41M14 62H41M60 7Q59 30 50 40 M58 28H92 M54 58H91 M74 7V92M49 93H95'],
 启:[8.5,'M42 5Q51 7 58 13M10 91Q20 83 20 64V25H88V45H22 M38 91V63H88V91H38'],
 追:[7.2,'M9 8Q19 9 21 24M7 41H22V72Q22 92 47 92H95 M7 90Q9 80 22 76 M67 7Q57 8 57 19M41 75V20H88V39H41M42 55H92V75H42'],
 断:[7.3,'M7 9V90H50 M31 8V74M19 16V25M47 16V25 M17 40H47 M16 69Q23 62 23 44 M47 69Q39 64 39 44 M93 6Q62 8 62 23V60Q62 81 54 93 M62 42H94M82 43V94'],
 止:[10,'M14 41V75Q14 90 28 90H93 M50 6V88 M51 38H87'],
 飞:[9,'M8 16H45Q57 16 57 28V65C57 83 68 91 82 91H92V69M19 37Q33 39 38 49 M71 46Q84 38 88 21M21 65Q79 43 91 57'],
 山:[10,'M10 29V76Q10 89 23 89H78Q90 89 90 76V29 M50 7V89M29 48V68 M71 48V68'],
 川:[10,'M24 7V63Q24 83 8 92 M53 8V87M82 7V68Q82 88 94 93'],
 云:[8.6,'M14 13H86M6 38H94M46 38Q46 53 25 68Q13 77 13 87H79M63 54Q85 61 87 92'],
 月:[9,'M7 94C18 83 19 68 19 55V22Q19 8 33 8H84V81Q84 92 73 92H55M21 35H64M21 62H64'],
 日:[10,'M13 21Q13 8 28 8H73Q87 8 87 21V80Q87 92 73 92H28Q13 92 13 80Z M15 50H85'],
 水:[9,'M50 7V82Q50 93 37 93 M10 14Q10 39 30 39Q30 70 8 82 M91 13Q91 37 69 40 Q70 70 92 82'],
 风:[7.7,'M7 94Q17 83 17 54V9H81V60Q81 88 92 91V69 M66 25Q57 46 28 71M32 25Q53 42 67 70'],
 竹:[8.7,'M25 6Q25 26 7 37M21 21H43M31 21V88 M69 6Q69 26 51 37M66 21H94 M80 22V80Q80 94 61 94 M13 52V72M60 50V73'],
 青:[7,'M12 14H88M15 28H85M7 42H93M50 5V42M18 94V63Q18 54 27 54H73Q82 54 82 63V86Q82 94 69 94H53M22 67H79M22 80H79'],
 火:[10,'M51 7V36Q51 79 8 92 M50 41Q57 81 92 92 M11 18Q10 46 27 52M89 18Q90 45 71 52'],
 金:[7.7,'M7 34Q26 32 50 7 Q72 30 94 34M27 36H74 M13 56H87 M50 38V93M7 93H93M19 69L30 80 M81 69L70 80'],
 雨:[7.5,'M7 9H93M13 92V30H87V92H75M50 10V92M25 48L34 53M25 68L34 73 M65 48L75 53 M65 68L75 73'],
 泉:[7.1,'M50 5Q43 5 43 16M20 48V16H80V48H20 M20 32H78 M50 49V92H34 M9 64H34Q31 83 9 89 M87 55Q85 68 59 69Q69 87 93 89'],
 松:[7.5,'M7 29H46 M27 6V94 M9 75Q19 65 19 32M44 70Q35 61 35 32 M61 8Q61 34 49 42 M81 8Q81 33 94 41 M73 42Q69 62 54 78V88H89M82 62Q92 69 93 93'],
 帆:[8.1,'M8 78V26H40V73 M24 6V95 M47 94Q56 77 56 56V10H83V74Q83 90 95 92 M69 36V61'],
 关:[8.9,'M25 6Q25 18 36 28 M75 6Q75 18 64 28 M14 29H85 M7 54H93 M50 30Q50 80 8 93 M52 54Q57 83 91 93'],
 城:[7.1,'M6 31H33M21 7V79 M7 83Q22 82 34 77 M33 94Q42 81 42 61V26H93 M42 46H57V69H47 M69 6Q69 77 91 94V76 M91 41Q86 80 56 93 M82 7L92 14'],
 沙:[8,'M9 8Q23 10 23 25M6 40Q22 42 22 53M8 92Q24 86 24 69 M64 6V59M46 21Q46 45 35 53M82 21Q82 45 93 53 M86 63Q75 92 38 92'],
 鹿:[7.1,'M49 6L56 14M10 94Q18 80 18 61V17H93M18 35H87V53H18 M41 19V51M63 19V51 M36 55V92L53 85M36 69H51 M67 54V81Q67 91 77 91H94V80 M89 63Q85 70 68 70'],
 龙:[8,'M9 39Q30 39 91 26 M47 6Q47 74 9 93M61 33V73Q61 91 74 91H93V74 M92 43C80 55 57 64 33 74M66 6Q78 7 82 15'],
 凤:[7.9,'M7 94Q16 85 16 58V9H82V64Q82 87 94 92V70 M31 29H67Q63 59 29 73M32 42Q45 62 66 73'],
 梅:[7,'M7 25H39 M23 6V94 M6 70Q14 60 15 29 M39 64Q31 54 31 29M60 6Q58 21 44 27M56 16H93 M42 58H95M52 33H87V84H45L52 33 M64 40L72 49M62 66L71 75M76 92H87'],
 鼎:[7.7,'M25 7H75V52H25Z M26 22H74 M26 37H74 M8 32V69H39M92 32V69H61 M39 55V94 M61 55V94 M18 69V89M82 69V89']
}
export const sealNames=[
 ['水','山','泉','松'],['帆','火','云','水'],['飞','月','鹿','沙'],['关','山','火','月'],
 ['雨','竹','山','帆'],['风','云','山','松'],['关','竹','云','川'],['泉','云','月','水'],
 ['桐','帆','海','塔'],['桥','田','禾','泉'],
 ...coloursOf('stamps')
]

const stamps=new Map(),links=new Map()
function write(g,char,x,y,w,h,fill){
 g.save();g.translate(x,y);g.scale(w/100,h/100)
 const path=cut[char]
 g.strokeStyle=g.fillStyle=fill
 if(path){
  g.lineJoin='round';g.lineCap='round';g.lineWidth=path[0]
  g.stroke(new Path2D(path[1]))
 }else{
  // For names in optional user content.
  g.textAlign='center';g.textBaseline='middle';g.lineWidth=.88
  g.font='97px Song,serif';g.fillText(char,50,47,102);g.strokeText(char,50,47,102)
 }
 g.restore()
}
export function matrix(word='印',raised=false,paper=false){
 let key=word+'.'+(+raised)+(+paper)
 if(stamps.has(key))return stamps.get(key)
 let s=188,h=word.length===2?318:s
 const seed=word.charCodeAt(0)*593+(word.charCodeAt(1)||127)
 const R=rng(seed),g=canvas(s,h),temp=canvas(s,h)
 // The lower-right corner is lifted on some impressions. A few chips at
 // the edge, larger islands of bare paper and ink pooling vary by stamp.
 g.lineCap=g.lineJoin='round'
 g.fillStyle=g.strokeStyle='#000'
 let m=9+R()*2
 g.beginPath();g.roundRect(m,m,s-m*2,h-m*2,6+9*R())
 if(raised){g.lineWidth=8;g.stroke()}
 else{
  g.fill()
  g.globalCompositeOperation='destination-out';g.lineWidth=3.1
  g.beginPath();g.roundRect(18,18,s-36,h-36,7);g.stroke()
 }
 for(let j=0;j<word.length;j++){
  let shift=word.length===2?136:0
  write(g,word[j],21,20+shift*j,146,word.length===2?141:147,'#000')
 }
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<137;i++){
  let k=R(),x=R()*s,y=R()*h
  let edge=Math.floor(R()*4)
  if(edge===0)x=m;else if(edge===1)x=s-m;else if(edge===2)y=m;else y=h-m
  g.beginPath();g.ellipse(x,y,1+R()**4*6,.55+R()**3*4.66,R()*3,0,TAU);g.fill()
 }
 for(let n=0;n<10;n++){
  let x=R()*s,y=R()*h,r=R()**2*8
  for(let i=0;i<19;i++){
   let u=R()*TAU,l=R()*r
   g.globalAlpha=R()*.843
   g.beginPath();g.ellipse(x+Math.cos(u)*l,y+Math.sin(u)*l,R()*2+.24,R()*1.21+.16,R()*3,0,TAU);g.fill()
  }
 }
 g.globalAlpha=1
 for(let i=0;i<s*h/47;i++){
  g.globalAlpha=.35+.62*R()
  g.fillRect(R()*s,R()*h,.324+R()**3*2.94,.556+R()*1.35)
 }
 const alpha=g.getImageData(0,0,s,h).data
 const out=temp.createImageData(s,h),d=out.data
 let rows=Array.from({length:h},()=>R()),cols=Array.from({length:s},()=>R())
 let from=(x,y)=>alpha[(y*s+x)*4+3]/255||0
 for(let y=0;y<h;y++)for(let x=0;x<s;x++){
  let y1=y+Math.round(.82*Math.sin(.071*x)+.48*Math.sin(.31*x+.09*y)+cols[x]+(R()-.93)*1.54)
  let x1=x+Math.round(.67*Math.sin(.082*y)+.404*Math.cos(.164*y+.06*x)+rows[y]+(R()-.84)*1.77)
  let strength=from(x1,y1)
  let neighbour=(from(x1-1,y1)+from(x1+1,y1)+from(x1,y1-1)+from(x1,y1+1))*.25
  let ink=clamp(strength*.92+neighbour*.149)
  let i=(y*s+x)*4
  let fibre=R()-.5,wet=Math.sin(y*.029+x*.089)+.72*Math.cos(x*.041-y*.041)+.438*Math.sin(x*.072-y*.446)
  let pool=1-neighbour
  let rgb=[185+wet*12+fibre*41-pool*32,42+wet*7+fibre*21-pool*12,25+wet*4+fibre*15-pool*8]
  const shape=Math.min(x1,y1,s-x1,h-y1)
  let base=paper&&shape>=6
  if(base){
   for(let j=0;j<3;j++)d[i+j]=[255,238,191][j]*(1-ink)+rgb[j]*ink
   d[i+3]=255
  }else{
   for(let j=0;j<3;j++)d[i+j]=rgb[j]
   d[i+3]=ink*(244+wet*12+fibre*32)
  }
 }
 temp.putImageData(out,0,0)
 stamps.set(key,temp.canvas)
 return temp.canvas
}
export function sealURL(word,raised=false){
 let k=word+raised
 if(!links.has(k))links.set(k,matrix(word,raised).toDataURL('image/png'))
 return links.get(k)
}
// The small impressions that can arrive mid-corner all use the same
// engraved masters as the full-sized album. Keep the wet edges, but
// never read back a canvas on the first frame after a drift or a landing.
export const trackCuts='集墨印胜启驰飞追风蜀鲤锦云钟蛟竹扇旋落断止收'
export function stamp(g,x,y,w,word='印'){
 const i=word.length===1?trackCuts.indexOf(word):-1
 g.save();g.translate(x,y);g.rotate(-.094)
 if(i>=0&&imgs.trackCuts&&w<=116){
  const s=imgs.trackCuts.width/6
  g.drawImage(imgs.trackCuts,(i%6)*s,Math.floor(i/6)*s,s,s,-w*.5,-w*.5,w,w)
 }else g.drawImage(matrix(word,false,true),-w*.5,-w*.5,w,w)
 g.restore()
}
export function sealLabel(text,raised=false,cls=''){
 return '<span aria-label="'+text+'" title="'+text+'" class="seal engraved '+cls+'" style="background-image:url('+sealURL(text,raised)+')"><span>'+text+'</span></span>'
}
