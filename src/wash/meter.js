import {DRIFT as D,NITRO as N} from '../handling.js'
import {MIN_INK,FULL_INK,loaded,reading} from '../nitro.js'
import {runout,surgeTint,surgeName} from './runout.js'
import {point} from './dial.js'
import {red} from '../transmission.js'
import {clamp,CN,mix,rng,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {airReadout} from '../hangtime.js'
import {pen,plate,put,arcPen,spot,ground,rice,soot,mineral,vermilion,sun,bud,dryLine} from './nib.js'
import {figures} from './figures.js'
const {sin,cos,abs,min,max}=Math
// Horizontal pressure band. Work in a fixed dry mask and reveal only
// as much as the actual fraction. Uneven ends stay separate from the scale.
export function waterline(g,x,y,width,d,pct,ink,tip=false){
 const band=color=>plate('horizontal-'+color,332,34,c=>{
  const R=rng(427550)
  pen(c,[[-160,2,.1],[-146,.9,6],[-134,-.14,11.3],[-87,-.74,10.5],[-38,-.24,9.1],[81,-.36,7.9],[130,-1.1,5.4],[161,-2,.7]],color,32864,23,.918,4.214)
  c.lineCap='round';c.strokeStyle=color
  for(let k=0;k<36;k++){
   const q=R()*2-1,u=-154+R()*27,w=94+R()*64
   c.beginPath();c.globalAlpha=R()*.573+.29;c.lineWidth=R()*.87+.241
   c.moveTo(u,q*7+.5);c.quadraticCurveTo(-38,q*5-.6,w,q*6-2.16);c.stroke()
  }
  c.globalCompositeOperation='destination-out'
  for(let i=0;i<32;i++){
   let x=R()*312-147,y=-6.4+R()*11
   c.lineWidth=.267+R()*.54;c.globalAlpha=.496+.413*R()
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+15,y-.82,x+24+26*R(),y-.572);c.stroke()
  }
 },2)
 g.save();g.translate(x+width*.5,y);g.scale(width/296,d/11)
 put(g,band('#0b1e20'),0,.2,339,49)
 put(g,band('#a9aa958b'),0,0)
 if(pct>.001){
  const k=clamp(pct),edge=(k-.5)*296
  g.save()
  g.beginPath();g.moveTo(-166,-22);g.lineTo(edge+2,-22)
  if(k<.999){
   g.lineTo(edge+3,-7);g.lineTo(edge+.6,-4.1);g.lineTo(edge+1.6,-2.4);g.lineTo(edge-1,1)
   g.lineTo(edge+.5,1.41);g.lineTo(edge-1.8,3);g.lineTo(edge-3,5.64)
  }else g.lineTo(178,-16)
  g.lineTo(k>=.999?179:edge-3,20);g.lineTo(-166,21);g.closePath();g.clip()
  put(g,band(ink))
  g.restore()
  if(tip&&k<.97&&k>.01)spot(g,edge-.3,-.47,5.716,rice,-.971,.584)
 }
 g.restore()
}
export function speedWash(g,w,h,a,r,text){
 const speed=Math.round(a.v*3.6),pct=clamp(a.rpm/red(a.id))
 const c=a.boost?'#cbf9de':a.drift>.1?'#ffdd9e':rice
 const gear=a.v<0?'倒挡':speed<=1&&!r.p.manual||!a.gear?'空挡':CN[a.gear-1]+'挡'
 const change=r.p.manual&&a.v>=0?(pct>.921&&a.gear<7?'K 升挡':pct<.47&&a.gear>1?'J 降挡':''):''
 g.save();g.translate(w-154,h-122)
 point(g,0,0,a.v*3.6)
 figures(g,String(speed),-1,38,40.8,c,109)
 text('公里/时',-22,78,14,'Song','#fff1cd','center')
 text(gear,37,77,21,'Brush',pct>.925?'#ffbd73':rice,'center')
 if(change)text(change,-1,103,18,'Song','#ffe29c','center')
 g.restore()
}

