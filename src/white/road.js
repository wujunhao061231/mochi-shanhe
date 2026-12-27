import * as T from 'three'
import {rng} from '../data.js'
import {roadMargin,dividerSpans} from './landmark.js'
const {sin,cos,abs}=Math
const red=0xbc3b29,shale=0x465758,chalk=0xf9f8f1,pine=0x23645f
const mainHalf=11 // 主路保留 22 米，两旁色差只作提示，路肩和主路同高、同抓地。
const pt=(p,d=0,h=0,k=0)=>[p.x+p.right*d+p.sin*k,p.y+h+p.bank*d,p.z+p.sin*d-p.right*k]
function batch(){
 const vertices=[],tints=[],indices=[],c=new T.Color()
 function vert(p,t){
  vertices.push(...p)
  c.set(t);tints.push(c.r,c.g,c.b)
 }
 function quad(a,b,d,e,t,u=t,v=u,w=t){
  const n=vertices.length/3
  vert(a,t);vert(b,u);vert(d,v);vert(e,w)
  indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 function box(p,x,y,z,w,h,l,top,face=0xb3bdb8,edge=0x99a6a4){
  const x0=x-w/2,x1=x+w/2,z0=z-l/2,z1=z+l/2,y1=y+h
  const a=pt(p,x0,y,z0),b=pt(p,x1,y,z0),d=pt(p,x1,y,z1),e=pt(p,x0,y,z1)
  const A=pt(p,x0,y1,z0),B=pt(p,x1,y1,z0),D=pt(p,x1,y1,z1),E=pt(p,x0,y1,z1)
  quad(A,B,D,E,top);quad(a,b,B,A,face);quad(d,e,E,D,edge)
  quad(a,A,E,e,edge);quad(b,d,D,B,edge);quad(a,b,d,e,edge)
 }
 function mesh(group,opacity=1){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new T.Float32BufferAttribute(tints,3));g.setIndex(indices)
  g.computeBoundingSphere()
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:opacity<1,opacity,depthWrite:opacity>=1})
  const m=new T.Mesh(g,mat)
  group.add(m);return m
 }
 return {quad,box,mesh}
}
// 保留真实米数。路面每块宣石都用同一个展开坐标系，纹理与牙石沿里程推进。
function stone(w){
 const n=1024,c=document.createElement('canvas')
 c.width=c.height=n
 const g=c.getContext('2d'),img=g.createImageData(n,n)
 let seed=31198
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++){
  const x=k*Math.PI*2/n,y=j*Math.PI*2/n
  const v=225+(rand()-.5)*20+Math.sin(y*3+x*2)*2.14+sin(5*x-3*y)*1.61+sin(x*15+sin(y*3))*1.21+cos(9*y+6*x)*1.22+sin(17*x-y*3)*.94
  img.data[i++]=v;img.data[i++]=v-.6;img.data[i++]=v-10.4;img.data[i++]=255
 }
 g.putImageData(img,0,0)
 for(let i=0;i<9100;i++){
  g.fillStyle=i%2?'rgba(255,250,225,.31)':'rgba(103,104,90,.12)'
  g.fillRect(rand()*n,rand()*n,rand()*1.1+.1,1+rand()**3*26)
 }
 const unit=n/(2*(w-.5)),tile=n/Math.round(2*(w-.5)/3.6)
 for(let i=0;i<Math.round(n/tile);i++){
  const a=i*tile
  const grad=g.createLinearGradient(a,0,a+tile,0)
  grad.addColorStop(0,'#65706817');grad.addColorStop(.07,'#70757002')
  grad.addColorStop(.89,'#70757002');grad.addColorStop(1,'#fcfaf01a')
  g.fillStyle=grad;g.fillRect(a,0,tile,n)
  g.fillStyle='#51615747';g.fillRect(a,0,1,n)
  for(let j=0;j<4;j++){
   const y=(j+(i%2)*.5)*n/4
   g.fillStyle='#45575450';g.fillRect(a,y,tile,1)
   g.fillStyle='#fffff480';g.fillRect(a,y+1,tile,1.65)
   g.fillStyle='rgba(90,110,99,'+(rand()*.062)+')';g.fillRect(a,y,tile,n/4)
  }
 }
 for(const d of [1,-1]){
  g.save()
  g.translate(d===1?0:n,0);g.scale(d,1)
  const shoulder=(w-.5-mainHalf)*unit
  if(shoulder>0){
   // 沿石理干扫一层淡墨。分界细线也在同一张纹理上，远处不闪烁。
   const tint=g.createLinearGradient(0,0,shoulder,0)
   tint.addColorStop(0,'#3b575987');tint.addColorStop(.61,'#4860635f')
   tint.addColorStop(.965,'#4458584f');tint.addColorStop(1,'#314e4e6e')
   g.fillStyle=tint;g.fillRect(0,0,shoulder,n)
   for(let j=0;j<560;j++){
    const x=rand()*shoulder,y=rand()*n,l=9+rand()**2*356
    g.fillStyle=rand()<.4?'#edf5e712':'#213b3b0c'
    g.fillRect(x,y,.4+rand()*1.32,l);g.fillRect(x,y-n,1,l)
   }
   g.fillStyle='#fffdf2cc';g.fillRect(shoulder,0,unit*.129,n)
   g.fillStyle='#22383440';g.fillRect(shoulder+unit*.19,0,unit*.043,n)
  }
  const a=g.createLinearGradient(0,0,3.1*unit,0)
  a.addColorStop(0,'#1b302f87');a.addColorStop(.09,'#233c3a3c');a.addColorStop(.29,'#394e4e11');a.addColorStop(1,'#233c3a00')
  g.fillStyle=a;g.fillRect(0,0,3.1*unit,n);g.restore()
 }
 const tex=new T.CanvasTexture(c)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}
