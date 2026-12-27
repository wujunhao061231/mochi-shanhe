// Block printing for the long strips seen a few metres ahead of a car.
// The same matrix can be printed with different inks. It is used only by
// prepaint.mjs, so it adds no drawing work to the race.
import {rng,clamp} from '../data.js'
import {canvas,texture,TAU} from '../util.js'

export function workshop(index,w,h){
 const g=canvas(w,h),r=rng(131601+index*7981)
 const dot=(x,y,rx,ry,colour,a=0)=>{
  g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fillStyle=colour;g.fill()
 }
 const line=(x,y,x1,y1,colour,size=1)=>{
  g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.lineWidth=size;g.strokeStyle=colour;g.stroke()
 }
 const rect=(x,y,u,v,t)=>{g.fillStyle=t;g.fillRect(x,y,u,v)}
 const path=(d,t,size=0)=>{
  const p=new Path2D(d)
  if(size){g.strokeStyle=t;g.lineWidth=size;g.stroke(p)}else{g.fillStyle=t;g.fill(p)}
 }
 const strip=(x,y,u,v,col,across=false)=>{
  let a=g.createLinearGradient(x,y,across?x+u:x,across?y:y+v)
  for(let [s,c] of col)a.addColorStop(s,c)
  rect(x,y,u,v,a)
 }
 const sides=f=>{
  for(let k of [1,-1]){
   g.save()
   if(k<0){g.translate(w,0);g.scale(-1,1)}
   f(k);g.restore()
  }
 }
 return {g,r,w,h,dot,line,rect,path,strip,sides}
}

function blossom(z,x,y,size,dark,light){
 const {g,dot,path}=z
 g.save();g.translate(x,y);g.scale(size,size)
 for(let s of [dark,light]){
  g.save()
  if(s===dark)g.translate(.078,.107)
  for(let i=0;i<8;i++){
   path('M0 .24 Q-.33 .51 0 .947 Q.33 .51 0 .24Z',s)
   path('M.221 .402 Q.394 .498 .293 .787Q.136 .624 .221 .402Z',s)
   g.rotate(TAU/8)
  }
  dot(0,0,.148,.148,s);g.restore()
 }
 g.restore()
}

export function chisels(z,x,y,w,h,ink,powder){
 const {g,r,dot,line}=z
 for(let j=0;j<18;j++){
  const u=x+w*r(),v=y+h*r(),n=2+r()*10,c=r()<.57?ink+'2b':powder+'2f',a=1+r()*2.4
  for(let i=0;i<n;i++)dot(u+(r()-.5)*13,v+(r()-.5)*7,r()*a+.47,.36+.96*r(),c,(r()-.5)*1.67)
 }
 const theta=r()*TAU
 for(let j=0;j<4;j++){
  g.save()
  g.translate(x+w*r(),y+h*r());g.rotate(theta)
  let n=2+r()*10
  for(let i=0;i<n;i++){
   let x=i*(2.25+r()),y=(r()-.5)*5,l=4+r()*19
   line(x,y,x+1.8,y+l,ink+'1c',.7+r())
   line(x+1.1,y,x+2.9,y+l,powder+'26',.74+r()*.49)
  }
  g.restore()
 }
 // Two cuts of the burin along each edge, flecks lifted out of the joint.
 for(let i=0;i<4;i++){
  let n=i%2?h:w
  g.save()
  g.translate(x+(i===1||i===2?w:0),y+(i>1?h:0))
  g.rotate(i*Math.PI*.5)
  for(let j=0;j<n*.48;j++){
   const u=r()*n,jut=r()**5*5,l=2+r()*10
   line(u,0,u+l,1+jut,ink+'73',r()*1.68+.78)
   if(r()<.64)line(u,1.9+jut,u+l,1.72+jut,powder+'72',r()*1.53+.53)
  }
  if(r()<.37){
   let X=n*r(),Y=0,d=5+r()*13,skew=(r()-.5)*16
   for(let i=0;i<d;i++){
    let a=X+skew+(r()-.5)*15,b=Y+1+4.8*r()
    line(X,Y,a,b,ink+'5e',1.12*(1-i/d)+.6)
    line(X,Y+1.8,a,b+1.8,powder+'46',.94)
    if(i===2&&r()>.68)line(X,Y,X+7,Y+9,ink+'52',1)
    X=a;Y=b
   }
  }
  g.restore()
 }
}

