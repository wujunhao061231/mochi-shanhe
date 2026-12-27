// 玉垒山的背斜。每块岩体共享断面的错层，不使用拍平的山或树剪影。
// 轮廓按一组高低不同的自然岩层切分。远处保留错层，近处补棱线和青苔。
import {PI,TAU} from '../util.js'
import {mix,rng,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,carved,chain,relief} from '../world/toolkit.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {cane,pair,tea,ochre,pebble,grain,reed,boulder,stone} from './cobble.js'
const {abs,min,max,floor,sin,cos,sqrt,ceil,pow,hypot}=Math
export const face=25,brush=26,grass=27,petal=28,dart=29
const colourBands=[
 ['#345358','#475457','#4b6863','#849073','#888871'],
 ['#414c42','#595544','#796f54','#838164','#84914d'],
 ['#324544','#455051','#507165','#729178','#939564'],
 ['#354744','#4c564e','#6d7466','#948871','#879558']
]
function shale(b,id){
 const R=rng(98112+id*1493)
 const n=23,turn=R()*.773,a=.031+R()*.121,taper=.179+R()*.309
 const pure=i=>Math.sign(i)*pow(abs(i),.69)
 const profile=Array.from({length:n},(_,i)=>{
  let t=TAU*(i+.241*(R()-.5))/n
  return {v:pure(cos(t)),w:pure(sin(t)),d:.91+R()*.193,e:1+.143*cos(t*4+turn),y:(R()-.5)*.167,s:R()}
 })
 const band=colourBands[id],rows=[],edges=[]
 
 for(let j=0;j<4;j++){
  const level=.144+.196*j+R()*.123,w=1.033-.319*level
  if(j===0)rows.push([-.23,.87,0],[-.011,.913,1])
  const side=turn>.41?.624:1
  rows.push([level-.042,w-.037*side,1],[level-.009,w,2],[level+.012,w*(.972+.083*R()),2],[level+.034,w-.056,3])
 }
 rows.push([.894,min(.734,taper+.076),2],[.953,taper,3],[.991,.232,4],[1,0,4])
 const point=(k,i)=>{
  const [h,r]=rows[k]
  const l=profile[i%n]
  const w=r*l.d*(.945+.058*sin(i*4.138+h*9.453)+.096*cos(i*1.184+h*7.47))
  const step=sin(3.518*h+i*.081)*.051+sin(8.288*h+i*.547)*.023
  const x=w*l.v*(1.+.051*sin(5.811*h))+.15*h*cos(turn)
  const y=h+min(.976,r)*(a*l.v+l.y*.365+.04*l.w+step)
  const z=w*l.w*l.e-.068*h
  return [x,y,z]
 }
 let thin=[]
 for(let i=0;i<n;i++)for(let j=1;j<rows.length;j++){
  const j0=j-1
  let s=.74+.131*profile[i].s+.146*rows[j][0]+.04*cos(j*3.28)
  const p=point(j0,i),q=point(j0,i+1),u=point(j,i+1),v=point(j,i)
  let col=rows[j][2]
  if(j<17&&col===3)col=profile[i].s>.713?3:profile[i].s<.23?1:2
  if(j<17&&col===1)col=2
  let colour=band[col]
  b.quad(p,v,u,q,colour,s,face,[i,j0,i,j,i+1,j,i+1,j0])
  const base=b.v.length/3-4
  if(j===1||j%4===0||j===18||j===rows.length-1){
   let t=j===1?base:thin[i]
   const start=j===1?base:t
   if(!b.farLedges)b.farLedges=[]
   b.farLedges.push(start,base+1,base+2,start,base+2,start+3)
   thin[i]=base+4
  }
  if(rows[j][2]===3&&i%3!==1)edges.push([p,q,u,v])
 }
 b.detail=true
 for(let [a,d,e,h] of edges){
  const c=R()<.55?'#97a458':'#526c4a'
  if(R()<.7){
   const at=(u,v)=>[0,1,2].map(k=>mix(mix(a[k],d[k],u),mix(h[k],e[k],u),v)*(k===1?1:1.003))
   const s=R()*.4
   b.quad(at(s,.068),at(s,.443),at(.976,.372),at(.732,.101),c,.85+R()*.148,grain)
  }
 }
 b.detail=false
}

