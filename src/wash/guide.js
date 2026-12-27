import {rng,clamp,smooth,mod} from '../data.js'
import {viewfinder} from '../sightline.js'
import {plate,put,spot,pen,arcPen} from './nib.js'

const {PI,sin,cos,abs,round,max,min,floor,ceil}=Math
const TAU=PI*2
const ochre='#edcc88',jade='#9fe3c5',ivory='#fff6dc'
// The dark fade that helps the other instruments read must not build up
// behind the window. Lift just the fade before any race art is applied.
export function liftWash(g,h){
 const light=plate('near-lift',332,332,c=>{
  let dye=c.createRadialGradient(0,0,0,0,0,165)
  dye.addColorStop(0,'#000000d6');dye.addColorStop(.52,'#000000cf')
  dye.addColorStop(.76,'#00000067');dye.addColorStop(1,'#00000000')
  c.fillStyle=dye;c.fillRect(-166,-166,332,332)
 },1)
 g.save()
 g.globalCompositeOperation='destination-out'
 put(g,light,135,h-133,332,332)
 g.restore()
}
function pool(){
 return plate('near-wash',246,246,g=>{
  const R=rng(2331)
  const ink=g.createRadialGradient(0,8,2,0,0,106)
  ink.addColorStop(0,'#1231322d')
  ink.addColorStop(.68,'#17323a26')
  ink.addColorStop(.904,'#1f4e482c')
  ink.addColorStop(1,'#10342f00')
  g.fillStyle=ink;g.fillRect(-109,-109,218,218)
  // A single tide line with broken gold fragments, dry and thin in
  // the upper right. Most of the centre is unpainted.
  for(let j=0;j<740;j++){
   let t=TAU*R(),d=101-15*R()**2
   spot(g,d*cos(t),d*sin(t),.48+R()**3*6.9,R()>.373?'#0a24250a':'#dbdeb70d',t+1.57,.084+.38*R())
  }
  for(let j=0;j<432;j++){
   const t=TAU*R(),d=98*Math.sqrt(R())
   spot(g,d*cos(t),d*sin(t),.22+.883*R(),R()>.51?'#fbe8af1d':'#0d1a1d1d',-.296,.374)
  }
 },2)
}
function rim(){
 return plate('near-rim',246,246,g=>{
  const R=rng(16791)
  function lap(a,z,r,w,colour,c=0,tilt=0,hairs=6){
   let pts=[]
   for(let i=0;i<=87;i++){
    let u=i/87,x=a+u*(z-a),d=r+sin(x*3.06+c)*.593+.84*sin(2*x+c)+.259*cos(x*17)+.3*R()+tilt*(u-.5)
    let size=w*(.027+.958*sin(PI*u**.597))*(.84+.231*R())
    pts.push([d*cos(x),d*sin(x),.085+size])
   }
   pen(g,pts,colour,1964+c,hairs,.819,1.264)
  }
  lap(1.213,4.978,101,12.42,'#16353961',3,-7,12)
  lap(3.716,.334,101,8.7,'#0f252a9f',5,8)
  lap(1.944,4.806,102.1,7.73,'#142b30c2',2,2)
  lap(4.978,7.621,100.4,4.86,'#13292bb9',1,1)
  lap(.729,-1.405,102.62,3.17,'#1c3736b7',4,5)
  lap(3.693,2.173,106.9,4.739,'#153f42c1',2,6,5)
  lap(4.929,3.944,99.6,2.89,'#91dbc5bc',1,-1.6,2)
  lap(2.413,3.793,98.8,2.32,'#a4d4bfba',2,-1,4)
  lap(2.672,.238,100.75,2.532,'#fbe6bce0',1,4,4)
  lap(-1.406,.396,100.75,1.62,'#faebc5e3',2,-1.6,2)
  lap(2.031,4.797,102.38,1.563,'#f1d395ea',3,-3,4)
  arcPen(g,0,0,95.689,3.137,3.925,'#f9dea4b2',1.376)
  arcPen(g,0,0,97.4,.222,1.664,'#bbe4c9b5',1.193)
  for(let i=0;i<188;i++){
   let a=R()>.33?2.629+R()*1.467:1.81+R()*.66,r=101+R()**1.634*19
   let sz=.17+R()**3*2.37
   let gold=R()<.33
   spot(g,r*cos(a),r*sin(a),gold?.67*sz:sz,gold?'#ffe1a1d1':'#102527b6',a+1.027,.331+R()*.473)
  }
  // Bamboo at a moon gate: accents run across the outermost fibres
  // so the silhouette of the road stays clear even in a hairpin.
  const hair=(p,c,w=4)=>pen(g,p,c,1171+w,w,.941,1)
  hair([[-45,100,.269],[-75,80,2.138],[-92,61,1.548],[-103,49,.519],[-117,21,.059]],'#0b201f')
  hair([[-79,75,1.53],[-82,56,1.03],[-89,46,.696],[-93,29,.141]],'#152e2b')
  hair([[-110,38,.09],[-106,48,1.071],[-100,53,.69],[-78,69,.13]],'#ebcf93ce',2)
  const leaves=[
   [-81,70,-96,69,-113,79,5.347],[-93,60,-107,59,-117,66,5.761],
   [-102,49,-113,38,-117,26,5.648],[-95,54,-92,43,-97,30,6.44],
   [-89,62,-86,54,-91,39,3.028],[-85,52,-79,43,-79,34,3.91],
   [-69,84,-87,77,-101,83,3.29],[-74,81,-72,69,-76,62,4.289],
   [-96,60,-106,51,-118,50,4.02],[-57,93,-69,88,-86,91,2.701]
  ]
  for(let [i,[x,y,m,n,u,v,w]] of leaves.entries()){
   hair([[x,y,.33],[m,n,w+.94],[u,v,.071]],'#0c2425f5',6)
   hair([[x,y,.46],[m,n,w*.549],[u,v,.061]],['#56817acb','#87b39dba','#233f3d','#48776e'][i%4],2)
   hair([[x,y,.12],[m,n,.696],[u*.986+m*.014,v*.986+n*.014,.049]],i%3?'#f9dd9cde':'#daf5dccc',1)
  }
 },3)
}
function kite(){
 return plate('near-kite',57,57,g=>{
  // Two folded vanes, tied with one line of pale gold.
  g.lineJoin='round'
  g.beginPath();g.moveTo(0,-16.74)
  g.bezierCurveTo(2.72,-7.114,7.23,1.951,11.086,11.52)
  g.quadraticCurveTo(5.847,10.289,0,6.21)
  g.quadraticCurveTo(-6.631,10.731,-10.91,11.79)
  g.quadraticCurveTo(-3.688,-5.78,0,-16.74)
  g.closePath()
  g.strokeStyle='#0a2226';g.lineWidth=5.642;g.stroke()
  g.strokeStyle='#fff3ce';g.lineWidth=2.716;g.stroke()
  g.fillStyle='#ff4f20';g.fill()
  g.beginPath();g.moveTo(.1,-16.5);g.quadraticCurveTo(3.29,-5.877,11.1,11.49);g.lineTo(0,6.31)
  g.fillStyle='#c82919';g.fill()
  pen(g,[[.033,-15.51,.297],[-.156,-4.332,1.11],[0,5.45,.684]],'#ffd081',1371,2)
  pen(g,[[-1.376,-9.061,.249],[-5.68,2.485,1.126],[-9.34,9.419,.11]],'#fff4c7',1711,2)
  pen(g,[[5.134,.1,.093],[4.883,5.141,1.381],[9.666,10.89,.143]],'#902413',7411,2)
  spot(g,0,1.8,2.36,'#94261a',.73,.91)
  spot(g,0,1.67,1.559,'#ffedac',.12,.96)
 },3)
}
// Reuse a scratch band. All four strokes of a ribbon are projected
// from its actual, asymmetric road edges, including the turn-in apron.
function ribbon(){
 const strip=Array.from({length:687},()=>({l:{},r:{},c:{}}))
 function fibres(g,count){
  // Deckle lines vary very slowly with position, lit along either bank.
  // No frame-random snow or moving streak at the end of a segment.
  for(let k=0;k<4;k++){
   const bias=[.113,.175,.774,.875][k]
   g.beginPath()
   for(let j=0;j<count;j++){
    const {l,r,grain}=strip[j]
    let u=bias+.017*sin(grain*.81+k)+.009*cos(grain*1.39)
    g.lineTo(l.x+u*(r.x-l.x),l.y+u*(r.y-l.y))
   }
   g.lineWidth=k===1?1.52:.785
   g.strokeStyle=k===1?'#84572f32':k%2?'#11313130':'#fffcdfa9'
   g.stroke()
  }
 }
 return (g,t,scope,f,colour,opacity)=>{
  const rows=f?f.rows:t.rows,lane=f?f.id:0,n=rows.length
  const scale=f?f.scale:1,spacing=scale*t.step
  const pos=f?-scope.distance(f.s)/t.step:scope.station/t.step
  let start=floor(pos-206/spacing),end=ceil(pos+405/spacing)
  if(f){start=max(0,start);end=min(n-1,end)}
  if(end<=start)return
  const stride=Math.max(1,round(4.083/spacing))
  let count=0
  function add(row,edge){
   const a=strip[count++]
   const dx=cos(row.heading),dz=sin(row.heading)
   const x=row.x,z=row.z,l=edge.left+.26,r=edge.rightEdge+.26
   a.grain=sin(x*.248)+cos(z*.11)
   scope.project(x-dx*l,z-dz*l,a.l)
   scope.project(x+dx*r,z+dz*r,a.r)
   const middle=(r-l)*.5
   scope.project(x+dx*middle,z+dz*middle,a.c)
  }
  function finish(gap){
   if(count<2){count=0;return}
   g.globalAlpha=opacity
   g.beginPath()
   for(let j=0;j<count;j++)g.lineTo(strip[j].l.x,strip[j].l.y)
   for(let j=count-1;j>=0;j--)g.lineTo(strip[j].r.x,strip[j].r.y)
   g.closePath()
   g.fillStyle=gap?'#3e797a6c':colour;g.fill()
   if(gap){
    g.beginPath()
    for(let j=0;j<count;j++)g.lineTo(strip[j].c.x,strip[j].c.y)
    g.lineWidth=2.62;g.setLineDash([2,5])
    g.strokeStyle=ivory;g.stroke();g.setLineDash([])
   }else{
    g.beginPath()
    for(let key of ['l','r']){
     g.moveTo(strip[0][key].x,strip[0][key].y)
     for(let j=1;j<count;j++)g.lineTo(strip[j][key].x,strip[j][key].y)
    }
    g.strokeStyle='#091e22e5';g.lineWidth=3.26;g.stroke()
    g.lineWidth=lane?.923:1.123
    g.strokeStyle=lane?'#b2eedeb8':'#fff3cec9';g.stroke()
    fibres(g,count)
   }
   count=0
  }
  let gap
  for(let i=start;i<=end;i++){
   const k=f?i:mod(i,n),row=rows[k]
   const now=!!row.gap
   const seam=row.incoming||now!==gap
   if(seam&&count){
    add(row,row.incoming||row);finish(gap)
   }
   if(seam||i%stride===0||i===start||i===end)add(row,row)
   gap=now
  }
  finish(gap)
  g.globalAlpha=1
 }
}