function flags(z,col){
 const {w,h,g,r,line,rect,strip}=z,[base,ink,light,stone]=col
 rect(0,0,w,h,ink)
 const courses=[101,89,123,89,113,84,115,119,89,90,84,104,119,94,78,135,102,115,90,90,104,106,85]
 const dy=h/courses.reduce((a,b)=>a+b,0)
 let y=0
 for(let j=0;j<courses.length;j++){
  let d=dy*courses[j],prefix=r(),b=d<93?199:241
  for(let x=-b*prefix;x<w;){
   let l=b*(.674+.682*r()),c=r()
   g.save()
   rect(x+.9,y+1.13,l-1.8,d-2.12,base)
   rect(x+1,y+1,l-2,d-2,c<.5?ink+'0b':light+'0d')
   g.globalAlpha=.11*r()
   rect(x+1,y+1,l-2,d-2,r()<.56?stone:light)
   g.globalAlpha=1
   strip(x+1,y+1,l-2,d-2,[[0,light+'b5'],[.021,light+'69'],[.085,light+'18'],[.27,light+'04'],[.87,ink+'0c'],[.968,ink+'1c'],[1,ink+'6b']])
   strip(x+1,y+1,l-2,d-2,[[0,light+'b4'],[.012,light+'54'],[.064,light+'04'],[.73,ink+'03'],[.98,ink+'19'],[1,ink+'79']],true)
   g.beginPath();g.rect(x+1,y+1,l-2,d-2);g.clip()
   // Fine ground mineral layers and softer ribbons of calcite.
   for(let i=0;i<4;i++){
    g.save();g.translate(x+r()*l,y+r()*d);g.rotate(.393+.406*(r()-.5))
    const shift=17*r()
    for(let k=0;k<19;k++){
     g.beginPath();g.moveTo(-142,0)
     g.quadraticCurveTo(-40,-shift-k*r(),34,k*1.481)
     g.quadraticCurveTo(50,k+3,160,shift+k*.3)
     g.lineWidth=r()**3*5+.62;g.strokeStyle=r()<.63?ink+'07':light+'0d';g.stroke()
    }
    g.restore()
   }
   chisels(z,x,y,l,d,ink,light)
   for(let i=0;i<17;i++){
    let a=x+r()*l,v=y+r()*d
    line(a,v,a+1+r()*5,v+r()*13,light+'1f',1.3*r()+.5)
   }
   g.restore()
   x+=l
  }
  y+=d
 }
}

