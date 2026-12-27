import {canvas,texture,TAU,PI} from '../../util.js'
import {rng} from '../../data.js'
// Four runs, all drawn in the frame of a brush stroke. The atlas is
// shared by the sculpted pieces in the garage, the race and the replay.
let atlas
export function painting(){
 if(atlas)return atlas
 const g=canvas(2048),R=rng(697331)
 const ink='#112b52',mid='#184982',wash='#437b9d',ice='#c1dedc',white='#faf7ec',blue='#286c99',gold='#cf9952'
 const {cos,sin}=Math
 const path=(d,c,w=0,fill)=>{
  let p=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(p)}
 }
 function dot(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 function mist(x,y,r,alpha){
  g.save();g.translate(x,y);g.scale(r,r)
  g.globalAlpha=alpha
  let k=g.createRadialGradient(0,0,.07,0,0,1)
  k.addColorStop(0,ink+'cf');k.addColorStop(.46,mid+'72');k.addColorStop(.91,blue+'30');k.addColorStop(1,blue+'00')
  g.fillStyle=k;g.fillRect(-1,-1,2,2);g.restore()
 }
 function draw(i,colour,fn){
  g.save();g.translate(0,i*512)
  g.beginPath();g.rect(0,0,2048,512);g.clip()
  g.lineJoin='round';g.lineCap='round'
  g.fillStyle=colour;g.fillRect(0,0,2048,512)
  fn()
  g.restore()
 }
 function spray(x,y,w,h,c,n=9){
  for(let j=0;j<n;j++){
   let u=R(),v=R()
   dot(x+w*(u-.5),y+h*(v-.5),1.14+R()**5*9.136,c)
  }
 }
 function foam(x,y,z,ang,c=white,p=mid){
  g.save();g.translate(x,y);g.scale(z,z);g.rotate(ang)
  path('M-236 83 C-113 57 -103 31 -37 -34 C-5 -68 14 -97 66 -95 Q127 -96 145 -61 Q136 -66 119 -66 Q159 -25 122 -4 C136 -24 109 -41 92 -27 Q127 0 99 26 Q106 4 88 -5 Q89 16 66 28 C71 -4 47 -18 23 12 C-45 86 -143 90 -236 83Z',p,4,c)
  path('M-228 79 Q-142 73 -59 9 Q-119 89 -228 79Z',null,0,p)
  path('M-149 106 C-77 106 -39 85 -6 53 Q-27 87 -56 97 Q-89 109 -149 106Z',null,0,c)
  for(let j=0;j<4;j++){
   g.save();g.rotate(-j*.036);g.translate(-7*j,-12*j)
   path('M-244 63C-72 39 -59 -95 55 -114',c,2.4)
   g.restore()
  }
  path('M-76 51 C-49 44 -5 7 13 -18 Q41 -56 73 -40 M-28 -7Q35 -91 106 -69',p,2.93)
  path('M-34 28 Q26 -24 29 -29 Q-7 25 -34 28Z',null,0,p)
  for(let j=0;j<3;j++)dot(148+j*18,-43+j*17,6-j*1.6,c)
  spray(118,-95,121,118,c)
  g.restore()
 }
 // The dorsal enamel carries a field of finely ruled overlapping scales.
 draw(0,white,()=>{
  g.save()
  for(let j=-2;j<8;j++)for(let i=-2;i<24;i++){
   let x=i*110+j*4,y=j*81+41*(i%2)
   g.save();g.translate(x,y)
   let f=sin(i*.663+j*.382)+cos(j*.631)
   let k=R()
   path('M-60 -47 Q33 -61 57 0 Q32 53 -60 46 Q-27 0 -60 -47Z',k>.783?mid:blue,5,k>.92?ice:R()>.481?'#edf2e8':'#e1eee8')
   path('M-28 -33 Q32 -31 48 0 Q39 24 -19 36 Q6 18 -28 -33Z',wash,1.6)
   path('M-24 -21 Q14 -12 22 2 Q-3 -2 -24 -21Z',null,0,k>.42?ice:wash)
   if(R()<.53)mist(22,8,52,.28)
   if(R()<.19)dot(-1,0,2+4*R(),mid)
   g.restore()
  }
  g.restore()
  for(let [y,w] of [[84,83],[431,84],[138,4],[374,4]]){
   g.strokeStyle=w>10?mid:ink;g.lineWidth=w;g.beginPath()
   for(let x=-19;x<2079;x+=11)g.lineTo(x,y+sin(x*.013+y)*6.76)
   g.stroke()
  }
  for(let y of [76,109,397,433]){g.fillStyle=y===109||y===397?gold:ice;g.fillRect(0,y,2048,3)}
 })
 draw(1,mid,()=>{
  for(let i=0;i<312;i++)mist(R()*2048,R()*512,R()*124+31,R()*.59)
  for(let j=0;j<3;j++){
   let y=211+j*176
   for(let i=0;i<13;i++){
    g.strokeStyle=[ice+'74',blue,ice+'67',wash,ink][i%5]
    g.lineWidth=1.3+R()*4.21;g.beginPath()
    for(let x=-11;x<2091;x+=8){
     let t=x*.0114+y*.0184
     g.lineTo(x,y-i*12+34*sin(t+i*.156)+16.29*cos(x*.0213+j))
    }
    g.stroke()
   }
   for(let i=-1;i<5;i++){
    const x=126+i*504+(j===1?182:0),a=(R()-.5)*.46
    foam(x,y-72,.639+.563*R(),a,R()>.37?white:ice,mid)
   }
  }
  for(let i=0;i<53;i++)spray(R()*2048,R()*512,121,89,ice+'c4',6)
 })
 function cloud(x,y,z,col,ground){
  g.save();g.translate(x,y);g.scale(z,z)
  path('M-319 67 C-157 43 -201 -33 -76 -11 C-92 -86 42 -128 46 -43 C123 -59 126 -2 99 33 C153 37 200 -48 270 -13 C190 -16 188 68 67 75 C20 70 -12 63 -24 29 C7 51 49 51 64 17 C85 -37 21 -48 9 -3 C23 -7 38 -5 42 6 Q-8 37 -37 -6 C-125 -57 -131 88 -319 67Z',col,5,ground)
  path('M-291 92C-155 91 -132 37 -84 19 C-61 9 -48 24 -46 41 Q-55 61 -72 44 M-113 -18 C-103 -123 20 -151 44 -86 M130 6 C123 -73 194 -94 273 -39',col,3.1)
  path('M-206 92Q-77 72 -66 86C-30 95 45 139 111 100 C58 147 -1 123 -49 112 C-116 90 -135 98 -206 92Z',null,0,col)
  g.restore()
 }
 draw(2,white,()=>{
  for(let i=0;i<27;i++)mist(2048*R(),512*R(),165+R()*166,.19*R())
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
   let x=-116+557*i+(j%2?270:0),y=73+193*j
   cloud(x,y,.734+.173*R(),j===1?ink:blue,j===1?blue:ice)
  }
  for(let j=0;j<50;j++)spray(2048*R(),512*R(),61,39,mid+'86',6)
 })
 draw(3,'#12314b',()=>{
  for(let i=0;i<61;i++)mist(2048*R(),512*R(),R()*197+16,.71*R())
  for(let j=0;j<4;j++){
   for(let i=0;i<20;i++){
    g.lineWidth=.86+R()*5.27;g.strokeStyle=i%4===2?'#5f9bb68c':'#2f678599'
    g.beginPath()
    for(let x=-5;x<2068;x+=9){
     let k=x*.0096+.669*j+.116*i
     g.lineTo(x,29*j+138+i*9+139*cos(k)*.387+22*sin(1.835*k)+26*sin(3*cos(k*.234)))
    }
    g.stroke()
   }
  }
  for(let j=0;j<4;j++)cloud(247+581*j,248+57*sin(j*12.756),.92,wash,mid)
  for(let j=0;j<18;j++)spray(2048*R(),512*R(),84,68,ice+'ba',7)
 })
 atlas=texture(g.canvas,false,8);atlas.userData.persist=true
 return atlas
}