// 中景梢头。留一条连续的树干和每层枝脊，远处同样能读到树的立体轮廓。
// 水边薄绿，背阴处压青，花坡间空出大片山脊给远景。
const hues=[
 ['#163d37','#275845','#477845','#729248','#a5ad52'],
 ['#143f3a','#1b5443','#275d54','#547854','#77854d'],
 ['#133732','#193f37','#1b5744','#337052','#65834a'],
 ['#433b31','#694736','#a34538','#d38065','#efb78e']
]
function cushion(b,R,p,r,h,angle,colors,light,floral){
 const [x,y,z]=p,ring=[]
 const n=8
 for(let i=0;i<n;i++){
  const a=TAU*i/n+angle
  const w=.841+R()*.268
  let d=r*w*cos(a),e=r*w*sin(a)
  ring.push([x+d,y+h*(R()-.446)*.58,z+e])
 }
 let top=[x+r*.273*cos(angle),y+h*.799,z+r*.119*sin(angle)],foot=[x,y-h*.669,z]
 const below=colors[light],above=colors[light+1]
 for(let i=0;i<n;i++){
  const a=ring[i],c=ring[(i+1)%n]
  b.quad(foot,a,top,c,i%3?above:below,.82+R()*.294,brush)
 }
 const detail=b.detail
 b.detail=true
 for(let i=0;i<8;i++){
  const a=ring[i],c=ring[(i+1)%n]
  const du=R(),k=i%3?1:0
  const pos=a.map((v,t)=>mix(v,c[t],du))
  const centre=pos.map((x,j)=>mix(x,top[j],R()*.16))
  const colour=colors[min(4,light+(i%3?1:2))]
  const at=(v,dy,u)=>[centre[0]+r*v,centre[1]+h*dy,centre[2]+r*u]
  b.quad(at(.23,0,0),at(.241,.077,.13),at(-.15,.267,.062),at(-.31,-.153,-.14),colour,.841+R()*.233,brush)
  if(floral){
   for(let q=0;q<3;q++){
    let f=R()*.429
    let a=.061+R()*.108
    b.quad(at(f-a,-a,.06),at(f,a*1.19,.123),at(f+a,a*.38,.059),at(f,-a,-.034),q?'#f8be9a':'#d77c5c',.832+.154*R(),petal)
   }
  }
 }
 b.detail=detail
}
function grove(b,i){
 const R=rng(47132+i*326),tree=i%4,C=hues[tree],slim=tree===2
 let count=slim?4:3
 let near=[]
 for(let j=0;j<count;j++){
  const yaw=j*TAU/count
  const x=cos(yaw)*2.416,z=sin(yaw)*2.527
  const height=(slim?13.17:9.467)*(.694+R()*.456)
  const limb=(v,dx=0,dz=0)=>[x+v*(.747+cos(yaw)*.617)+dx,v*height,z+v*1.227+dz]
  let p=limb(-.46),base=limb(.236),head=limb(.765)
  chain(b,[p,base,head],tree===3?'#562d21':'#443226',.257,5,skin.wood)
  const size=slim?1.554:2.56
  for(let k=0;k<(slim?7:5);k++){
   const q=R()+k*2.3968,u=k/6,span=size*(1-u*.546)
   const v=slim?.28+k*.106:.41+k*.112
   const branch=limb(v+.073,cos(q)*span*.871,sin(q)*span)
   b.detail=k>2
   beam(b,limb(v-.141),branch,.098,'#523c2b',.039,4,skin.wood)
   b.detail=false
   cushion(b,R,branch,span*(.841+.332*R()),span*(slim?.887:.541),q,C,1+(u>.626?1:0),tree===3)
  }
  cushion(b,R,limb(.936),slim?1.036:1.868,slim?1.476:1.193,yaw,C,tree===3?3:2,tree===3)
 }
}
export function upriseModels(make){
 for(let j=0;j<4;j++){
  make('mj_stone'+j,b=>shale(b,j))
  make('mj_grove'+j,b=>grove(b,j))
 }
}