function eaves(z,col,timber){
 const {w,h,g,r,line,rect,path,strip,sides,dot}=z,[base,ink,light,stone,trim,border]=col
 sides(()=>{
  strip(0,0,291,h,[[0,ink+'a7'],[.35,ink+'3e'],[.84,ink+'0e'],[1,ink+'00']],true)
  // A recessed gutter and water-worn blocks with a vine on the inner edge.
  let v=h/(timber?12:16)
  rect(0,0,92,h,ink+'dc')
  for(let i=0;i<h-.01;i+=v){
   rect(1,i+1,86,v-2,stone)
   rect(1,i+1,86,v-2,r()<.45?light+'25':ink+'21')
   line(0,i+3,86,i+3,light+'62',2)
   line(0,i+v-3,86,i+v-3,ink+'c9',2)
   if(!timber)chisels(z,4,i+1,78,v-2,ink,light)
  }
  rect(19,0,41,h,border+'bf')
  for(let x of [6,14,64,82,94]){
   line(x+2,0,x+2,h,ink+'b0',3)
   line(x,0,x,h,x===82?trim+'c0':light+'86',x===82?3.95:1.8)
  }
  for(let i=0;i<h-.01;i+=v*2){
   g.save();g.translate(39,i);g.scale(.83,(v*2-32)/232);g.translate(0,16)
   for(let c of [ink+'bd',trim+'de']){
    g.save()
    if(c===ink+'bd')g.translate(.71,1.42)
    path('M0 0C0 28-31 29-10 72 C-1 91 18 88 18 116C18 145 -19 148 -16 177Q-14 193 -2 201 Q4 206 0 232',c,2.59)
    path('M-10 72C-19 55 3 41 11 62C21 79-1 85-4 70 Q8 75 5 64 Q3 55-4 60 Q-11 64 -6 77Z',c)
    path('M2 38Q19 36 19 9 C16 15-2 16 2 38Z M1 104Q2 136-14 142 Q-18 121 1 104Z M7 148 Q27 170 5 190 Q-3 181 7 173 Q14 182 16 175 Q20 167 7 148Z',c)
    g.restore()
   }
   g.restore()
   blossom(z,39,i,18,ink+'e1',trim+'ee')
  }
  // Some of the gold has disappeared under successive washes.
  for(let j=0;j<550;j++){
   let x=100*r(),y=h*r()
   dot(x,y,2+19*r(),1+r()*3.8,r()<.663?stone+'5a':base+'4b',1.26+r()*.6)
  }
  if(!timber)for(let j=0;j<257;j++){
   let x=96+224*r()**3,y=h*r()
   dot(x,y,r()*10+1,r()*2+.58,r()>.5?trim+'92':stone+'6f',r()*TAU)
  }
 })
}

export function tooth(z,grain){
 const {g,w,h,r}=z
 const p=g.getImageData(0,0,w,h),a=p.data
 for(let i=0;i<a.length;i+=4){
  let f=((r()-.5)+(r()-.5)*.44)*grain
  a[i]+=f;a[i+1]+=f;a[i+2]+=f
 }
 g.putImageData(p,0,0)
}

export function blueFlags(index,col){
 let z=workshop(index,1536,2304)
 flags(z,col)
 eaves(z,col,false)
 tooth(z,14.9)
 return texture(z.g.canvas,true,8)
}

