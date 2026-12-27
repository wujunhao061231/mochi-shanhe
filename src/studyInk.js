// 同一试跑路段可对照刚才一趟的走线。只保留上一张，不写入存档、车影或成绩。
let prior=null
const deep='#1a554f',red='#af3b20',old='#906330'
const W=612,H=122,L=30,R=W-12,M=H*.5
const back=w=>w.finished&&w.n===w.x.length
export function insertStudy(r){
 const {trial:q}=r,w=q.study
 if(!w||!back(w)||q.fault)return ''
 const key=r.map.id+'/'+q.z.record+'@'+q.z.s+'/'+q.z.e+'/'+r.p.assist
 if(!Object.hasOwn(w,'previous')){
  w.previous=prior?.key===key?prior.w:null
  if(w.previous)w.previous.previous=null
  prior={key,w}
 }
 const tag=(c,v)=>'<span class="mark-'+c+'">'+v+'</span>'
 return '<section class="study"><div class="study-top"><h3>走线</h3>'+tag('now','本次')+tag('drift','漂移')+
  (w.previous?tag('old','上次'):'')+
  '<output></output></div><canvas width="1530" height="305" tabindex="0" role="slider" aria-label="沿走线查看车速与横移" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></canvas></section>'
}
function rule(g,x,y,h,ink,weight=1){
 g.beginPath();g.moveTo(x,y);g.lineTo(x,h);g.strokeStyle=ink;g.lineWidth=weight;g.stroke()
}
function dot(g,x,y,t,col){
 g.beginPath();g.arc(x,y,t,0,Math.PI*2);g.fillStyle=col;g.fill()
}
export function paintStudy(r){
 const paper=document.querySelector('.try-page .study')
 if(!paper)return
 const d=r.trial.study,oldLine=d.previous
 const canvas=paper.querySelector('canvas'),out=paper.querySelector('output')
 const {n}=d,max=n-1
 const size=Math.max(10,...d.left,...d.right)
 const X=i=>L+(R-L)*i/max,Y=x=>M+x*(M-9.6)/size
 const buf=document.createElement('canvas')
 buf.width=canvas.width;buf.height=canvas.height
 const scale=buf.width/W,st=buf.getContext('2d')
 st.scale(scale,scale)
 st.lineCap='round'
 st.lineJoin='round'
 const travel=(f,last=max)=>{
  st.moveTo(X(0),Y(f(0)))
  for(let i=1;i<=last;i++)st.lineTo(X(i),Y(f(i)))
 }
 st.beginPath()
 travel(i=>-d.left[i])
 for(let i=max;i>=0;i--)st.lineTo(X(i),Y(d.right[i]))
 st.closePath()
 const wash=st.createLinearGradient(0,0,0,H)
 wash.addColorStop(0,'#59857a32');wash.addColorStop(.54,'#a1aa7412');wash.addColorStop(1,'#7a825d27')
 st.fillStyle=wash;st.fill()
 for(const side of [-1,1]){
  const edge=i=>side*(side<0?d.left[i]:d.right[i])
  for(let k=0;k<4;k++){
   st.beginPath()
   travel(i=>edge(i)+.124*k*Math.sin(i*.384+side*7+k*6.6901))
   st.strokeStyle=k?'#60533239':'#72604192';st.lineWidth=k?.38:1.03;st.stroke()
  }
 }
 st.setLineDash([4.74,5.6]);st.beginPath()
 st.moveTo(L,M);st.lineTo(R,M);st.strokeStyle='#86673b76';st.lineWidth=.74;st.stroke()
 st.setLineDash([])
 st.fillStyle='#5f6750';st.font='600 14px Song,serif';st.textAlign='center';st.textBaseline='middle'
 st.fillText('左',11,.431*M);st.fillText('右',11,1.569*M)
 const trace=(w,ghost)=>{
  // 一侧重墨和几根断开的笔毫。深浅取决于正在移动的方向。
  if(ghost)st.setLineDash([4,3.4])
  for(let layer=0;layer<(ghost?1:3);layer++){
   let tone='',start=1
   for(let i=1;i<n;i++){
    const c=ghost?old:w.sign[i]?red:deep
    const cut=w.lane[i]!==w.lane[i-1]||Math.abs(w.x[i]-w.x[i-1])>size*.63
    if(c!==tone||cut||i-start>8){
     if(tone)st.stroke()
     tone=''
    }
    if(cut)continue
    if(!tone){
     tone=c;start=i
     const rib=.7+.3*Math.sin(.1574*i+.791)
     st.strokeStyle=c+(ghost?'a8':layer===0?'25':layer===2?'8b':'ff')
     st.lineWidth=ghost?1.8:layer===0?5:layer===2?.67:2.1+rib*(w.sign[i]?1.36:.7)
     st.beginPath();st.moveTo(X(i-1),Y(w.x[i-1])+(layer===2?rib*2.8:0))
    }
    st.lineTo(X(i),Y(w.x[i])+(layer===2?1.5+1.18*Math.sin(i*.143):0))
   }
   if(tone)st.stroke()
  }
  if(ghost)st.setLineDash([])
 }
 if(oldLine)trace(oldLine,true)
 trace(d,false)
 for(const i of [0,max]){
  const c=d.sign[i]?red:deep
  dot(st,X(i),Y(d.x[i]),4.24,c)
  dot(st,X(i),Y(d.x[i]),2.16,i?c:'#f4e7ce')
 }
 // 触栏处加两笔赭色短划。事故多时合并紧邻的笔迹，留住走线。
 let last=-11
 for(let i=1;i<max;i++){
  if(!d.hits[i]||i-last<5)continue
  last=i
  const x=X(i),y=Y(d.x[i])
  for(const j of [-1,1]){
   st.beginPath();st.moveTo(x-j*4,y-4);st.lineTo(x+j*4.75,y+3.98)
   st.strokeStyle='#fcf2dc';st.lineWidth=3.68;st.stroke()
   st.strokeStyle='#8d401d';st.lineWidth=1.666;st.stroke()
  }
 }
 const g=canvas.getContext('2d')
 g.scale(scale,scale)
 let at=-1,selected=0
 function view(k){
  g.clearRect(0,0,W,H);g.drawImage(buf,0,0,W,H);at=k
  if(k<0){
   out.textContent=oldLine?'与上一趟对照':'沿线查看车速'
   return
  }
  selected=k
  const x=X(k),y=Y(d.x[k]),color=d.sign[k]?red:deep
  rule(g,x,2,H-2,'#4936198f',.99)
  if(oldLine){dot(g,x,Y(oldLine.x[k]),4,old);dot(g,x,Y(oldLine.x[k]),2.57,'#fff3d3')}
  dot(g,x,y,6.16,'#fff4d7');dot(g,x,y,4.2,color)
  const speed=Math.round(d.v[k])+' km/h',m=d.x[k],pos=Math.abs(m)<.05?'居中':(m<0?'左 ':'右 ')+Math.abs(m).toFixed(1)+' m'
  const time=d.hits[k]?'擦碰 '+d.stamp[k].toFixed(2)+' s':d.drift[k]?(d.sign[k]<0?'左漂 ':'右漂 ')+d.drift[k].toFixed(2)+' s':'用时 '+d.stamp[k].toFixed(2)+' s'
  out.textContent=[pos,speed,time].join('　')
  canvas.setAttribute('aria-valuenow',Math.round(k*100/max))
  canvas.setAttribute('aria-valuetext',out.textContent)
 }
 function pointer(e){
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)*W/rect.width
  const i=Math.max(0,Math.min(max,Math.round((x-L)*max/(R-L))))
  if(at!==i)view(i)
 }
 view(-1)
 canvas.onpointermove=canvas.onpointerdown=pointer
 canvas.onpointerleave=()=>{if(document.activeElement!==canvas)view(-1)}
 canvas.onfocus=()=>view(selected)
 canvas.onblur=()=>view(-1)
 canvas.onkeydown=e=>{
  const jump=e.shiftKey?15:1
  const i={ArrowLeft:selected-jump,ArrowRight:selected+jump,Home:0,End:max}[e.key]
  if(i==null)return
  e.preventDefault()
  view(Math.min(max,Math.max(0,i)))
 }
}