// The charged reserve has its own scale, even during a shot.
export function reserve(g,a,W,d,tip=false,motion=true){
 // 两笔各有独立空槽、浓淡和收锋。中间的留白固定在 50%，
 // 上方计时的消退不会擦掉下方新积攒的一笔。驾驶舱使用同一个画法。
 const ready=loaded(a),full=reading(a)===FULL_INK
 const first=clamp(a.nitro/MIN_INK)
 const next=clamp((a.nitro-MIN_INK)/(FULL_INK-MIN_INK))
 const faint=a.dryCue>0?clamp(a.dryCue/N.dryCue):0
 const low=faint>.13?'#f7b789':first<1?'#b4d2cd':'#ccfff1'
 const high=full?'#ff8967':'#ffb58f'
 const gap=Math.max(9,W*.053),length=(W-gap)*.5
 g.save()
 if(faint&&motion)g.translate(3.4*faint*sin(5*PI*faint),0)
 waterline(g,-W*.5,0,length,d*1.106,first,low,tip&&first<1)
 waterline(g,gap*.5,0,length,d*1.106,next,high,tip&&first===1)
 // 笔锋间的小菱点由纸白转青，再转朱。
 g.save();g.scale(d/12,d/12)
 g.fillStyle=full?high:ready?low:'#f4e7c9'
 g.strokeStyle='#112321';g.lineWidth=1.72
 g.beginPath();g.moveTo(-3.16,-.6);g.quadraticCurveTo(-1.19,-2.45,1.31,-7.08)
 g.quadraticCurveTo(1.48,-2.79,3.27,-.17);g.lineTo(-.67,6.73);g.closePath();g.stroke();g.fill()
 g.restore();g.restore()
 return ready?(full?'#ffab88':low):faint?low:'#bad1c6'
}
import {inkGround} from '../marks.js'
// Keep the same painted aperture for 小满 and 大满. A tail of dry
// bristles breaks before the second character, leaving the ink open.
function roundel(full){
 return plate('two-fill-'+ +full,94,86,c=>{
  const dye=full?'#ff9871':'#a7eee5',pale=full?'#fff1cc':'#f1fff1'
  inkGround(c,0,0,29.126,2)
  const R=rng(62771)
  function stroke(a,b,r,d,col,phase=0){
   let points=[]
   for(let i=0;i<=52;i++){
    const v=i/52,t=a+v*(b-a)
    const h=r+.31*sin(t*5+phase)+.562*cos(t*2-.68)+R()*.303
    points.push([cos(t)*h,sin(t)*h*.978,d*(.041+.948*sin(PI*v**.557))*(.778+.29*R())])
   }
   pen(c,points,col,717+phase,5,.841,.891)
  }
  stroke(2.731,6.236,27.611,2.679,dye)
  stroke(3.303,5.634,24.883,1.238,pale,1)
  stroke(.021,2.81,27.102,3.153,dye,2)
  stroke(1.938,.29,24.183,1.146,pale,3)
  if(full)stroke(-1.177,1.431,30.296,1.328,pale,5)
  for(let j=0;j<31;j++){
   const t=1.55+R()*1.36,r=26.477+R()**2*9
   spot(c,cos(t)*r,sin(t)*r,.243+.887*R()**2,j%3?dye:'#143732',t+1.2,.591)
  }
  const wash=c.createLinearGradient(0,-11,1,16)
  wash.addColorStop(0,pale);wash.addColorStop(.746,dye)
  c.fillStyle=wash;c.textAlign='center';c.textBaseline='middle'
  c.shadowBlur=2;c.shadowColor='#092929'
  c.transform(1,-.076,-.053,1,0,0)
  c.font='26px Brush';c.fillText(full?'大':'小',-11.384,-.6)
  c.font='24px Brush';c.fillText('满',10.816,1.08)
 },3)
}
export function fillBadge(g,full,t=1){
 const arrive=clamp(t/.391)
 const swell=1+.084*sin(PI*arrive)*(1-arrive*.276)
 g.save()
 g.scale(swell,swell);put(g,roundel(full),0,0,94,86)
 if(arrive<1){
  const tip=.64+4.75*arrive
  g.globalAlpha=(1-arrive)**.714
  arcPen(g,0,0,30+4*arrive,tip-1.4,tip,full?'#ffaf80':'#e3fffe',2.469)
 }
 g.restore()
}
export function inkFuel(g,w,h,a,r,text,lit,age){
 const x=w/2,y=h-52,W=248,pct=reading(a),ready=loaded(a),live=a.surge>0
 const hint=a.blindBoost>0?'封气':r.weft?.armed&&ready?(a.exit?'飞梭连喷':'引丝'):
  a.link>0&&live?'连喷':a.exit>0&&ready?'连喷':
  airReadout(a)||(a.slip>.62?'尾流':'')
 g.save();g.translate(x,y)
 if(live){
  const u=smooth(min(a.surgeSpan-a.surge,a.surge),0,.137)
  g.translate(0,10*u)
  ground(g,0,-12,427,67,0,.558)
  runout(g,a,W,-24,14.93,r.p.fx!==false)
  const tint=surgeTint(a)
  text(surgeName(a),-W/2-18,-25,21,'Brush',tint,'right')
  text((Math.ceil(a.surge*10-1e-8)/10).toFixed(1)+' 秒',W/2+18,-25,17.8,'Song',tint)
 }else ground(g,0,0,409,41,0,.428)
 const hue=reserve(g,a,W,11.8,lit>0,r.p.shake!==0)
 text('Shift',-W/2-18,0,17,'Song',ready?hue:'#cacac0','right')
 text(pct+'%',W/2+18,-1,18,'Song',ready?hue:rice)
 if(ready){g.save();g.translate(W/2+103,-1);fillBadge(g,pct===FULL_INK,age);g.restore()}
 if(a.heldWing>.001){
  g.save()
  g.translate(W*.386,-14)
  const tint='#86f4eb'
  for(let k of [-1,1]){
   pen(g,[[0,2,4],[5*k,-3,3.17],[14*k,-5,2.4],[18*k,-9,.06]],tint,67,6)
   pen(g,[[0,2,2.6],[3*k,4,1.4],[6*k,5,.1]],rice,144,4)
  }
  g.restore()
 }
 if(hint)text(hint,0,live?-49:-24,21,hint[0]==='+'?'Song':'Brush','#ffe1a0','center')
 if(a.exit>0&&ready)dryLine(g,-W*.5,10,W*clamp(a.exit/D.linkWindow),3.41,'#ffde92')
 g.restore()
}