export function plank(z,x,y,l,d,col){
 const {r,g,strip,line,dot,rect,path}=z,[base,ink,light,stone,trim,border]=col
 g.save()
 g.translate(x,y)
 g.beginPath();g.rect(.74,.86,l-1.49,d-1.78);g.clip()
 const old=r()<.5
 rect(0,0,l,d,base)
 g.globalAlpha=.023+r()*.221
 rect(0,0,l,d,old?ink:light)
 g.globalAlpha=1
 const knots=[]
 if(r()<.4){
  let u=46+(l-90)*r(),v=d*(.246+r()*.531),h=2+r()*4
  knots.push([u,v,h])
 }
 // Long fibres cut in half by a knot. They follow the tree and do not
 // line up across boards or change their direction as a car drives by.
 let phi=TAU*r(),freq=.012+r()*.057,slope=.036*(.5-r()),extra=.31+r()*.96
 g.lineCap='round'
 for(let i=-10;i<d+11;i+=.29+r()*.91){
  let t=i*.167,a=r(),b=a<.5?ink:light
  let from=r()<.38?r()*l:0,until=r()<.53?from+(l-from)*r():l+10
  g.strokeStyle=b+(r()>.8?'38':r()>.3?'23':'12')
  g.lineWidth=.39+r()**2*1.56
  g.beginPath()
  let wobble=r()*.541
  for(let u=from;u<=until;u+=4){
   let y=i+slope*u+extra*Math.sin(phi+u*freq+t*.38)+.9*Math.sin(u*.093+phi*2+t*.19)+r()*wobble
   for(let [cx,cy,rad] of knots){
    let d=y-cy
    y+=Math.sign(d)*rad/(1+((u-cx)/(rad*4))**2+(d/(rad*1.43))**2)
   }
   if(u===from)g.moveTo(u,y);else g.lineTo(u,y)
  }
  g.stroke()
 }
 for(let [cx,cy,rad] of knots){
  dot(cx,cy,rad*2.73,rad*.98,ink+'af')
  dot(cx,cy,rad*1.92,rad*.58,light+'69')
  dot(cx+1,cy-.3,rad*1.11,rad*.5,ink+'d5')
 }
 for(let j=0;j<2;j++){
  g.save()
  if(j){g.translate(l,0);g.scale(-1,1)}
  for(let k=0;k<16;k++){
   let u=r()**3*26,v=r()*d,s=r()**2*28
   line(u,v,u+s,v+r()-.5,k%2?ink+'52':light+'34',r()*1.26+.6)
  }
  let a=d*r()
  path('M0 '+a+' Q34 '+(a-1.7)+' 57 '+(a+2.2)+' L27 '+(a+1.2)+' L0 '+(a+2.8)+'Z',ink+'b5')
  g.restore()
 }
 strip(0,0,l,d,[[0,light+'9e'],[.042,light+'7a'],[.106,light+'16'],[.686,ink+'03'],[.931,ink+'1d'],[1,ink+'b1']])
 strip(0,0,l,d,[[0,light+'c9'],[.007,light+'1f'],[.104,light+'02'],[.883,ink+'04'],[.981,ink+'3e'],[1,ink+'a7']],true)
 for(let j of [1,-1])for(let k=0;k<(r()>.6?2:1);k++){
  let u=j===1?13:l-12,v=d*(k?.67:.342)
  dot(u,v,5.1,4.86,ink+'59')
  dot(u,v,3.41,3.24,ink+'cb')
  dot(u,v-1.17,2.3,1.39,trim+'99')
 }
 g.restore()
}
function plate(z,u,v,s,col){
 let {g,line,path,dot}=z,dp=col[1],cu=col[4]
 g.save();g.translate(u,v);g.scale(s,s*.7)
 path('M-9 -22L0 -34 9 -22 14 -5 14 5 9 22 0 34 -9 22 -14 5 -14 -5Z',dp)
 path('M-8 -21L0 -31 8 -21 12 0 8 21 0 31 -8 21 -12 0Z',cu+'99',1.78)
 for(let d of [-1,1]){
  dot(0,d*16,4,4,cu+'c8')
  dot(0,d*16+1.2,3,2.7,dp+'cc')
 }
 line(-15,0,15,0,cu+'be',2)
 g.restore()
}
export function seasonedWood(index,col){
 const z=workshop(index+100,1536,1792),{r,w,h,rect,line,strip,sides}=z
 let [base,ink,light,stone,trim,border]=col
 rect(0,0,w,h,ink)
 let count=36,step=h/count
 for(let j=0;j<count;j++){
  let y=j*step,dx=412+(r()-.5)*41
  let x=-(.128+.374*(j%2)+.32*r())*dx
  while(x<w){
   let l=dx+(.5-r())*113
   plank(z,x,y,l,step,col)
   x+=l
  }
 }
 eaves(z,col,true)
 // Steel-pinned longitudinal rubbing strakes and bronze butterfly ties.
 sides(()=>{
  let u=131,v=197
  rect(u-2,0,56,h,ink+'df')
  for(let j=0;j<4;j++){
   let a=h*j/4,b=h/4
   z.g.save();z.g.translate(u+52,a);z.g.rotate(Math.PI/2)
   plank(z,0,0,b,52,[stone,ink,light,stone,trim,border])
   z.g.restore()
   plate(z,u+26,a+.34,1,col)
   if(!j)plate(z,u+26,h+.34,1,col)
  }
  for(let i=0;i<h-1;i+=step*2){
   line(98,i,127,i,ink+'76',4)
   line(99,i-2,127,i-2,trim+'ab',2)
  }
  line(v,0,v,h,ink+'70',3)
  line(v-2,0,v-2,h,trim+'b2',1.8)
  strip(197,0,234,h,[[0,ink+'33'],[1,ink+'00']],true)
 })
 tooth(z,9.47)
 return texture(z.g.canvas,true,8)
}