export function mountains(o){
 const R=rng(69377),trees=courtyards(o,1464)
 const {at,near,free,pos,sampleLot,occupied,clear,depth,t}=o
 const sculpt=(s,k,d,w,h,deep,c=2,hero=false,route=0)=>{
  const p=pos(s,k,d,0,route),yaw=p.theta+.21*(R()-.5)
  const h0=depth(p)
  if(h0< -1.72&&!hero)return
  if(!clear.rim(p,1.425*max(w,deep)+1.13)||!free(p,max(w,deep)*.686))return
  let [base,high]=sampleLot(p,yaw,w*1.387,deep*1.568)
  // 回头弯的外岸能从正下方看到岩石。让下端延伸到靠路面的坡脚。
  const under=!route&&t.hairpins?.some(a=>s>a.enter-46&&s<a.leave+46)
  const toe=under?depth(beside(p,yaw,0,0,deep*.773)):h0
  const start=hero?min(base,p.y-.77):min(h0-h*.276,.62*h0+.38*base-.561,under?min(base,toe)-.813:h0)
  if(start>p.y+51||p.y-h0>63)return
  p.y=start
  const height=(hero?h:h*.649)+max(0,h0-start)
  at('mj_stone'+c,p,yaw,w,height,deep)
  free(p,max(w,deep)*.761,true)
  const crown={x:p.x+.14*w,y:p.y+height-.538,z:p.z-.08*deep}
  if(height>10&&w>6.471&&R()<.477&&clear.rim(crown,7.481)){
   const scale=clamp(.081*w,.692,1.39)
   at(R()<.68?'tree_cloudPine':'tree_juniper',crown,yaw+R()*TAU,scale)
  }
  for(let j=0;j<(hero?5:3);j++){
   const a=beside(p,yaw,w*(R()-.5)*1.46,0,deep*(.664+.362*R()))
   const z=h0+(p.y-h0)*.164
   const foot=depth(a)
   const wide=min(w*.543,.46*deep)*(.541+.73*R())
   if(!clear.rim(a,1.474*wide+1.2)||!free(a,wide*.361))continue
   a.y=min(foot,start+height*.54)-wide*.436
   if(a.y< -16.5)continue
   at('mj_scree'+floor(4+R()*3),a,yaw+.63*R(),wide,wide*(.877+1.366*R()),wide*.782)
  }
  return true
 }
 // 由内向外写，大崖面先取地，以下道路最近边界限制侧深。
 for(let [a,b,k,r=0,high=1,c=0] of [
  [1113,1514,1,0,.71,1],[2651,2880,1,0,.88,2],[3001,3452,1,0,1.13],[3662,4006,1,0,.94,1],
  [4571,5001,-1,0,.87],[5016,5318,-1,0,.95,2],[5656,5834,1,0,.733,1],
  [5906,6094,-1,0,1.33,2],[6011,6564,1,0,1.24],[6163,6485,-1,0,1.12,3],
  [6278,6425,1,4,.796],[6594,6994,-1,0,1.328],[7208,7458,-1,0,1.118,3],
  [7481,7998,-1,0,1.049,2],[8141,8376,1,0,.958,1],[8003,8188,-1,6,.688,3],
  [9356,9532,-1,0,.866,1],[9490,9778,1,0,1.23],[9711,9948,-1,0,1.385],
  [10336,10749,-1,0,.786,2],[10776,11204,-1,0,.766,1],[11481,11845,1,0,.67,2]
 ]){
  for(let s=a;s<b;s+=15.416+17.32*R()){
   let w=(6.923+R()*10.078)*high,d=w*(.633+.426*R())
   let offset=max(w,d)*1.52+R()*19.656
   sculpt(s,k,offset,w,(9.641+R()*15.344)*high,d,R()<.63?c:floor(4*R()),true,r)
  }
 }
 for(let s=17;s<t.L;s+=11.119+13.627*R()){
  let hill=s>=5730&&s<8426||s>=9307&&s<=10045
  let k=R()<.5?1:-1
  const w=6.17+R()*12.83
  sculpt(s,k,54.837+R()*82,w,(9.13+18.719*R())*(hill?1.557:1),w*(.64+.371*R()),floor(R()*3))
 }
 function populate(a,k,d,sz,kind,n){
  for(let j=0;j<n;j++){
   let s=a+17.756*(R()-.5),p=pos(s,k,d+(R()-.4)*16.14)
   let height=depth(p),v=sz*(.69+.713*R())
   if(height<.19||height-p.y>89||!clear.rim(p,9.84*v+1)||!free(p,4.061*v))continue
   let dir=TAU*R(),[bottom,top]=sampleLot(p,dir,3.673*v,3.67*v)
   if(top-bottom>7.721*v)continue
   p.y=min(height-.266,bottom+.32*v)
   at('mj_grove'+kind,p,dir,v,v*(.839+.325*R()),v)
   free(p,2.976*v,true)
  }
 }
 for(let s=0;s<t.L;s+=8.54+17.149*R()){
  const hill=s>5691&&s<8428||s>=9317&&s<9984
  const bank=s>1769&&s<3017||s>3377&&s<5646
  const garden=s<1685||s>10413
  for(let k of pair){
   let distance=22+R()**.816*(hill?118:bank?121:91)
   const species=R()<.087&&garden?3:R()<.367?0:R()<(hill?.69:.34)?2:1
   populate(s,k,distance,1.073+.291*R(),species,hill?6:4)
  }
 }
 for(let s=0;s<t.L;s+=10.166+14.517*R()){
  const high=s>5687&&s<8441||s>9361&&s<10112
  for(let k of pair){
   if(R()<(high?.152:.363)||near(s,k,9))continue
   const p=pos(s,k,7+R()*15.714)
   const h=depth(p)
   if(h<p.y-23||h>p.y+14)continue
   let kind=high?R()<.66?'cloudPine':'juniper':R()<.409?'lotusWillow':R()<.37?'plum':R()<.55?'cloudPine':'juniper'
   let sc=(7.472+R()*6.58)*(high?1.04:.946)
   if(kind==='juniper')sc*=1.617
   if(!trees.plant(p,kind,sc))continue
   free(p,max(1.79,sc*.222),true)
   for(let j=0;j<1+2*R();j++){
    let q=beside(p,p.theta,(R()-.5)*17,0,-3-7.416*R())
    let n=depth(q),v=R()*.538+.527
    if(n<-.34||abs(n-h)>6||!clear.rim(q,6.6*v)||!free(q,1.16*v))continue
    q.y=n-v*.968
    at('mj_grove'+(R()<.4?0:1),q,R()*TAU,v*.738,v*.683,v*.738)
   }
  }
 }
}