// Minimal signposts on the surface, never across the racing view.
function point(g,scope,s,lane,col){
 const p=scope.along(s,0,lane)
 if(!p.visible||p.y>16)return
 const q=scope.along(s+3,0,lane)
 g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(q.x-p.x,p.y-q.y))
 g.beginPath();g.moveTo(-3.68,2.16);g.lineTo(.02,-1.696);g.lineTo(3.46,2.08)
 g.lineWidth=2.171;g.strokeStyle=col;g.stroke();g.restore()
}
export function navigation(t){
 const scope=viewfinder(t),road=ribbon()
 const under=pool(),over=rim(),player=kite()
 let recent=-2
 const rival={}
 // 真正的平面折返在小地图上只有一条墨线之隔。沿弯心落一笔朱砂，尖端指向出弯车道。
 function returnStroke(g,a){
  for(const turn of t.hairpins||[]){
   const left=turn.s-scope.station
   if(left>266||left< -90)continue
   g.save()
   g.globalAlpha=smooth(left,-90,-6)*(1-smooth(left,205,266))
   const head=scope.along(turn.e+12,0),neck=scope.along(turn.e+4,0)
   g.beginPath()
   for(let s=turn.s-25;s<turn.e+12;s+=2){
    const p=scope.along(s,0)
    g.lineTo(p.x,p.y)
   }
   g.lineTo(head.x,head.y)
   g.strokeStyle='#fff7db';g.lineWidth=5.1;g.stroke()
   g.strokeStyle='#bc4024';g.lineWidth=3.15;g.stroke()
   g.translate(head.x,head.y);g.rotate(Math.atan2(head.y-neck.y,head.x-neck.x))
   g.beginPath();g.moveTo(5.7,0);g.lineTo(-5,-4.89);g.lineTo(-3.57,0);g.lineTo(-5,4.89);g.closePath()
   g.lineWidth=1.53;g.strokeStyle='#fff7db';g.stroke();g.fillStyle='#bc4024';g.fill()
   g.restore()
  }
 }
 function rivalSpot(g,b,r){
  if(!b||b===r.me||b.done||b.out||b.scatter||abs(scope.distance(b.s))>461)return
  scope.along(b.s,b.x||0,b.route||0,rival)
  if(!rival.visible)return
  const aim=b.slot===r.me.lockSlot&&r.me.cool<=0
  const size=clamp(rival.k*4.67,2.534,4.16)*(aim?1.24:1)
  const col=b.isGhost?'#80ffdf':aim?'#f5c053':'#fff8db'
  spot(g,rival.x,rival.y,size+1.61,'#0e2329',-.567,.94)
  spot(g,rival.x,rival.y,size,col,-.567,.94)
  spot(g,rival.x,rival.y,size*.483,aim?'#6a3325':'#375e5e')
 }
 return (g,r,h,dt,seat)=>{
  const a=r.me
  let turn=scope.follow(a,dt,r.t<recent||r.t-recent>.29)
  recent=r.t
  g.save()
  g.translate(seat?106:135,h-(seat?107:133))
  if(seat)g.scale(.841,.841)
  put(g,under,0,0,246,246)
  g.save()
  g.lineJoin='round';g.lineCap='round'
  g.beginPath();g.arc(0,0,99,0,TAU);g.clip()
  const k=scope.lane
  road(g,t,scope,null,k?'#dfdcc5bb':'#f6e8cacc',k?.732:1)
  for(const f of t.forks){
   const d=scope.distance(f.s)
   if(d>435||d+f.ds<-293)continue
   road(g,t,scope,f,k===f.id?'#f4ce85eb':'#70c7b7e7',k&&k!==f.id?.691:1)
   if(!k&&d>-18&&d<275){
    point(g,scope,f.s+15/f.scale,f.id,'#114648')
    point(g,scope,f.s+26/f.scale,f.id,'#185053')
   }
  }
  if(t.hairpins)returnStroke(g,a)
  for(let i=1;i<r.actors.length;i++)rivalSpot(g,r.actors[i],r)
  if(r.ghost)rivalSpot(g,r.ghost,r)
  g.save()
  g.translate(0,scope.base);g.rotate(turn)
  put(g,player,0,0,57,57)
  g.restore()
  g.restore()
  put(g,over,0,0,246,246)
  g.restore()
 }
}