// Fired blue-grey brick in alternating two-brick courses. Darkened
// joints, abraded corners and uneven kiln colour stay below the gold
// and vermilion of the shop fronts and the fish lanterns.
export function riverPavers(){
 const z=workshop(177,1792,2304)
 const {w,h,g,r,rect,strip,dot,path,line,sides}=z
 const ink='#261c22',chalk='#f4dfbd',brown='#7b675d',rim='#aa7547',copper='#d7ae72'
 const brick=(x,y,l,d)=>{
  g.save()
  rect(x+.9,y+.9,l-1.8,d-1.8,'#857674')
  rect(x+1,y+1,l-2,d-2,['#755341','#89786e','#807565','#6a696c','#937a70'][Math.floor(r()*5)]+'8a')
  g.globalAlpha=.014+r()*.123
  rect(x+1,y+1,l-2,d-2,r()>.44?chalk:ink)
  g.globalAlpha=1
  strip(x+1,y+1,l-2,d-2,[[0,chalk+'8d'],[.033,chalk+'42'],[.21,chalk+'0a'],[.823,ink+'04'],[.966,ink+'24'],[1,ink+'8a']])
  strip(x+1,y+1,l-2,d-2,[[0,chalk+'91'],[.026,chalk+'32'],[.089,chalk+'11'],[.792,ink+'09'],[.987,ink+'1a'],[1,ink+'67']],true)
  g.beginPath();g.rect(x+1.1,y+1.1,l-2.2,d-2.2);g.clip()
  for(let j=0;j<83;j++){
   let u=x+l*r(),v=y+d*r()
   dot(u,v,r()*11+1,.72+r()*2.1,r()>.53?'#46403912':'#f6e5c71c',.391+r()*.13)
  }
  if(r()>.25){
   g.save()
   g.globalAlpha=.64
   chisels(z,x,y,l,d,ink,chalk)
   g.restore()
  }
  if(r()<.31){
   let a=x+r()*(l-11),b=y
   for(let i=0;i<6;i++){
    let c=a+(r()-.33)*13,e=b+3+5*r()
    line(a,b,c,e,ink+'60',1.35)
    line(a+.65,b,c+.65,e+.27,chalk+'4b',.93)
    a=c;b=e
   }
  }
  g.restore()
 }
 rect(0,0,w,h,'#503d39')
 for(let i=0;i<18;i++){
  for(let j=0;j<14;j++){
   let x=j*128,y=i*128
   if(j<4||j>9){
    if((i+j)%2){
     brick(x,y,64,128);brick(x+64,y,64,128)
    }else{brick(x,y,128,64);brick(x,y+64,128,64)}
   }else if(j===4){
    let t=i%2?91:232
    for(let v of [t,235,115,418-t]){brick(x,y,v,128);x+=v}
   }
  }
 }
 sides(()=>{
  strip(0,0,470,h,[[0,ink+'a7'],[.413,ink+'32'],[.73,ink+'0d'],[1,ink+'00']],true)
  rect(0,0,124,h,brown+'dd')
  rect(8,0,83,h,'#394344d7')
  for(let x of [8,19,94,97,116,125]){
   line(x,0,x,h,ink+'99',5);line(x-1,0,x-1,h,copper+'be',2.67)
  }
  for(let u=0;u<h;u+=144){
   line(3,u,128,u,ink,4);line(4,u+2,128,u+2,rim,1.6)
   g.save();g.translate(58,u+72)
   for(let dir of [-1,1]){
    g.save();g.scale(dir,dir)
    for(let col of [ink+'b3',copper+'df']){
     path('M-27 9V-61H28V-31H-11V-48H12V-44H-6V-36H23V-56H-22V9Z',col)
     path('M-21 -21 L0 -2 L21 -21 M-8 -15L0 -24L8 -15',col,2.7)
     g.translate(-1.2,-1.64)
    }
    g.restore()
   }
   g.restore()
  }
  for(let i=0;i<869;i++)dot(127*r(),h*r(),2+15*r(),1+r()*5.2,r()>.36?brown+'6e':chalk+'33',1.543+r()*.78)
  for(let j=0;j<172;j++)dot(140+147*r()**2,h*r(),1+7*r(),2+r()*4,ink+'55',r()*6)
  // A few dark repairs and wheel-polished strips break the long repeat.
  strip(382,0,191,h,[[0,ink+'00'],[.53,ink+'21'],[1,ink+'00']],true)
 })
 tooth(z,11.6)
 return texture(g.canvas,true,8)
}

