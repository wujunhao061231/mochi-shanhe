import {rush} from './rush.js'
import {clamp,smooth} from '../data.js'
import {DRIFT as D} from '../handling.js'
const {abs,round,max,sin,cos,PI}=Math
const ink='#173537',soft='#445e5b',red='#bb3622',paper='#fffdf3',sea='#226d67'
const pad=n=>('0'+n).slice(-2)
const kinds={hairpin:'折返',sweep:'长弧',double:'双弯',chicane:'连弯',square:'急弯',normal:'弧弯'}
export const turnKind=b=>b.pin?'发卡':kinds[b.kind]||(abs(b.deg)>156?'折返':'弧弯')
export const brakeKeys=b=>'S + 空格 + '+(b.side>0?'D':'A')
export const stamp=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))+'.'+('00'+Math.floor((t%1)*1000)).slice(-3)
export function instruments(canvas,t){
 const g=canvas.getContext('2d')
 let width,height,k,headline='',note='',age=0,ncolor=ink
 function resize(){
  const unit=Math.min(innerWidth/1360,innerHeight/768)
  width=innerWidth/unit;height=innerHeight/unit
  k=Math.min(devicePixelRatio||1,2)*unit
  canvas.width=round(width*k);canvas.height=round(height*k);g.setTransform(k,0,0,k,0,0)
 }
 window.addEventListener('resize',resize);resize()
 const font=(s,f='Song',w=600)=>(f==='Brush'?'':w+' ')+s+'px '+f+', "Songti SC", serif'
 function text(str,x,y,s,f='Song',color=ink,align='left',w=600){
  g.font=font(s,f,w);g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(str,x,y)
 }
 function circle(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()
 }
 function stroke(c,w=1){
  g.lineJoin=g.lineCap='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 function line(x1,y1,x2,y2,c,w=1){
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);stroke(c,w)
 }
 function wash(x,y,w,h,c='#f8f8efc4'){
  g.save();g.translate(x,y);g.scale(w,h)
  const gr=g.createRadialGradient(0,0,0,0,0,1)
  gr.addColorStop(0,c);gr.addColorStop(.51,c);gr.addColorStop(1,'#fcfbf000')
  g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore()
 }
 const $=id=>document.getElementById(id)
 // 全图只作示意，发卡弯的两股线在屏幕上须留有纸白。局部导航和行车仍取真实世界坐标。
 function projection(size,gap){
  const pins=t.turns.filter(b=>b.pin).map(b=>{
   const [x,y]=t.xy(b.s,size),[u,v]=t.xy(b.e,size)
   const prev=t.turns[(b.n+t.turns.length-2)%t.turns.length]
   const length=Math.min(b.run,prev.run)
   return {b,length,offset:b.side*max(0,gap-Math.hypot(x-u,y-v))*.5}
  })
  return s=>{
   const point=t.xy(s,size)
   for(const {b,length,offset} of pins){
    const ds=(s-b.s+t.L*1.5)%t.L-t.L*.5
    const distance=max(-ds,ds-b.len)
    if(distance>length+72)continue
    const shift=offset*(1-smooth(distance,length,length+72)),p=t.sample(s)
    point[0]-=shift*p.right;point[1]-=shift*p.sin
   }
   return point
  }
 }
 function path(lo,hi,xy){
  const p=new Path2D()
  p.moveTo(...xy(lo))
  for(let s=lo+4;s<hi;s+=4)p.lineTo(...xy(s))
  p.lineTo(...xy(hi))
  return p
 }
 // 发车地图的弯号沿弯心外法线排布。只在建图时让开邻弯、路线及分段起跑箭头。
 function placePins(bends,xy){
  const route=[]
  for(let s=0;s<t.L;s+=8)route.push(xy(s))
  const pins=[],starts=[0,...t.turns.map(b=>b.practice)].map(xy)
  function penalty(points,x,y,min){
   let worst=0
   for(const p of points){
    const dx=x-p[0],dy=y-p[1]
    worst=max(worst,min*min-dx*dx-dy*dy)
   }
   return worst
  }
  for(const bend of bends){
   const {b,x,y}=bend,p=t.sample((b.s+b.e)*.5)
   let best=Infinity
   for(const radius of [21,26,32,37]){
    for(let i=-10;i<10;i++){
     const a=i*PI/10
     const lx=x-b.side*radius*cos(p.heading+a),ly=y-b.side*radius*sin(p.heading+a)
     const cost=radius+abs(a)*11+penalty(pins,lx,ly,29)*4+
      penalty(starts,lx,ly,27)*2+penalty(route,lx,ly,18)*3+penalty(route,(x+lx)*.5,(y+ly)*.5,8)*4
     if(cost<best){best=cost;bend.lx=lx;bend.ly=ly}
    }
   }
   pins.push([bend.lx,bend.ly])
  }
 }
 function shape(size,labels=false){
  const xy=projection(size,labels?13:8.2)
  const loop=path(0,t.L,xy);loop.closePath()
  const bends=t.turns.map(b=>{
   const [x,y]=xy((b.s+b.e)*.5)
   return {b,x,y,arc:path(b.s,b.e,xy)}
  })
  if(labels)placePins(bends,xy)
  return {loop,bends,size,xy}
 }
 const chartLarge=shape(324,true),chartSmall=shape(186)
 const mapRight=44,mapTop=113
 const mapPick=$('mapPick')
 mapPick.style.right='calc('+mapRight+' * var(--u))';mapPick.style.top='calc('+mapTop+' * var(--u))'
 mapPick.style.width=mapPick.style.height='calc('+chartLarge.size+' * var(--u))'
 function marker(x,y,angle,scale){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale)
  g.beginPath();g.moveTo(0,-11);g.lineTo(7,8);g.lineTo(0,5);g.lineTo(-7,8);g.closePath()
  stroke(paper,3.8);g.fillStyle=red;g.fill();g.restore()
 }
 function chart(a,ready,next){
  const {loop,bends,size,xy}=ready?chartLarge:chartSmall
  g.save();g.translate(width-size-(ready?mapRight:24),ready?mapTop:91)
  wash(size*.5,size*.5,size*.79,size*.82,ready?'#fbfaf1dc':'#f7f9f3b4')
  g.lineJoin=g.lineCap='round'
  g.strokeStyle=paper;g.lineWidth=ready?10:7;g.stroke(loop)
  g.strokeStyle='#2a4947';g.lineWidth=ready?6:3.6;g.stroke(loop)
  for(const {b,x,y,lx,ly,arc} of bends){
   const active=b===next
   if(active){g.strokeStyle=red;g.lineWidth=ready?6.4:4;g.stroke(arc)}
   if(!ready)continue
   line(x,y,lx,ly,active?red:ink,1.35)
  }
  const [sx,sy]=xy(0)
  if(abs(a.s)>60)line(sx-5,sy,sx+5,sy,red,2.8)
  marker(...xy(a.s),t.sample(a.s).heading+a.velAngle,ready?1.02:.76)
  g.restore()
 }
 // 局部路线按赛车实际行进方向旋转。位置取车心，偏离中心线时可看到真实走线。
 function near(a){
  const p=t.sample(a.s,a.x),angle=p.heading+a.velAngle
  // 300 km/h 时向前看到约 260 m。收窄比例随车速连续变化，保留发卡弯出口。
  const scale=.67-.18*clamp((abs(a.v)-40)/44)
  const x=121,y=height-98,c=cos(angle)*scale,d=sin(angle)*scale
  wash(x,y-42,153,147,'#f7f8f0ad')
  g.save();g.translate(x,y)
  g.beginPath();g.arc(0,-39,92,0,2*PI);g.clip()
  const fade=g.createRadialGradient(0,-39,26,0,-39,92)
  fade.addColorStop(0,'#214744df');fade.addColorStop(.68,'#2d554dd0');fade.addColorStop(1,'#2d554d00')
  const edge=g.createRadialGradient(0,-39,20,0,-39,92)
  edge.addColorStop(0,'#fffdf1e9');edge.addColorStop(.68,'#fffdf1bb');edge.addColorStop(1,'#fffdf100')
  g.beginPath()
  const dir=cos(a.velAngle)<0?-1:1
  const horizon=150/scale
  for(let i=-55;i<=horizon;i+=3){
   const q=t.rows[((round((a.s+i*dir)/t.step)%t.N)+t.N)%t.N],dx=q.x-p.x,dz=q.z-p.z
   g.lineTo(c*dx+d*dz,c*dz-d*dx)
  }
  // 共享中墙的并行车道在此比例下仅隔半像素，笔触各收一道纸白。
  const w=t.course.width*2*scale-3.4
  stroke(edge,w+4);stroke(fade,w)
  g.setLineDash([4,6]);stroke(edge,1);g.setLineDash([])
  if(a.freeDrive&&dir>0){
   for(const b of t.turns){
    if(b.exitMark<a.s-25||b.entryMark>a.s+horizon)continue
    flag(b.entryMark,red);flag(b.exitMark,sea)
    if(b.pin)for(const dist of [39,75,111]){
     const s=b.e+dist
     if(s>a.s+horizon-8)break
     const q=t.sample(s),dx=q.x-p.x,dz=q.z-p.z
     const x=c*dx+d*dz,y=c*dz-d*dx
     g.save();g.globalAlpha=clamp((92-Math.hypot(x,y+39))/24)*clamp((b.exitMark-a.s+25)/18)
     g.translate(x,y);g.rotate(q.heading-angle)
     g.beginPath();g.moveTo(-3,2);g.lineTo(0,-2);g.lineTo(3,2);stroke(paper,1.7)
     g.restore()
    }
   }
  }
  function flag(s,color){
   if(s<a.s-25||s>a.s+horizon)return
   const q=t.sample(s),dx=q.x-p.x,dz=q.z-p.z
   const x=c*dx+d*dz,y=c*dz-d*dx
   const nx=(c*q.right+d*q.sin)*(w-1)/(2*scale),ny=(c*q.sin-d*q.right)*(w-1)/(2*scale)
   g.save();g.globalAlpha=clamp((92-Math.hypot(x,y+39))/24)*clamp((s-a.s+25)/18)
   line(x-nx,y-ny,x+nx,y+ny,paper,5.8)
   line(x-nx,y-ny,x+nx,y+ny,color,3.6)
   g.restore()
  }
  // 淡金轨迹只外推此刻的速度与转弯速度，松方向或补刹时可看到走线变化。
  if(a.freeDrive&&a.v>8&&!a.air&&!a.rubbing){
   const extent=Math.min(1.05,62/a.v),rate=a.arcRate||0
   let x=0,y=0
   for(let j=1;j<=14;j++){
    const u=(j-.5)/14,da=rate*extent*u
    const nx=x+sin(da)*a.v*extent*scale/14,ny=y-cos(da)*a.v*extent*scale/14
    line(x,y,nx,ny,'#ffe3a2',3.25-2.6*u)
    x=nx;y=ny
   }
   circle(x,y,2.15,'#ffe3a2')
  }
  marker(0,0,0,1)
  g.restore()
 }
 function dial(a){
  const x=width-134,y=height-116,v=round(abs(a.v)*3.6)
  wash(x,y,159,143,'#f6f6ece2')
  const theta=i=>PI*(1.5+1.45*(i-.5))
  g.save();g.translate(x,y+3)
  for(let i=0;i<4;i++){
   g.beginPath();g.arc(0,0,92+i*.69,theta(i*.004+.03),theta(.98-i*.005));stroke(i?'#2441416a':ink,i?1.07:1.69)
  }
  for(let j=0;j<=45;j++){
   const v=theta(.03+.95*j/45),u=cos(v),b=sin(v),r=j%5===0?76:84
   line(89*u,89*b,r*u,r*b,j>30?red:soft,j%5===0?2.3:1)
   if(j%5===0)text(j*10,103*u,103*b,13,'Din',j>30?red:soft,'center')
  }
  // 外圈指针沿表弧走，不从大字读数上横穿。
  const h=theta(.03+.95*clamp(v/450))
  g.save();g.rotate(h)
  g.fillStyle=red;g.beginPath();g.moveTo(96,0);g.lineTo(63,4.3);g.lineTo(63,-4.3);g.fill()
  g.restore()
  text(v,0,0,64,'Din',ink,'center',650)
  text('KM/H',0,42,15,'Din',soft,'center')
  text(a.v<-.05?'R':a.v<.12?'N':'D '+(a.gear||1),0,65,18,'Din',red,'center')
  g.restore()
 }
 function charge(a){
  const cx=width*.5,cy=height-58
  wash(cx,cy,328,77,'#f8f8efc6')
  g.save();g.translate(cx+(a.inkLow||a.dryCue?sin((a.inkLow||a.dryCue)*110)*4:0),cy)
  const remaining=a.surgeSpan?a.surge/a.surgeSpan*(a.surgeSpent||100)/100:0
  const fill=(x,l,y,h,c)=>{
   if(l<=.3)return
   g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y-.48);g.lineTo(x+l-1.3,y+h*.47)
   g.lineTo(x+l-2.4,y+h);g.lineTo(x-2,y+h-.1);g.lineTo(x-.38,y+2.94);g.fill()
  }
  for(let j=0;j<2;j++){
   const x=-163+166*j
   fill(x,159,0,12,'#87989487')
   const u=clamp(a.nitro/50-j),v=clamp(remaining*2-j)
   if(a.surge)fill(x,v*159,0,12,a.surgeTier===2?'#c84729':'#2b847e')
   fill(x,u*159,0,a.surge?4:12,a.dryCue||a.inkLow?red:ink)
  }
  text('SHIFT',-165,-14,15,'Din',ink)
  text(Math.floor(a.nitro)+'%',162,-15,18,'Din',ink,'right')
  if(a.surge)text((a.splashNitro?'泼墨':'氮气')+'  '+a.surge.toFixed(1)+' s',0,-15,15,'Song',a.surgeTier===2?red:sea,'center')
  else if(a.nitro>=50)text(a.nitro>=100?'大满':'小满',0,-18,24,'Brush',a.nitro>=100?red:sea,'center')
  g.restore()
 }
 function arrow(b,x,y,scale,color){
  g.save();g.translate(x,y);g.scale(b.side*scale,scale)
  // 箭头沿实际弯角转向，方弯折角更短，回头弯显示下行出口。
  const angle=clamp(abs(b.deg),30,180)*PI/180,r=b.pin?11:b.kind==='square'?6:16
  const start=b.pin?-10:angle>2.6?-6:r-16,tail=b.pin?17:angle>2.6?13:26-r
  const tx=-13+r*(1-cos(angle))+tail*sin(angle),ty=start-r*sin(angle)-tail*cos(angle)
  g.beginPath();g.moveTo(-13,20);g.lineTo(-13,start)
  g.arc(-13+r,start,r,PI,PI+angle)
  g.lineTo(tx,ty);stroke(color,5.6)
  g.translate(tx,ty);g.rotate(angle)
  g.beginPath();g.moveTo(-10,4);g.lineTo(0,-13);g.lineTo(10,4)
  g.fillStyle=color;g.fill();g.restore()
 }
 function direction(b,s,v,free){
  const x=width*.5,y=69
  // 把导航读数对准实测旗位，用短暂的朱红 / 青绿墨字替换数字，不在车道中央叠字。
  const start=free?b.entryMark:b.s,end=free?b.exitMark:b.e
  const linger=clamp(.15*v,7,12)
  const onBend=s>start+(free?linger:0),target=onBend?end:start
  const distance=target-s,inkCue=free&&distance<=clamp(.205*v,6,19)&&distance>=-linger
  const pin=free&&b.pin,color=onBend&&free?pin&&!inkCue?ink:sea:red
  wash(x,y,pin?202:172,78,'#f8f8eee3')
  arrow(b,x-68,y+3,1,color)
  text(pad(b.n)+'   '+(b.side>0?'右':'左')+turnKind(b)+'  '+abs(b.deg)+'°',x-22,y-16,16,'Song',ink)
  if(inkCue){
   text(pin?(onBend?'松 键':'深 刹'):(onBend?'收 漂':'起 漂'),x+31,y+16,33,'Brush',color,'center')
  }else if(distance<0){
   text('出弯',x+30,y+16,20,'Song',sea,'center')
  }else{
   text(Math.ceil(distance)+' m',x-22,y+14,31,'Din',ink)
   const hint=pin?(onBend?'保持':brakeKeys(b)):onBend?'出弯':free&&b.tip?b.tip:'入弯'
   text(hint,x+(pin&&!onBend?100:82),y+15,15,'Song',pin||onBend?color:soft,'center')
  }
  // 连弯提前预告下一次换边。标记只用于提示，不回写车的物理状态。
  const next=t.turns[b.n]
  if(!onBend||!next||!next.pin&&next.s-b.e>110)return
  const alpha=clamp((max(87,v*(next.pin?3.1:2.56))-(next.pin?next.entryMark:next.s)+s)/17)
  if(!alpha)return
  g.save();g.globalAlpha=alpha
  wash(x+175,y,78,67,'#f8f8eecf')
  line(x+126,y-18,x+126,y+21,'#738c836e')
  arrow(next,x+154,y,.61,next.pin?red:sea)
  const follow=next.pin?'发卡':free&&next.side===b.side&&next.tip?next.tip:'接'+(next.side===1?'右':'左')
  text(follow,x+179,y,16,'Song',next.pin?red:sea)
  g.restore()
 }
 function showKey(x,y,w,name,active,color=ink){
  g.beginPath();g.roundRect(x,y,w,26,3)
  g.fillStyle=active?color:'#fffcf3c9';g.fill()
  stroke(active?color:'#415a5380',1.15)
  text(name,x+w*.5,y+13,16,name==='空格'?'Song':'Din',active?paper:soft,'center')
 }
 function guidance(a,input){
  const x=214,y=height-77
  wash(x+123,y-6,222,84,'#f9f9eed1')
  showKey(x,y,28,'A',input.turn<-.04)
  showKey(x+33,y,28,'S',input.brake,red)
  showKey(x+66,y,28,'D',input.turn>.04)
  showKey(x+101,y,59,'空格',input.drift,red)
  showKey(x+165,y,49,'Shift',input.nitro,sea)
  showKey(x+219,y,28,'X',input.coast,sea)
  if(a.driftTime>0){
   const good=a.driftTime>D.superAfter&&a.driftValid>.068&&!a.driftSpoiled
   text(a.driftTime.toFixed(2)+' s',x+1,y-26,29,'Din',good?red:ink)
   const action=a.flickLeft>0?'甩尾切弯':a.lineBrake?'直线侧滑':a.freeDrive&&a.brake?'减速漂移':
    a.sailSlip?'惯性漂移':input.coast&&a.liftLoad>.055?'收油切弯':a.slideDir>0?'右漂':'左漂'
   text(action,x+90,y-25,17,'Song',a.flickLeft>0?red:ink)
   text(round(abs(a.driftAngle)*180/PI)+'°',x+247,y-26,26,'Din',sea,'right')
  }
 }
 function prepare(r,trial){
  const b=t.turns[trial-1]||t.turns[0],legacy=!!r.p.legacy
  $('compare').setAttribute('aria-pressed',String(legacy))
  $('approach').textContent=(trial?'第 '+trial+' 弯':'首弯')+'   '+(b.side>0?'右':'左')+turnKind(b)+' '+abs(b.deg)+'°'
  $('brakeGuide').hidden=legacy
  $('pinBrake').hidden=legacy||!b.pin
  $('turnKey').textContent=b.side>0?'D':'A'
  $('method').textContent=legacy?'按住起漂，出弯松开':b.pin?'红标三键齐按，绿标全松':(b.tip?b.tip+'　':'')+'朱红起漂，青绿收漂'
  chartLarge.bends.forEach(({lx,ly},i)=>{
   const pin=mapPick.children[i]
   pin.style.left=lx/chartLarge.size*100+'%';pin.style.top=ly/chartLarge.size*100+'%'
   pin.classList.toggle('chosen',b.n===i+1)
   $('turns').children[i].classList.toggle('chosen',i+1===trial)
  })
 }
 function intro(trial,best){
  wash(55,96,319,220,'#faf9efed')
  wash(67,height-106,601,296,'#faf9efe8')
  line(45,45,79,45,red,2.6)
  text('墨 驰 山 河',91,45,15,'Song',ink)
  text('回锋',37,109,94,'Brush',ink)
  const km=(t.L/1000).toFixed(2)+' km'
  text(km+'  ·  '+t.turns.length+' 弯  ·  自动给油',46,178,16,'Song',soft)
  text('点弯号试跑',width-mapRight-chartLarge.size*.5,mapTop+chartLarge.size+31,15,'Song',soft,'center')
  if(best&&!trial)text('最佳    '+stamp(best),46,213,15,'Song',soft)
 }
 function hud(r,ready,trial,best,events,dt,clear=false){
  const a=r.me,s=max(0,a.s),turn=t.turns.find(b=>s<b.e)
  if(clear){age=0;prepare(r,trial)}
  g.clearRect(0,0,width,height)
  if(!ready)rush(g,a,width,height)
  chart(a,ready,turn)
  if(ready){intro(trial,best);return}
  wash(84,59,271,145,'#f8f8efde')
  line(35,35,35,101,red,3)
  text('回锋',47,51,42,'Brush',ink)
  text(r.p.legacy?'原版对照':'自由漂移',142,55,16,'Song',r.p.legacy?red:soft)
  text(stamp(a.done||r.t),48,95,33,'Din',ink)
  text((trial?'分段':'全程')+'    余 '+(max(0,t.L-s)/1000).toFixed(2)+' km',49,125,14,'Song',soft)
  dial(a);charge(a);near(a);guidance(a,r.liveInput||{})
  if(cos(a.velAngle)<-.34) {
   wash(width*.5,61,112,53)
   text('反向行驶',width*.5,61,19,'Song',red,'center')
  }else if(turn)direction(turn,s,a.v,a.freeDrive)
  for(const e of events){
   if(e.type!=='driveCue')continue
   const cue=(name,detail='',color=ink,time=.81)=>{
    headline=name;note=detail;age=time;ncolor=color
   }
   if(e.name==='onMiniBoost')cue('回锋小喷',e.meters?'行云   '+round(e.meters)+' m':'',sea)
   if(e.name==='onSuperMiniBoost')cue('超级小喷','行云   '+round(e.meters)+' m',red,D.superWindow)
   if(e.name==='onNitroActivate')cue(e.splash?'泼墨超级氮气':e.tier===2?'大满':'小满',e.tier===2?'朱砂':'飞白',e.tier===2?red:sea)
   if(e.name==='onNitroLow')cue('墨量不足','',red,.49)
  }
  if(age>0){
   const x=width*.713,y=height*.67
   g.save();g.globalAlpha=clamp(age*5)
   wash(x,y,144,69,'#f8f7edd3')
   text(headline,x,y-6,31,'Brush',ncolor,'center')
   if(note)text(note,x,y+23,16,'Song',ink,'center')
   g.restore()
   age=max(0,age-dt)
  }
 }
 return hud
}
