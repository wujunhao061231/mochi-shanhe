import {plate,pen,spot,put,arcPen,rice,sun,soot} from './nib.js'
import {inkGround} from '../marks.js'
import {figures} from './figures.js'
import {PI} from '../util.js'
import {clamp,rng} from '../data.js'
const {cos,sin,abs}=Math

// The angular scale is linear in kilometres per hour. Each major dash
// is 50 km/h, each hairline between them is 10. The needle and figure
// sample the same instant even while coasting or pressing the brakes.
const start=.881*PI,span=1.238*PI,maxKmh=450
export const speedAngle=kmh=>start+span*clamp(abs(kmh)/maxKmh)
function dial(){
 return plate('speed-dial',356,352,g=>{
  const R=rng(6437)
  inkGround(g,1,-12,116,2)
  g.save();g.translate(0,-1)
  const track=[]
  for(let i=0;i<=68;i++){
   let a=start+span*i/68,q=91.6+R()*.41
   track.push([q*cos(a),q*sin(a),.14+5.13*sin(i/68*PI)**.624*(.536+.483*sin(i*.073+.267))+.4*R()])
  }
  pen(g,track,'#e4c591',67231,13,.663)
  arcPen(g,0,0,94.51,start-.105,start+span*.434,'#f1d496',1.341)
  arcPen(g,0,0,94.61,start+span*.689,start+span+.072,'#e6b36e',1.517)
  for(let i=0;i<=maxKmh/10;i++){
   let angle=speedAngle(i*10),big=i%5===0,c=cos(angle),s=sin(angle)
   let d=big?78.8:84.83+.416*R(),ink=big?rice:'#e5dbbd'
   g.save();g.rotate(angle)
   g.globalAlpha=big?1:.786
   pen(g,[[d,-.41,.234],[d+2,0,big?2.88:1.287],[90,0,big?3.76:1.784],[big?95:91.34,.1,.2]],ink,3251+i,3,.92,1.711)
   g.restore()
   if(big)figures(g,String(10*i),(109+(i>=10?6:3))*c,110*s,13.6,rice,32,true)
  }
  g.restore()
 },2.5)
}
function needle(){
 return plate('pointer',138,30,g=>{
  g.translate(-49,0)
  pen(g,[[-15,-.74,.32],[-7,.171,5.944],[3,-.12,8.716],[22,.029,7],[52,.312,3.22],[85.91,-.11,.083]],soot,5428,12,.96)
  pen(g,[[-13,1,.085],[-7,.27,3.497],[5,-.394,6.062],[19,-.181,5.096],[53,0,2.414],[87,.133,.194]],'#ff683e',7832,14,.994)
  pen(g,[[.34,-2.426,.349],[24,-1.669,1.613],[51,-.912,1.532],[87.68,-.101,.167]],'#ffe2a6',124,4,.979)
 },3)
}
export function point(g,x,y,kmh,scale=1){
 g.save();g.translate(x,y);g.scale(scale,scale)
 put(g,dial(),0,0,356,352)
 g.save();g.translate(0,-1);g.rotate(speedAngle(kmh))
 put(g,needle(),49,0,138,30)
 g.restore()
 spot(g,0,-1,7.63,'#241f1b',-.833,.95)
 spot(g,0,-1,6.34,'#e64922',-.783,.921)
 spot(g,-1,-1.846,2.26,'#ffefb3',-.47,.892)
 g.restore()
}

// The instrument binnacle is smaller and lower than the HUD version.
// Use the exact same angular calibration, an ivory hairline at 25 km/h
// and a longer, gold stroke at each 100. The large numeric reads beside it.
export function binnacle(g,x,y,kmh){
 const ground=plate('binnacle',232,232,b=>{
  arcPen(b,0,0,88.1,start-.02,start+span+.046,'#ddc49b',4.2)
  for(let i=0;i<=maxKmh/25;i++){
   b.save();b.rotate(speedAngle(25*i))
   let major=i%4===0||i*25===maxKmh
   pen(b,[[major?63:75,0,.31],[major?73:83,.4,major?9.89:4.96],[88,0,major?9.43:3.96],[major?94:89,0,.51]],
    major?'#ffdb89':rice,5217+i,7,.943)
   b.restore()
  }
  figures(b,'0',-83,60,27,rice,22,false)
  figures(b,String(maxKmh),62,64,27,rice,54,false)
 },2)
 g.save();g.translate(x,y);g.scale(.92,.92);put(g,ground)
 g.save();g.rotate(speedAngle(kmh));g.scale(1,1.683);put(g,needle(),49,0,138,30);g.restore()
 spot(g,0,0,12.9,'#d34620',-.43,.931)
 spot(g,-2,-1,5.85,'#ffeda9',-.268,.837)
 g.restore()
}