// Pressed ochre brick. A two-sided border combines hooked petals, half
// palmettes, scattered beads and lobed leaves around a continuous vine.
export function ochrePavers(){
 const z=workshop(202,1536,2560),{g,w,h,sides,strip,dot,rect,path,line,r}=z
 let pigments=['#bc946d','#764525','#ffedad','#af7646','#efa445','#316862']
 flags(z,pigments)
 for(let i=0;i<7834;i++){
  let a=r()*w,b=r()*h,k=.284+3.65*r()**3
  dot(a+.23,b+1,k*1.33,k*.68,'#ffe5b956',.43)
  dot(a,b,k*1.31,k*.73,r()<.79?'#8743164c':'#69361a3f',.38)
 }
 // soften the wheel path with buff, wind-worn aggregate
 strip(0,0,w,h,[[0,'#3f251c73'],[.14,'#ddac6248'],[.31,'#ebbe8049'],[.53,'#f9c48924'],[.83,'#e8a65a40'],[1,'#32282390']],true)
 sides(()=>{
  rect(0,0,116,h,'#532919ba')
  rect(16,0,88,h,'#1e5754d4')
  for(let x of [12,18,98,106,114])line(x,0,x,h,x===12||x===106?'#d68842':'#fdcd7e',x===12||x===106?5:2)
  for(let j=0;j<16;j++){
   g.save();g.translate(57,(j+.5)*160)
   if(j%2)g.scale(-1,1)
   path('M0 -80 C-33 -40 -23 -9 0 0C29 12 36 42 0 80','#edd196',2.6)
   path('M0 -79 Q-3 -56 -7 -46 Q-28 -72 0 -79M0 79Q6 51 14 43Q24 73 0 79','#de944e')
   path('M13 12C33 19 28 47 11 42C0 39 -2 24 8 24Q3 33 9 34Q22 34 13 12M-15 -50 Q-11 -25 3 -27 Q0 -35 9 -39 Q16 -30 5 -23Q-22 -8 -15 -50','#fdcf83')
   path('M-12 39Q-34 21 -16 5Q-21 28 -6 36M18 -14Q29 -28 18 -59Q44 -34 18 -14','#a9c995')
   dot(11,-43,4,4,'#e6bd7d');dot(-19,47,3.8,3.8,'#f9d18c')
   if(j%2)blossom(z,1,0,19,'#712e1b','#efbc66')
   else blossom(z,1,0,16,'#633825','#91c6b3')
   g.restore()
  }
  for(let j=0;j<2645;j++){
   let x=r()*181,y=h*r()
   line(x,y,x+r()*3,y+r()*12,r()<.42?'#de985452':'#392c2564',r()*2.3)
  }
  strip(0,0,245,h,[[0,'#49231573'],[.44,'#6c2d1e20'],[.59,'#a852220c'],[1,'#c5753800']],true)
  for(let j=0;j<23;j++){
   let x=r()*106,y=h*r(),c=55+r()*280
   for(let n=0;n<102;n++){
    let ax=x+61*(r()-.5),ay=y+c*(r()-.5),s=2.54*r()**5
    line(ax,ay,ax+.021*c,ay+.167*c,r()<.57?'#e8bf8254':'#944b2936',s)
   }
  }
 })
 tooth(z,15.42)
 return texture(g.canvas,true,8)
}