function ground(t,scene){
 const w=t.course.width,g=new T.BufferGeometry(),v=[],uv=[],ix=[],tint=[]
 const num=Math.ceil(t.L/1.65),tiles=Math.round(t.L/24)
 for(let i=0;i<=num;i++){
  const s=i*t.L/num,p=t.sample(s)
  const light=.977+.054*cos(p.heading+.71)+.056*sin(s*.034)+.022*cos(s*.157)
  for(let d of [-1,1]){
   v.push(...pt(p,(w-.5)*d,0))
   uv.push((d+1)/2,tiles*i/num)
   tint.push(light,light,.995*light)
  }
  const a=2*i
  if(i)ix.push(a-2,a-1,a,a,a-1,a+1)
 }
 for(const [name,list,n] of [['position',v,3],['uv',uv,2],['color',tint,3]])g.setAttribute(name,new T.Float32BufferAttribute(list,n))
 g.setIndex(ix)
 scene.add(new T.Mesh(g,new T.MeshBasicMaterial({map:stone(w),vertexColors:true,side:T.DoubleSide})))
}
// 同一块顶面横跨两股边线，沿实际法向内收包角。最紧的墙头弧半径仅 40cm，
// 不能把两条 34cm 厚的常规护栏背靠背复制，否则会在鼻尖穿插。
function dividers(t,scene,walls){
 if(!walls.length)return
 const b=batch(),w=t.course.width
 for(const {a,start,side:d} of walls){
  const mid=(a.s+a.e)*.5,half=(a.e-a.s)*.5,len=mid-start
  // 纵向按实长采样，墙头加密，转角处的顶面与两立面共点。
  const slices=[0]
  while(slices[slices.length-1]<len){
   const x=slices[slices.length-1]
   slices.push(Math.min(len,x+(x<half+5?.5:1.5)))
  }
  function section(u){
   const h=.58+.33*Math.min(1,(len-u)/8)+.18*Math.min(1,Math.max(0,(half+8-u)/6))
   const strip=p=>[[0,.03],[0,h*.17],[.017,h*.24],[.017,h*.71],
    [0,h*.75],[0,h*.82],[.015,h*.91],[.072,h]].map(([x,y])=>pt(p,d*(w+x),y))
   return [strip(t.sample(mid-u)),strip(t.sample(mid+u))]
  }
  let prev=section(0)
  for(let j=1;j<slices.length;j++){
   const u=slices[j],cur=section(u),nose=u<=half+2
   const base=nose?0x932f20:0x214144,top=nose?0xe75531:0x476660
   const paints=[[0x192e30],[0x53605b],[base,top],[0x563c2c],
    [nose?0xffe6a3:0xddb961],[0x2c4342],[0x9caa98,0xece6cd]]
   for(let i=0;i<2;i++){
    const p=prev[i],q=cur[i]
    for(let k=0;k<paints.length;k++)
     b.quad(p[k],p[k+1],q[k+1],q[k],...paints[k])
   }
   const colour=nose?0xffd480:j%4===0?0xcccebb:0xe5e6d5
   b.quad(prev[0][7],prev[1][7],cur[1][7],cur[0][7],colour)
   prev=cur
  }
  for(let k=0;k<7;k++)b.quad(prev[0][k],prev[1][k],prev[1][k+1],prev[0][k+1],0x425855)
  // 嵌金短笔越近弯头越密。墙身上的前向箭头在透视中会与外侧弯向标相反。
  for(const i of [7,13,21,32,46,63,83]){
   if(i>len-half-15)continue
   for(const s of [a.s-i,a.e+i]){
    const p=t.sample(s),v=(y,z)=>pt(p,d*(w+.004),y,z)
    for(const k of [-.87,0,.87])
     b.quad(v(.268,k-.48),v(.268,k+.03),v(.637,k+.48),v(.637,k+.13),i<25?0xffcf66:0xf5e5af)
   }
  }
 }
 b.mesh(scene)
}
function rim(t,scene,walls){
 const w=t.course.width
 let b=batch(),l=Math.ceil(t.L/2)
 for(let i=0;i<l;i++){
  const s=t.L*i/l,p=t.sample(s),q=t.sample(t.L*(i+1)/l)
  const turn=abs(p.curve)>.0003
  for(const d of [-1,1]){
   const lip=.58,colour=(turn&&i%4>=2)?red:(turn?chalk:0x829693)
   const edge=(x,z,y,r,c,h=c)=>b.quad(pt(p,d*x,y),pt(p,d*z,r),pt(q,d*z,r),pt(q,d*x,y),c,h)
   edge(w-.72,w-.6,.006,.006,0xfbfdf7)
   edge(w-.55,w-.035,.009,.066,colour)
   edge(w-.035,w,.066,.05,0x2d403c)
   // 路肩连续铺设，只替换内侧立面。分隔墙端点通常不在普通两米网格上，
   // 对接处裁到同一站点，不能整段跳过，否则两墙之间会有小缝。
   const e=t.L*(i+1)/l
   const wall=walls.find(a=>a.side===d&&a.start<e&&a.end>s)
   if(!wall||s<wall.start||e>wall.end){
    const A=wall&&s>=wall.start?t.sample(wall.end):p,B=wall&&e<=wall.end?t.sample(wall.start):q
    const rail=(x,z,y,r,c,h=c)=>b.quad(pt(A,d*x,y),pt(A,d*z,r),pt(B,d*z,r),pt(B,d*x,y),c,h)
    rail(w,w,.05,lip,0x273838,0x485e5c)
    rail(w-.008,w-.008,.405,.448,turn&&p.curve*d<0?0xffc664:0x90a198)
    rail(w,w+.34,lip,lip,0xb9c1af)
    rail(w+.34,w+.34,lip,-.42,0x445755,0x263c3b)
   }
   if(i%5===0){
    if(!wall)b.box(p,d*(w+.17),lip,0,.31,.104,.47,0xebe9d3,turn?red:pine,shale)
    edge(w-1.15,w-.84,.011,.011,0xfaf8e7)
    // 路肩每十米一短笔，留白区和主路之间没有实体牙石。
    if(w-mainHalf>2)edge(mainHalf+.08,mainHalf+.29,.009,.009,0xf8f7e9)
   }
  }
  if(i%5===0)b.quad(pt(p,-.067,.013),pt(p,.067,.013),pt(q,.067,.013),pt(q,-.067,.013),0xf6f9e9)
  if(i%105===104||i===l-1){b.mesh(scene);b=batch()}
 }
}
function plate(turn,t){
 const flag=!turn
 const c=document.createElement('canvas')
 c.width=flag?224:512;c.height=flag?640:274
 const g=c.getContext('2d')
 g.fillStyle=flag?'#b13523':'#254541';g.fillRect(0,0,c.width,c.height)
 g.strokeStyle='#f5d5a1';g.lineWidth=4;g.strokeRect(7,7,c.width-14,c.height-14)
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fffae8'
 if(flag){
  g.font='176px Brush,serif'
  g.fillText('回',112,215);g.fillText('锋',112,423)
  g.beginPath();g.moveTo(112,530);g.lineTo(130,553);g.lineTo(112,576);g.lineTo(94,553);g.fill()
 }else{
  // 取来车方向局部坐标里的真实轮廓。紧接的换边、双顶点连画，第二弯只显示自己。
  const {n,deg,kind}=turn,next=t.turns[n]
  const linked=next?.kind===kind&&(kind==='double'||kind==='chicane')&&turn.run<80
  const p=t.sample(turn.s),end=linked?next:turn
  const local=s=>{
   const q=t.sample(s),x=q.x-p.x,z=q.z-p.z
   return [x*p.right+z*p.sin,z*p.right-x*p.sin]
  }
  const points=[[0,turn.r*.52]]
  for(let s=turn.s;s<end.e;s+=3)points.push(local(s))
  points.push(local(end.e))
  const xs=points.map(v=>v[0]),ys=points.map(v=>v[1])
  const l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...ys),b=Math.max(...ys)
  const scale=158/Math.max(r-l,b-a)
  g.save()
  g.translate(133-(r+l)*.5*scale,140-(a+b)*.5*scale)
  g.strokeStyle=g.fillStyle=kind==='hairpin'?'#ffb164':'#fff1cd'
  g.lineWidth=linked?22:26;g.lineJoin='round';g.lineCap='round'
  g.beginPath()
  for(const [x,y] of points)g.lineTo(x*scale,y*scale)
  g.stroke()
  const [x,y]=points[points.length-1]
  g.translate(x*scale,y*scale);g.rotate(t.sample(end.e).heading-p.heading-Math.PI/2)
  g.beginPath();g.moveTo(39,0);g.lineTo(-7,-31);g.lineTo(-7,31);g.closePath();g.fill()
  g.restore()
  g.fillStyle='#f5d5a1';g.font='80px Din,sans-serif';g.fillText(String(n).padStart(2,'0'),373,73)
  g.fillRect(263,117,219,3)
  g.fillStyle='#fff9e6';g.font='110px Din,sans-serif';g.fillText(Math.round(abs(deg))+'°',375,185,225)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return new T.MeshBasicMaterial({map:tex})
}
function panel(scene,p,x,y,z,material,w,h){
 const m=new T.Mesh(new T.PlaneGeometry(w,h),material)
 m.position.set(...pt(p,x,y,z))
 m.rotation.set(0,-p.heading,p.bank,'YXZ')
 scene.add(m)
}
function chevron(b,p,x,y,d,k,count){
 const w=3.02*k,h=1.11*k
 b.box(p,x,0,.079,.16,y+.29,.16,shale,shale,shale)
 b.box(p,x,y-h/2,0,w,h,.17,0xd99e57,red,0x313f3c)
 const v=(u,t)=>pt(p,x+d*u*k,y+t*k,-.091)
 for(const f of [-1,1])b.quad(v(-1.49,f*.54),v(1.49,f*.54),v(1.49,f*.49),v(-1.49,f*.49),0xfcd991)
 const l=count===3?.43:.61
 for(const r of count===3?[-.89,0,.89]:[-.64,.64])for(let e of [-1,1]){
  b.quad(v(r+l,0),v(r+.022,0),v(r-l,e*.416),v(r-l*.31,e*.416),chalk)
 }
}
// 所有朱、青笔迹共享一张飞白遮罩，按道路里程铺开，随弧线转弯。
function shoulderMarks(t,scene){
 const w=t.course.width,span=w-mainHalf
 if(span<2)return
 const c=document.createElement('canvas'),g=c.getContext('2d'),rand=rng(45467)
 c.width=192;c.height=768
 const ink=g.createLinearGradient(0,0,0,c.height)
 for(const [u,a] of [[0,0],[.14,.46],[.42,.99],[.55,1],[.79,.53],[1,0]])
  ink.addColorStop(u,'rgba(255,255,255,'+a+')')
 g.strokeStyle=ink;g.lineCap='round'
 for(let i=0;i<440;i++){
  const f=rand()-.5,x=95+f*164
  g.globalAlpha=.24+.61*rand()
  g.lineWidth=.7+rand()**2*5.7
  g.beginPath()
  g.moveTo(68+f*47,rand()*113)
  g.bezierCurveTo(x+17,253,x+18*f+9*rand(),421,x-13,768-rand()**3*300)
  g.stroke()
 }
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<175;i++){
  const x=rand()*164+14,y=rand()*670
  g.globalAlpha=.15+.75*rand();g.lineWidth=.25+rand()*1.74
  g.beginPath();g.moveTo(x,y);g.lineTo(x-6,y+25+rand()**2*221);g.stroke()
 }
 const map=new T.CanvasTexture(c),vertices=[],colors=[],uv=[],ix=[]
 map.anisotropy=8
 for(const turn of t.turns){
  const entry=turn.entryMark??turn.s,exit=turn.exitMark??(turn.e-12)
  for(const at of [entry,exit,(turn.s+turn.e)*.5]){
   const apex=at!==entry&&at!==exit,half=apex?Math.min(23,turn.len*.17):9
   const paint=new T.Color(apex?0xf8bb51:at===entry?0xbc3821:0x076e61)
   for(const d of apex?[turn.side]:[-1,1])for(let i=0;i<=24;i++){
    const p=t.sample(at-half+half*i/12),k=vertices.length/3
    for(const u of [0,1]){
     vertices.push(...pt(p,d*(mainHalf+.32+u*(span-1.5)),.017))
     colors.push(paint.r,paint.g,paint.b);uv.push(u,i/24)
    }
    if(i)ix.push(k-2,k-1,k,k,k-1,k+1)
   }
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,data,n] of [['position',vertices,3],['color',colors,3],['uv',uv,2]])
  geo.setAttribute(name,new T.Float32BufferAttribute(data,n))
 geo.setIndex(ix)
 const mat=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false})
 scene.add(new T.Mesh(geo,mat))
}
function markers(t,scene,walls){
 const b=batch(),pinFlags=batch(),w=t.course.width,room=roadMargin(t)
 const onWall=(s,d)=>walls.some(a=>a.side===d&&s>a.start-4&&s<a.end+4)
 // 标志底座置于实体墙外，牌面转向来车，并以完整宽度检查临近的其他弯。
 function board(s,d,width,a,preview=false){
  let side=-d
  if(onWall(s,side)){
   if(!preview)return
   side=d
  }
  const p=t.sample(s,side*(w+width/2+.43))
  if(room(p.x,p.z)<width/2)return
  const h=p.heading+side*a
  return {...p,heading:h,sin:sin(h),right:cos(h)}
 }
 for(const turn of t.turns){
  const {side:d,n,s,e,deg}=turn,entry=turn.entryMark??s,exit=turn.exitMark??(e-12)
  const p=t.sample(entry),length=e-s
  const prev=t.turns[(n+t.turns.length-2)%t.turns.length]
  const gap=n===1?entry:entry-(prev.exitMark??(prev.e-12))
  // 从单弯练习发车也要能在镜头中读完预告，短换边则留出旗杆前的间隔。
  const ahead=Math.max(14,Math.min(113,gap*.69,entry-turn.practice-53))
  const linked=gap<90
  const size=linked?4.52:6.4,pre=board(entry-ahead,d,size,.21,true)
  if(gap>28&&pre){
   const y=linked?3.43:3.27,h=size*.535
   for(const u of [-1,1])b.box(pre,u*size*.32,0,.06,.18,y,.18,shale,shale,shale)
   b.box(pre,0,y-h/2,0,size,h,.26,0xd3ae61,shale,0x334946)
   panel(scene,pre,0,y,-.14,plate(turn,t),size,h)
  }
  for(const u of [-1,1]){
   // 两侧旗杆与各自笔迹中心对齐，单独的金标留给弯心。
   if(onWall(entry,u))continue
   const x=u*(w+.43)
   b.box(p,x,0,0,.138,5.25,.141,shale,shale,shale)
   b.box(p,x,5.25,0,.24,.29,.24,0xf8d37d,0xd79747,0xc68436)
   b.box(p,x,1.31,0,.156,3.72,.17,chalk,chalk,chalk)
   b.box(p,x+.76*u,4.92,0,1.92,.098,.099,0xca8f42,shale,shale)
   const point=(k,h)=>pt(p,x+u*k,h,.04*sin(3*k+h))
   b.quad(point(0,4.89),point(1.49,4.89),point(1.49,1.68),point(0,1.68),red,0xc53625,0xd94b25,0xb53426)
   for(let y of [2.02,4.63])b.quad(pt(p,x+.12*u,y,-.081),pt(p,x+1.37*u,y,-.081),pt(p,x+1.37*u,y+.088,-.081),pt(p,x+.12*u,y+.088,-.081),0xfbd59c)
  }
  // 青旗给出出弯前的一处视距参照。标记只用于渲染，不向驾驶代码传方向或时机。
  const finish=t.sample(exit)
  const next=t.turns[n]
  for(const u of [-1,1]){
   // 下一面预告在 90 米内时，保留对侧高旗和本侧低旗，错开视线。
   if(onWall(exit,u))continue
   const x=u*(w+.51)
   if(next&&next.entryMark-exit<90&&u===-next.side){
    b.box(finish,x,0,0,.129,2.15,.14,shale,shale,shale)
    b.box(finish,x,2.08,0,.22,.23,.21,0xffd896,0xc69747,0x906437)
    b.box(finish,x+.72*u,1.06,0,1.4,.95,.07,0xf5c577,0x146862,0x1b6d62)
    continue
   }
   b.box(finish,x,0,0,.129,4.22,.14,shale,shale,shale)
   b.box(finish,x,4.16,0,.21,.29,.23,0xffe8a6,0xca9645,0x956633)
   b.box(finish,x+.72*u,3.92,0,1.68,.095,.1,0xc38d55,shale,shale)
   // 紧折返入口会直接望见出口。青旗只从出弯方向可见，避免起漂前误读收漂信号。
   const cloth=turn.pin?pinFlags:b
   const corner=(a,h,front=0)=>pt(finish,x+u*a,h,(turn.pin?0:.03*sin(h*3+a))-front)
   const flag=(a,b,c,d,...tint)=>u===1&&turn.pin?cloth.quad(d,c,b,a,...tint):cloth.quad(a,b,c,d,...tint)
   flag(corner(0,3.9),corner(1.42,3.9),corner(1.42,1.38),corner(0,1.21),0x0c645d,0x19746d,0x2b8b80,0x175951)
   flag(corner(.12,1.64,.035),corner(1.32,1.78,.035),corner(1.32,1.66,.035),corner(.12,1.52,.035),chalk)
  }
  // 急弯三道折箭，长弧两道。依据包角和外侧弧长控制重复密度。
  const first=turn.pin?s+length*.26:entry+12,last=turn.pin?e-length*.26:exit-11,sharp=turn.kind==='hairpin'||turn.kind==='square'||abs(deg)>125
  const gapM=sharp?29:turn.kind==='sweep'?43:34
  const cnt=turn.pin?3:Math.max(1,1+Math.round((last-first)/gapM))
  const scale=sharp?1.53:1.42
  for(let j=0;j<cnt;j++){
   const c=board(cnt===1?(first+last)/2:first+j*(last-first)/(cnt-1),d,3.02*scale,turn.pin?.68:sharp?.48:.37)
   if(c)chevron(b,c,0,1.85,d,scale,sharp?3:2)
  }
  // 两次相邻转向各自留一处金色弯心。靠内一侧只做低矮的金边和短柱。
  const centre=s+length*.5,span=Math.min(18,length*.16)
  if(!onWall(centre,d))for(let i=-1;i<=1;i++){
   const p=t.sample(centre+i*span*.33),x=d*(w+.38),h=i===0?1.41:.94
   b.box(p,x,0,0,.16,h+.82,.18,shale,shale,shale)
   b.box(p,x,.79,0,.41,h,.45,0xfde197,0xe4a047,0xfac569)
  }
  // 临近起漂区时边线上的记号逐渐密集，中央留给玩家选线。
  for(let i of [66,51,38,27,18,11]){
   if(i>ahead)continue
   const p=t.sample(entry-i),x=d*(w-1.97)
   for(let j of [-1,1])b.quad(pt(p,x+.84*d,.022),pt(p,x+.24*d,.022),pt(p,x-.91*d,.022,2.27*j),pt(p,x-.31*d,.022,2.27*j),red)
  }
 }
 const emblem=plate()
 for(let d of [-1,1]){
  if(onWall(0,d))continue
  const p=t.sample(0),x=d*(w+.39)
  b.box(p,x,0,0,.3,4.59,.34,shale,shale,shale)
  b.box(p,x,4.57,0,.58,.33,.66,chalk,red,shale)
  for(let j=0;j<6;j++)for(let i=0;i<2;i++)
   b.box(p,x+d*(.39+i*.43),1.98+j*.43,0,.43,.43,.147,(i+j)%2?chalk:shale,(i+j)%2?chalk:shale)
  for(let s of [25,64]){
   if(onWall(s,d))continue
   const p=t.sample(s),u=d*(w+1.11)
   b.box(p,u,0,0,.14,7.45,.14,pine,shale,shale)
   b.box(p,u+.82*d,7.25,0,2.46,.139,.18,shale,shale,shale)
   panel(scene,p,u+d*.992,4.48,-.056,emblem,1.87,5.37)
  }
 }
 const wi=(w-.67)*2/38
 for(let k of [-.5,.5])for(let j=0;j<38;j++){
  const colour=(k+(j+.5))%2?0x394a46:chalk
  b.box(t.sample(k*wi),wi*(j-18.5),.002,0,wi,.015,wi,colour,colour)
 }
 b.mesh(scene)
 if(walls.length)pinFlags.mesh(scene).material.side=T.FrontSide
}
export function raceway(t,scene){
 const walls=dividerSpans(t)
 ground(t,scene)
 rim(t,scene,walls)
 dividers(t,scene,walls)
 shoulderMarks(t,scene)
 markers(t,scene,walls)
 return ()=>{}
}
