import {PI,TAU,canvas,texture,imgs} from '../util.js'
import {CARS,mix,clamp,smooth,rng} from '../data.js'
import {inks} from '../washField.js'
import {matrix} from '../seals.js'
import {Quill,curve,DRY,WASH,STOP,LIGHT,TRACE,SCRIPT,WINDOW} from './quill.js'

export function calligraphy(id,lod){
 const [dark,ink,tone,pale,edge]=inks[id]
 const g=canvas(lod?384:1152,lod?240:720)
 g.scale(g.canvas.width/768,g.canvas.height/480)
 g.textAlign='center';g.textBaseline='middle';g.font='146px Brush,serif'
 g.fillStyle='#fff1ca'
 g.fillText(CARS[id].name.slice(2),357,120)
 g.drawImage(matrix(CARS[id].sigil,false,true),527,76,90,90)
 g.save()
 g.translate(0,240)
 if(id===0)g.drawImage(imgs.dragon,47,11,674,216)
 else if(id===50){
  g.drawImage(matrix('印',true,false),185,3,406,234)
 }
 else if(id===23||id===51){
  g.font='96px Brush,serif';g.fillStyle='#232029'
  Array.from(id===23?'长风破浪会有时直挂云帆济沧海':'春江潮水连海平海上明月共潮生').forEach((v,i)=>g.fillText(v,(i%7+.5)*768/7,i<7?63:183))
 }
 else if(id<6){
  let cuts=[0,252,497,757,986,1254],Y=cuts[id-1]
  g.drawImage(imgs.emblems,0,Y,1254,cuts[id]-Y,16,8,736,224)
 }
 g.restore()
 return texture(g.canvas,false,4)
}
// Open wheel. Concentric fibres carry the load; the bright radial forms
// are separate, dished leaves drawn between centre and circumference.
export function ring(q,s,x,y,z,r,radius,c,o={}){
 let {from=0,to=TAU,phase=0,depth=.057,dry=false}=o
 const n=o.n||(q.lod?21:46)
 // Paint a ribbon on the sidewall for the accents. Only load-bearing
 // bands need a complete inner and outer surface.
 let thin=dry||radius<.018
 q.add(n,thin?(q.lod?1:3):(q.lod?5:8),(u,v)=>{
  let a=mix(from,to,u),b=thin?v*PI:v*TAU
  const taper=dry?Math.pow(Math.sin(u*PI),.679):1
  const bristles=dry?(.92+.21*Math.sin(6*a+phase)+.153*Math.cos(14*a-phase)):1.
  let d=taper*radius*Math.cos(b)*bristles,spread=(thin?.449+.551*Math.sin(b):Math.sin(b))*depth*taper
  let sway=(.0023*Math.sin(5*a+phase)+.0017*Math.cos(3*a-phase))
  let R=r+d+(dry?2.25:1)*sway
  return [(x+spread)*s,y+Math.sin(a)*R,z+Math.cos(a)*R,dry?.94+.16*Math.sin(a*9+phase)*Math.sin(b):1]
 },c,{mode:TRACE,...o})
}
// [rays, angular sweep, bow, width, flare, colour, countercolour]
const spoke=[
 [5,.83,-.119,.036,-.014,3,2],[6,.913,-.379,.037,-.009,4,1],[4,0,0,.053,.007,4,2],
 [5,.63,-.33,.036,-.002,4,3],[5,.076,0,.067,.008,3,4],[4,1.134,.112,.034,.015,4,2],
 [5,-.721,-.227,.038,-.034,3,2],[4,.114,.149,.088,.021,4,2],[6,.21,-.064,.044,-.011,3,4],
 [3,1.13,-.234,.077,.042,3,1],
 [3,-.264,0,.084,-.023,3,4],[8,.65,-.31,.046,.019,2,4],
 [7,-.461,.13,.02,.002,3,2],[8,0,.11,.027,.024,4,1],
 [3,-.387,.123,.089,-.011,3,4],[9,1.02,.11,.016,.022,3,1],
 [6,.92,-.234,.054,.019,4,3],[5,-.216,-.193,.054,.039,2,3],
 [4,.898,.038,.053,.021,4,3],[5,.675,.481,.086,-.044,3,4],
 [6,-.786,.159,.036,.026,2,4],[4,.532,-.274,.067,-.038,4,3],
 [8,.313,.031,.062,-.007,3,4],[9,.198,.0,.028,-.003,3,4],
 // A separate nib for every new wheel. The last column is the cut
 // (crescent, step, ear, tooth, fork, fuse, wave, bead or knot).
 [3,.68,.42,.044,.018,4,2,1],[4,.06,.1,.047,.023,3,4,2],[11,-.32,.17,.018,.021,3,1,3],[2,1.09,.34,.084,.026,4,2,4],
 [9,-.19,.08,.022,.02,1,3,5],[3,-.79,-.316,.087,-.038,2,4,6],[6,.291,.08,.045,.023,2,3,8],[4,.742,-.052,.043,.005,3,1,9],
 [5,-.049,-.206,.037,.024,4,2,4],[7,.646,-.13,.02,.02,2,4,2],[8,-.181,-.31,.023,.012,3,1,5],[6,.523,.024,.034,-.011,3,4,9],
 [3,1.31,-.183,.077,.02,3,2,7],[6,-.768,.221,.05,.007,3,4,4],[8,.172,.063,.039,-.013,4,1,6],[5,.92,.228,.048,.018,2,4,7],
 [4,-.173,.228,.078,-.029,2,3,6],[7,.76,-.323,.038,.015,4,3,3],[10,-.349,0,.019,.005,4,2,5],[5,.32,.095,.056,-.019,3,4,9],
 [2,1.48,.454,.098,.009,3,1,1],[8,.344,.062,.028,.001,2,3,2],[4,.451,-.053,.064,.001,4,2,4],[6,.04,.272,.043,.005,1,3,7],
 [4,0,0,.041,.045,3,1,8],[3,.73,.236,.049,-.011,2,4,9],[4,.478,0,.074,-.009,1,3,2],[5,-.177,.024,.058,-.012,2,3,2],
 [6,-.494,.063,.048,-.009,4,3,8],[3,.258,-.26,.027,.063,1,3,3],[9,-.04,.264,.024,.017,3,1,4],[3,-.42,.285,.061,.035,3,2,6],
 [9,1.14,-.132,.038,-.013,3,4,3],[6,.08,.032,.055,-.004,2,4,2],[5,.511,.322,.066,-.009,4,2,6],[8,.962,.083,.028,.009,4,1,4],
 [7,-.532,.236,.022,.024,3,2,1],[3,-.08,.534,.085,-.012,3,4,7],[4,-.887,-.12,.061,.014,3,2,5],[6,.845,.156,.043,.005,2,3,1],
 [3,.91,-.294,.047,.012,4,3,5],[4,-.813,.38,.069,.004,2,4,1],[6,.227,-.116,.036,.017,3,1,8],[4,.0,-.243,.041,.019,4,2,2],
 [4,.784,.22,.028,.036,4,1,7],[8,-.283,.059,.026,.025,4,3,1],[6,.68,-.14,.034,.032,3,4,5],[3,.088,-.223,.064,.034,4,1,8],
 [6,-.487,.125,.025,.022,4,3,9],[8,.16,.187,.033,.017,3,4,3],[5,1.161,-.175,.039,.008,4,1,8],[3,-.749,.117,.031,.035,3,4,4],
 [7,.548,.168,.043,.018,3,2,3],[2,.686,.341,.077,.031,3,1,4],[12,.187,.083,.017,.001,4,1,5],[4,-.114,-.186,.047,.009,3,2,2],
 [5,.293,.136,.04,.025,3,2,8],[2,1.027,-.208,.057,.061,4,3,5],[3,-.442,.241,.071,.012,3,4,6],[4,.647,-.224,.061,-.011,3,2,7]
]
export function makeWheel(id,lod,k,r=.377){
 const q=new Quill(id,lod),dye=inks[id],m=r/.377
 const [n,spin,bend,width,flare,col,shade,cut]=spoke[id]
 const [soot,ink,mid,pale,rim]=dye
 const band=(x,R,size,c,o={})=>ring(q,k,x*m,0,0,R*m,size*m,c,o)
 // Continuous tyre envelope. Keep the uneven dry hairs on the rim and
 // carry the car on a true circular tread. A small highlight picks out
 // the shoulder on the outside, while the inner return stays dark.
 const section=lod?[[-.134,.331],[-.096,.377],[.086,.377],[.114,.335],[.058,.288],[-.082,.287],[-.134,.331]]:
  [[-.134,.323,.58],[-.122,.354,.68],[-.098,.372,.85],[-.079,.377,.93],[.069,.377,.94],[.088,.373,1.18],[.107,.357],[.114,.332,.88],[.09,.297,.82],[-.064,.284,.58],[-.113,.293,.62],[-.134,.323,.58]]
 q.add(lod?32:64,section.length-1,(u,v,i,j)=>{
  let [x,R,f=1]=section[j],a=TAU*u
  return [k*x*m,R*m*Math.cos(a),R*m*Math.sin(a),f]
 },soot,{mode:TRACE,shade:ink,grade:-1})
 // Return the open hub to the axle, behind the wheel face.
 q.add(lod?10:18,3,(u,v,i,j)=>{
  let a=TAU*u,R=[.041,.047,.065,.076][j]*m
  return [k*[-.134,-.111,-.032,.072][j]*m,R*Math.cos(a),R*Math.sin(a)]
 },soot,{mode:TRACE,shade:mid,grade:-1})
 band(.072,.326,.034,ink,{depth:.056*m,shade:mid,mode:WASH,grade:-1,n:lod?16:32})
 band(.114,.298,.008,mid,{depth:.029*m,shade:pale,grade:-1,n:lod?17:32})
 const origin=id*2.407
 for(let i=0;i<3;i++){
  let from=(i*.667-.3)*PI+origin
  let length=(i===0?.725:i===1?.535:.413)*PI
  band(.135,.331,.012,i===1?rim:pale,{depth:.008,dry:true,from,to:from+length,phase:id+i,n:lod?10:24,shade:i===2?mid:ink,mode:DRY})
  if(!lod){
   // Leave a hairline of light between the trailing strands.
   for(let h=0;h<2;h++){
    q.add(12,1,(u,v)=>{
     let a=from+length*(u*.71+.39)+h*.121
     let R=m*(.32+.029*h+.012*Math.cos(3.132*u+id+h)+(v-.5)*.01*Math.sin(PI*u)**.61)
     return [k*(.145+.003*h)*m,Math.sin(a)*R,Math.cos(a)*R]
    },i===h?rim:pale,{mode:DRY,shade:mid})
   }
  }
 }
 if(!lod)band(-.109,.317,.008,mid,{depth:.007,n:28})
 for(let j=0;j<n;j++){
  let theta=TAU*j/n
  const arm=(u,v,h=0)=>{
   let w=width+flare*u,a=spin*u+bend*Math.sin(u*PI)
   if(id===2||id===14){a=.383*smooth(u,.42,.479);w*=.721+.496*smooth(u,.67,.71)}
   if(id===6)w*=.612+Math.sin(u*PI)
   if([4,7,11,18,19,22].includes(id))w*=.12+Math.sin(u**1.67*PI)*1.121
   if(id===5||id===1||id===10||id===17||id===21)w*=.185+Math.pow(u,.554)
   const wave=Math.sin(PI*u)
   if(cut===1){w*=.3+wave*.98;a+=.16*wave*u}
   if(cut===2){w*=.681+.427*smooth(u,.53,.581);a+=.337*smooth(u,.317,.419)-.148*smooth(u,.65,.75)}
   if(cut===3){w*=.151+1.37*Math.pow(wave,1.8);a+=.049*Math.cos(u*4.71)}
   if(cut===4){a+=.257*smooth(u,.54,.61);w*=.646+.63*smooth(u,.299,.36)}
   if(cut===5){w*=.251+1.05*u;a+=.134*Math.sin(u*4.31)}
   if(cut===6)w*=1.322-.92*wave
   if(cut===7){a+=.19*Math.sin(6.283*u);w*=.81+.42*wave}
   if(cut===8){w*=.23+Math.sin(PI*2*u)**2;a+=.115*wave}
   if(cut===9){a+=.373*Math.sin(2*PI*u);w*=.737}
   let d=.052+.258*u
   let angle=theta+k*(a+w*(v*2-1)/d)
   let x=.084+.056*Math.sin(u*PI)+h+.016*Math.sin(v*PI)
   return [k*x*m,d*m*Math.sin(angle),d*m*Math.cos(angle)]
  }
  q.add(lod?(cut===9||cut===8?7:6):16,lod?2:5,(u,v)=>arm(u,v),dye[col],{mode:WASH,shade:id===5?rim:mid})
  if(!lod){
   q.add(13,2,(u,v)=>arm(.134+u*.721,.5+(v-.5)*Math.sin(PI*u)*.47,.005),dye[shade])
   if([0,1,3,5,6,9].includes(id)||cut===5||cut===9)q.add(18,2,(u,v)=>{
    let t=.328+u*.672,d=t*.258+.052
    let a=theta+k*(spin*t+bend*Math.sin(t*PI)+.348+(v-.5)*.115*Math.sin(u*PI))
    return [k*(.105+.021*u)*m,d*m*Math.sin(a),d*m*Math.cos(a)]
   },dye[shade],{shade:dye[col],mode:DRY})
  }
 }
 if(id===27)for(let sign of [-1,1]){
  const path=(u,v)=>{
   let a=PI*(u*.91+.054)
   let d=(.086+.178*v)*m
   return [k*(.05+.044*Math.sin(a))*m,sign*d*Math.sin(a),sign*d*Math.cos(a)]
  }
  q.add(lod?9:20,lod?3:6,path,ink,{shade:mid,mode:WASH})
  q.add(lod?8:19,2,(u,v)=>path(.064+u*.883,.56+v*.139+.163*Math.sin(u*PI*2)).map((a,j)=>j?a:a+k*.006),rim,{mode:DRY,shade:pale})
 }
 q.oval([k*.082*m,0,0],[.058*m,.081*m,.081*m],soot,{n:lod?8:16,m:lod?4:7})
 band(.124,.063,.011,dye[col],{depth:.013,n:lod?8:19})
 q.oval([k*.143*m,0,0],[.016*m,.044*m,.044*m],dye[shade],{shade:rim,mode:WASH,n:lod?7:12,m:lod?4:6})
 if(!lod){
  // A split enamel line on the inset collar, in the wheel's own pitch.
  for(let j=0;j<Math.min(n,8);j++){
   let a=TAU*j/Math.min(n,8),sweep=TAU/Math.min(n,8)
   q.add(7,2,(u,v)=>{
    let t=a+(u*.66+.14)*sweep,R=m*(.054+.006*Math.sin(PI*u)*(v-.42))
    return [k*m*(.149+.002*Math.sin(PI*v)),R*Math.sin(t),R*Math.cos(t)]
   },j%2?mid:rim,{shade:pale,mode:TRACE})
  }
 }
 // Keep rigid wheel vertices separate from every animated body stroke.
 for(let i=0;i<q.soul.length;i+=3)q.soul[i]=-1
 return q.build()
}
export function canopy(b,profile,o={}){
 const [soot,ink,tone,pale,edge]=inks[b.id]
 let {arch=1.93,rail=ink,glaze=tone,fine=edge,open=false}=o
 b.ridge(profile,glaze,{mode:WINDOW,shape:arch})
 const skin=curve(profile)
 b.pair(()=>{
   const point=(t,w,offset=.0,r=.015)=>{
    let [z,x,y,h,d]=skin(t)
    return [x*w,y+h*Math.pow(w,arch)+offset,z+(d||0)*w*w,r]
   }
   const railPts=(off=.0,n=.97)=>Array.from({length:21},(_,j)=>point(j/20,n,off,.004+.031*Math.sin(PI*j/20)**.679))
   b.line(railPts(),rail,.024)
   if(!b.lod)b.line(railPts(.021,.939).map(p=>[...p.slice(0,3),p[3]*.253]),fine,.009)
   if(!open){
    const archPts=Array.from({length:17},(_,j)=>{
     let u=j/16,t=.131+.783*u,d=.955-.391*Math.sin(u*PI)
     return point(t,d,.008,.006+Math.sin(u*PI)**1.31*.042)
    })
    b.ribbon(archPts,rail,{axis:'x',shade:fine,mode:DRY,n:b.lod?18:54})
   }
 })
 if(!open){
  const [z,w,h]=skin(.5)
  if(o.spine)b.ribbon([.35,.43,.51,.634,.73,.83].map((v,i)=>{
   let row=skin(v)
   return [0,row[2]+.012,row[0],[.003,.059,.08,.063,.036,.002][i]]
  }),o.spine,{mode:DRY})
 }
}
export function baseWash(b,span=.628,h=.447,tail=2.028){
 const [soot,ink,tone,pale,edge]=inks[b.id]
 b.ridge([[-2.137,.052,.279,-.06],[-1.746,span*.744,.349,-.117],[-.81,span,.514,-.234],[.114,span*.87,h,-.241],[1.051,span*.939,.559,-.221],[1.8,span*.853,.446,-.149],[tail,span*.517,.396,-.17]],ink,{shade:soot})
 b.ridge([[-2.169,.081,.211,.017],[-1.66,span*.836,.169,.061],[-.496,span*.994,.132,.094],[.833,span,.135,.089],[1.892,span*.719,.167,.093],[tail,.198,.306,.0]],soot)
}
export function signature(b,y=.438,z=2.224,w=.297){
 const [soot,ink,tone,pale,edge]=inks[b.id]
 // The last stroke carries the signature. Let it turn up at the
 // leading edge and split into a few fine hairs behind the red seal.
 let sign=b.id%2===0?1:-1
 b.add(b.lod?17:33,b.lod?4:9,(u,v)=>{
  const t=2*u-1,x=t*w,tip=Math.pow(Math.abs(t),4)
  const pressure=1-tip*(.5+.113*Math.sin(9*v+u))
  return [x+.041*tip*(v-.5),y+w*(.612*(v-.5)*pressure+.035*sign*t-.019*Math.sin(4.6*u)),z-.049*t*t+.016*(v-.5)]
 },soot,{mode:SCRIPT,shade:ink})
 if(!b.lod)for(let k=0;k<3;k++){
  let r=k-1
  b.ribbon([[.548*w,y+.026*r,z-.013,.004],[.864*w,y+.026*r+.003,z-.032,.009],[(1.231+k*.081)*w,y+.044*r+.018,z-.079,.001]],k===1?ink:soot,{axis:'y',mode:DRY,n:6,m:2,wind:.017})
 }
}
export function seam(b,A,c,w=.014,extra={}){
 let points=A.map((a,i)=>[...a.slice(0,3),a[3]??w*Math.pow(Math.sin(PI*(i+.075)/(A.length-.85)),.532)])
 b.line(points,c,w,extra)
}
export function lights(b,front,rear,fc='#fff8db',rc='#ff321c'){
 b.pair(()=>{
  seam(b,front,fc,.022,{mode:LIGHT})
  seam(b,rear,rc,.026,{mode:STOP})
 })
}