// Wind planed cedar. A narrow, paired run of feather inlays leaves the
// centre to the race line. The rime drifts across board joints and wraps.
export function arrowBoards(){
 const z=workshop(331,1536,2240),{g,r,w,h,rect,line,dot,strip,path,sides}=z
 const ebony='#242438',birch='#f5dfc1',sleet='#e9f6ff',blue='#9db9d2',auburn='#663836'
 const col=['#805d51',ebony,birch,'#483032','#d4ab71',auburn]
 const rows=35,d=h/rows
 rect(0,0,w,h,ebony)
 for(let i=0;i<rows;i++){
  const y=i*d
  for(let a=-(i%2)*205-13-94*r();a<w;){
   let l=462+r()*273
   plank(z,a,y,l,d,col)
   a+=l
  }
 }
 // Two faint washed strips, broken by the horizontal grain.
 for(let x of [w*.301,w*.699]){
  strip(x-176,0,352,h,[[0,'#ffdbc800'],[.36,'#ebb99818'],[.7,'#f6d0b315'],[1,'#d2aa9900']],true)
  for(let j=0;j<1441;j++){
   let a=(r()+r()+r()-1.5)*74
   dot(x+a,r()*h,1+51*r(),.17+r()*1.18,r()<.6?'#e5d4cb23':'#201b2719',r()*.092-.042)
  }
 }
 sides(k=>{
  strip(0,0,341,h,[[0,'#14223bdb'],[.33,'#1829429c'],[.64,'#18284324'],[1,'#252a3100']],true)
  rect(105,0,60,h,'#291f22')
  for(let j=0;j<5;j++){
   g.save();g.translate(162,j*h/5);g.rotate(TAU/4)
   plank(z,0,0,h/5,54,[auburn,ebony,birch,auburn,birch,birch]);g.restore()
  }
  for(let x of [108,115,152,158,182]){
   line(x,0,x,h,x===108?'#d2dfeb':'#f4cc8db4',x===182?1.1:2.6)
  }
  for(let j=0;j<35;j++){
   let y=d*j+.5*d
   for(let p of [1,-1]){
    dot(135+8*p,y-7,3,3,ebony)
    dot(135+8*p,y-8,2.4,2.33,'#cba677')
   }
   if(j%5!==2)continue
   g.save();g.translate(136,y+15)
   path('M0 -62L24 -10 8 -27 8 53 0 74 -9 54 -9 -27 -23 -10Z',ebony)
   path('M0 -54L17 -16 0 -32 -17 -16Z','#deb574')
   line(0,-35,0,62,'#fbe2af',3.1)
   for(let side of [-1,1]){
    g.save();g.scale(side,1)
    for(let u=0;u<3;u++){
     path('M3 26Q14 28 21 36L23 47 3 33Z',u===0?'#f1cc89':'#d6a170')
     g.translate(0,12)
    }
    g.restore()
   }
   g.restore()
  }
  const drift=y=>{
   let a=TAU*y/h
   return 76+27*Math.sin(a*4+.811)+19*Math.sin(a*6+k*.62)+10*Math.sin(a*13)+5.6*Math.sin(a*24+k*.94)
  }
  for(let y=0;y<h;y++){
   let x=drift(y)
   rect(0,y,x+9+r()*29,1,'#d2edff5b')
   rect(0,y,x+r()*13,1,'#ddecf8e1')
   rect(0,y,x*.79,1,'#e7f1f9cc')
   line(0,y,x*.481,y,r()<.29?'#9baac35c':'#f8fbff13',1.1)
  }
  for(let j=0;j<12812;j++){
   let y=r()*h,side=r()-.46,u=drift(y)+287*side**3+12
   let size=.521+r()**3*4.44
   dot(u,y,size*r()+.17,size*.78,r()<.69?sleet+'6b':blue+'73',r()*.82)
  }
  for(let j=0;j<127;j++){
   let y=r()*h,x=drift(y)+17,gap=6+r()*53
   for(let m=0;m<gap;m+=2.24){
    let t=y-m*1.02,x1=x+m
    line(x1,t,x1+3.7,t-3.83,sleet+'8d',2.74*(1-m/gap))
    for(let l of [-1,1])line(x1,t,x1+10.3,t+3.248*l,sleet+'77',r()*1.44)
   }
  }
 })
 tooth(z,9.31)
 return texture(g.canvas,true,8)
}
