import {nearMedian} from '../journeys/scrollRoad.js'
import {coloursOf} from '../journeys/atlas.js'
// The material of a raised path carries beyond the wheel tracks. A landing
// has bitt posts, a terrace path a low kerb, a hanging span a sagging hawser.
// Distances in this plan are measured on the centreline, including branches.
import {edge} from '../forks.js'
import {dividers} from './splitter.js'
import {skin} from '../craft.js'
import {nearCut} from '../crossings.js'

const margins=[
 [[0,'red'],[367,'jade'],[867,'moss'],[1413,'jade'],[1878,'moss'],[2112,'rope'],[2411,'jade'],[2898,'moss'],[3488,'jade'],[3884,'bamboo'],[4281,'moss'],[4705,'red'],[5271,'jade'],[5448,'cloud'],[5941,'trestle'],[6091,'moss'],[6261,'jade'],[6532,'bamboo'],[6854,'moss'],[7148,'jade'],[7441,'rope'],[7963,'jade'],[8319,'red']],
 [[0,'red'],[184,'ochre'],[416,'rope'],[948,'sandstone'],[1424,'red'],[2021,'rope'],[2433,'ochre'],[2858,'sandstone'],[3254,'ochre'],[3814,'red'],[4299,'sandstone'],[4655,'bamboo'],[5150,'rope'],[5633,'red'],[6130,'ochre'],[6538,'red'],[6854,'sandstone'],[6987,'jade'],[7164,'red'],[7710,'jade'],[7980,'red'],[8372,'jade'],[8657,'rope'],[9188,'red'],[9500,'rope'],[9703,'jade'],[9928,'red']],
 [[0,'paint'],[237,'dune'],[1193,'ochre'],[1703,'paint'],[2008,'dune'],[2188,'rope'],[2370,'paint'],[2735,'dune'],[3737,'ochre'],[4030,'paint'],[4591,'ochre'],[4966,'dune'],[5397,'paint'],[5786,'dune'],[6814,'rope'],[7147,'ochre'],[7458,'paint'],[7840,'rope'],[8051,'ochre'],[8182,'dune'],[9107,'ochre'],[9362,'paint'],[9611,'sandstone'],[9861,'dune'],[9936,'paint'],[10126,'rope'],[10451,'dune'],[10655,'paint']],
 [[0,'wall'],[865,'snow'],[1737,'wall'],[2629,'frost'],[2831,'snow'],[3341,'wall'],[4193,'snow'],[4679,'frost'],[5494,'wall'],[5587,'frost'],[5732,'wall'],[5930,'snow'],[6751,'wall'],[7076,'frost'],[7176,'weir'],[7449,'snow'],[7879,'wall'],[8011,'frost'],[8131,'wall'],[8385,'snow'],[8768,'wall'],[9027,'snow'],[9646,'frost'],[9952,'snow'],[10018,'frost'],[10486,'snow'],[10516,'frost'],[10902,'wall'],[11181,'snow'],[11405,'wall']],
 [[0,'slate'],[193,'rope'],[531,'bamboo'],[844,'rope'],[1058,'slate'],[1398,'moss'],[2033,'slate'],[2577,'bamboo'],[2903,'moss'],[3230,'rope'],[3713,'slate'],[4459,'moss'],[4636,'porcelain'],[5288,'rope'],[5518,'slate'],[5937,'moss'],[6306,'slate'],[6659,'rope'],[7104,'slate']],
 [[0,'red'],[435,'moss'],[1156,'chain'],[1591,'slate'],[2240,'ochre'],[2454,'moss'],[2985,'slate'],[3370,'chain'],[4088,'red'],[4402,'slate'],[5051,'ochre'],[5580,'moss'],[5955,'chain'],[6812,'slate'],[7445,'moss'],[8177,'chain'],[8916,'ochre'],[9301,'red']],
 [[0,'ochre'],[217,'trestle'],[991,'moss'],[1327,'bamboo'],[1762,'moss'],[2172,'trestle'],[2795,'ochre'],[3099,'moss'],[3408,'chain'],[4083,'bamboo'],[4575,'moss'],[5303,'slate'],[5778,'trestle'],[6249,'paint'],[6526,'trestle'],[6821,'moss'],[7281,'slate'],[7567,'chain'],[8199,'moss'],[8578,'bamboo'],[9016,'slate'],[9685,'trestle'],[10065,'ochre']],
 [[0,'cloud'],[636,'slate'],[1224,'chain'],[1681,'cloud'],[2634,'moss'],[2952,'slate'],[3631,'chain'],[4251,'red'],[4678,'slate'],[5368,'cloud'],[6355,'chain'],[6696,'cloud'],[7425,'slate'],[7847,'cloud'],[8831,'yunlan'],[9315,'slate'],[9451,'red'],[9907,'cloud'],[11027,'chain'],[11611,'cloud']],
 [[0,'port'],[689,'sandstone'],[1097,'rope'],[1750,'port'],[1891,'rope'],[2333,'jade'],[2791,'rope'],[3098,'tide'],[5983,'rope'],[6443,'sandstone'],[7128,'port'],[7990,'jade'],[8573,'rope'],[9408,'port']],
 [[0,'cane'],[720,'rope'],[1091,'cane'],[1638,'earth'],[2504,'bamboo'],[3250,'earth'],[3687,'trestle'],[3919,'cane'],[4573,'earth'],[5369,'cane'],[6018,'bamboo'],[6884,'trestle'],[7171,'cane'],[7958,'earth'],[8980,'cane'],[9480,'bamboo'],[10116,'earth'],[10681,'cane'],[10910,'rope'],[11354,'cane']],
 ...coloursOf('banks')
]
const cuts=[
 ['bamboo','jade','moss','trestle'],
 ['red','ochre','bamboo','sandstone','red'],
 ['dune','ochre','paint','paint','rope'],
 ['wall','frost','snow','wall','snow','frost','frost'],
 ['rope','bamboo','slate','rope','moss'],
 ['trestle','chain','slate','chain','trestle','ochre','moss'],
 ['chain','bamboo','chain','rope','trestle','ochre','trestle'],
 ['chain','moss','slate','cloud','red','cloud'],
 ['port','rope','tide','tide','rope','sandstone','chain'],
 ['trestle','earth','chain','bamboo','cane','cane','bamboo','trestle','cane'],
 ...coloursOf('edges')
]
const styles={
 yunlan:['liftCap',5.687,'lan','#a5381b','#edae52',[.957,1.013,1.054]],
 red:['post',5.87,'lacquer','#a63c26','#e2b568',[1.016,.978,.946]],
 port:['post',5.76,'lacquer','#853726','#e3b872',[1.08,.972,.891]],
 cobalt:['lotusFlask',6.385,'stone','#a5bdca','#305589',[1.041,1.057,1.091]],
 porcelain:['stoneBud',4.81,'stone','#b7bdb7','#e5dec7',[1.059,1.081,1.096]],
 jade:['floret',5.22,'stone','#bfcac0','#e7e5c7',[.885,1.1,1.105]],
 moss:['marker',9.07,'low','#5b6757','#97a07c',[.821,.949,.887]],
 rope:['bitt',6.6,'rope','#674936','#cea168',[1.079,.987,.934]],
 sandstone:['dafo',5.24,'stone','#bb9976','#e9d0a9',[1.0,.978,.942]],
 ochre:['marker',7.04,'low','#826552','#c59974',[1.08,.97,.903]],
 paint:['finial',6.013,'lacquer','#176b64','#dbac55',[.961,1,1.006]],
 dune:['stake',9.26,'drift','#c28a55','#efbf80',[1.11,1.086,.997]],
 weir:['crenel',3.472,'wall','#58708d','#e1ecf2',[.947,1.058,1.127]],
 wall:['crenel',3.57,'wall','#5d7193','#dbe6f3',[.92,1.056,1.135]],
 snow:['crenel',4.35,'snow','#485d77','#dbe6f3',[1.29,1.28,1.146]],
 frost:['pin',5.28,'rope','#3f4048','#cfb88e',[.853,.986,1.121]],
 slate:['pillar',5.98,'stone','#737779','#b1b6b5',[.948,.991,1.096]],
 bamboo:['twine',5.03,'reed','#8b793d','#bba65e',[.994,1.057,.925]],
 chain:['pin',6.78,'rope','#393136','#b4884d',[.939,.92,1.057]],
 trestle:['bitt',4.12,'lumber','#553626','#ad7148',[.862,.914,.869]],
 cloud:['bud',6.56,'stream','#d6cacd','#f4c491',[1.12,1.068,1.218]],
 tide:['pearlPost',6.11,'stream','#3c8a80','#e1cda1',[.82,1.04,1.039]],
 cane:['post',5.64,'reed','#795333','#cb9551',[1.09,.971,.897]],
 earth:['stake',8.22,'low','#746242','#ae9463',[.982,1.016,.905]]
}
const stock={}
for(let [key,[post,step,form,color,accent,tint]] of Object.entries(styles))
 stock[key]={post,step,form,color,accent,tint,key}
export function parapet(t,s,fork=null){
 if(fork?.name==='鹭洲桥'&&s<fork.feature.end*fork.spacing)return stock.porcelain
 if(fork)return stock[cuts[t.id][fork.id-1]]
 const list=margins[t.id]
 for(let j=list.length-1;j>0;j--)if(s>=list[j][0])return stock[list[j][1]]
 return stock[list[0][1]]
}
export function joinBanks(t){
 for(let [s] of margins[t.id])t.changes.add(Math.ceil(s/t.step))
}
export function bankUprights(t,at){
 const room=dividers(t)
 const lay=(start,end,style,f=null)=>{
  const step=style.step,a=f?.s||0,scale=f?.scale||1,route=f?.id||0
  let dist=f&&start===0?step:start
  for(;dist<end-.45;dist+=step){
   const s=a+dist/scale
   if(nearCut(t,s,route,.9,.9))continue
   if(t.id===11&&!f&&s>8693.7&&s<9192.7)continue
   let p=t.sample(s,0,0,{},route)
   if(p.wash>.32)continue
   for(let k of [-1,1]){
    if(!f&&nearMedian(t,s,k,38))continue
    if(f){
     if(dist<16.5&&k===-f.side||dist>f.len-21.84&&k===-f.exitSide)continue
    }else if(t.forks.some(g=>g.side===k&&s>g.s-6.31&&s<g.s+20.98||g.exitSide===k&&s<g.e+7.21&&s>g.e-22.15))continue
    const sep=room(route,Math.round(f?dist/f.spacing:s/t.step),k)
    if(sep&&sep.free<(style.post==='crenel'?1.122:.534))continue
    let wall=style.post==='crenel',dx=wall?(t.id===3?.664:.606)+Math.max(0,p.bank*k)*2.302:t.id>=10?.346+Math.max(0,p.bank*k)*1.131:t.id===3?.343:t.id===2?(style.post==='stake'?.265:style.post==='bitt'?.316:.384):style.post==='stake'?.303:t.id===0?style.form==='stone'?.383:.339:t.id===1?.418:t.id===7?.395:t.id>=5?.427+Math.max(0,p.bank*k)*1.276:t.id===4?(style.form==='stone'?.354:style.post==='bitt'?.325:.349)+Math.max(0,p.bank*k)*1.376:.234,q=t.sample(s,k*(edge(p,k)+dx),0,{},route)
    // A long merlon must turn with the edge as a lane fans out.
    let thick=wall?1:f ? .917 : 1
    if((t.id===0||t.id===1||t.id===2||t.id>=4)&&!wall){
     // Keep the whole cap outside the tyre envelope where a branch tapers.
     const lw=.391*thick
     let margin=0
     for(let d of [-lw,lw]){
      let q1=t.sample(s+d/scale,0,0,{},route)
      margin=Math.max(margin,edge(q1,k)-edge(p,k))
     }
     if(margin>.39)continue
     if(margin>.025){dx+=margin;q=t.sample(s,k*(edge(p,k)+dx),0,{},route)}
    }
    if(wall){
     let rim=d=>{
      let u=s+d/scale,x=t.sample(u,0,0,{},route)
      return t.sample(u,k*(edge(x,k)+dx),0,{},route)
     }
     let b=rim(-1.265),a=rim(1.265),run=Math.hypot(a.x-b.x,a.z-b.z)
     if(run>3.83)continue
     q.heading=Math.atan2(a.x-b.x,b.z-a.z)
     q.pitch=Math.atan2(a.y-b.y,run)
     const tapered=f&&((k===-f.side&&dist<41)||(k===-f.exitSide&&dist>f.len-46))
     if(tapered)continue
    }
    if(!f&&(t.id===0&&s>=7441&&s<=7963||t.id===2&&s>=5550&&s<=5839))q.moor={s,x:k*(edge(p,k)+dx)}
    let narrow=wall&&(k*p.curve>.00251||style.form==='snow'&&(k<0||Math.sin(dist*.074)<-.317))
    if(t.id===3&&!route&&k<0&&s>=552&&s<945)continue
    const relief=wall?Math.floor((Math.sin(dist*1.671+route*2.311+k)+1)*1.499):0
    const form=wall?(narrow?'halfCrenel':'crenel')+(relief||''):style.post
    at(form,q,-q.heading,thick,(1-p.wash)*(style.form==='snow'?.914:1),wall&&style.form==='snow'?1.23:thick,t.id===2?0:t.id===7?q.bank*.121:q.bank,t.id===2?0:q.pitch)
    if(wall&&!narrow&&Math.sin(dist*2.731)>.751){
     let tip=t.sample(s,k*(edge(p,k)+1.019),1.973,{},route)
     at('iceFingers',tip,-tip.heading,1,.927,1,tip.bank,tip.pitch)
    }
   }
  }
 }
 const parts=margins[t.id]
 for(let i=0;i<parts.length;i++)lay(parts[i][0],parts[i+1]?.[0]||t.L,stock[parts[i][1]])
 for(let f of t.forks){
  if(f.name==='鹭洲桥'){
   lay(0,f.spacing*f.feature.launch,stock.porcelain,f)
   lay(f.spacing*f.feature.end,f.len,stock.rope,f)
  }else lay(0,f.len,parapet(t,0,f),f)
 }
}
export function reliefPosts(make,p,id){
 const needed=new Set([...margins[id].map(r=>r[1]),...cuts[id]].map(name=>stock[name].post))
 for(let [post,c,band] of [['pillar','#768281','#a7ada9'],['floret','#b5c1b5','#eae7cc'],['dafo','#c1a48b','#f1d4a6']]){
  if(!needed.has(post))continue
  make(post,b=>{
   b.clad(skin.rock,0,-.37,0,.635,.761,.629,c,.902,.878)
   b.clad(skin.wall,0,.386,0,.423,.794,.416,c,.929)
   b.prism(0,.975,0,.521,.084,.525,band)
   b.prism(0,1.084,0,.528,.126,.535,c,1.152,.736)
   if(post==='floret'){
    b.pole(0,0,1.209,.193,.135,c,.21,8)
    b.pole(0,0,1.399,.193,.21,band,.023,8)
   }else b.prism(0,1.196,0,.384,.097,.389,band,1,.69)
  })
 }
 if(needed.has('lotusFlask'))make('lotusFlask',b=>{
  const blue='#234174',milk='#e4efee'
  b.clad(skin.brick,0,-.762,0,.643,1.226,.64,'#516579',.94,.87)
  b.clad(skin.wall,0,.4,0,.394,.676,.398,'#99b7cc',1,.93)
  for(let [h,w,c] of [[.376,.524,blue],[.45,.49,milk],[.694,.433,blue],[.972,.498,milk],[1.041,.49,blue]])b.prism(0,h,0,w,.076,w,c)
  // Plum-vase finial, wheel thrown foot, broad shoulders, short neck.
  let rings=[[1.072,.148,blue],[1.119,.149,milk],[1.224,.125,blue],[1.257,.141,milk],[1.36,.211,blue],[1.428,.223,milk],[1.488,.19,milk],[1.544,.071,blue],[1.601,.082,milk],[1.623,.099,milk],[1.634,0]]
  for(let i=1;i<rings.length;i++){
   let [h,r,c]=rings[i-1],[top,R]=rings[i]
   b.pole(0,0,h,top-h,r,c,R,9)
  }
 })
 if(needed.has('marker'))make('marker',b=>{
  b.clad(skin.rock,0,-.274,0,.487,.866,.73,p.rock,1.19,.77)
  b.clad(skin.wall,0,.577,0,.392,.088,.586,p.stone)
  b.prism(0,.644,0,.401,.064,.611,p.stone,.73,.892)
 })
 if(needed.has('bitt'))make('bitt',b=>{
  b.pole(0,0,-.44,1.701,.206,'#623923',.201,8,skin.wood)
  b.pole(0,0,1.257,.048,.208,'#ad7c50',.001,8)
  for(let y of [.375,.92,1.019])b.pole(0,0,y,.082,.23,'#bd9558',.23,8)
 })
 if(needed.has('pin'))make('pin',b=>{
  let c=id===3?'#6c5a52':'#684837'
  b.clad(skin.rock,0,-.273,0,.598,.611,.621,p.rock,1.13,.827)
  b.pole(0,0,.285,1.042,.148,c,.122,6,skin.wood)
  b.pole(0,0,1.061,.106,.172,p.rim,.151,6)
  b.pole(0,0,1.279,.151,.135,id===3?'#e8f3f6':p.stone,.011,6)
 })
 if(needed.has('stake'))make('stake',b=>{
  b.clad(skin.wood,0,-.345,0,.245,1.391,.279,'#6c4624',1,.836)
  b.prism(0,.756,0,.25,.198,.276,id===2?'#286960':'#902e1e')
  b.prism(0,.955,0,.251,.036,.275,p.rim)
  if(id===2){
   b.pole(0,0,.69,.057,.183,'#cc863e',.167,6)
   b.pole(0,0,1.029,.124,.133,'#d88639',.043,7)
   b.pole(0,0,1.143,.094,.05,'#efd391',.011,6)
  }
 })
 if(needed.has('twine'))make('twine',b=>{
  for(let z of [-.109,.105])b.pole(0,z,-.46,1.727,.124,'#856e41',.114,7,skin.wood)
  for(let y of [.34,.796,1.08])b.pole(0,0,y,.127,.237,'#4b3721',.233,8)
  b.pole(0,0,1.256,.041,.231,'#c2af67',.002,8)
 })
 if(needed.has('finial'))make('finial',b=>{
  b.clad(skin.rock,0,-.3,0,.573,.92,.651,'#a45535',1,.827)
  b.prism(0,.586,0,.441,.715,.452,'#176157')
  b.prism(0,1.113,0,.49,.165,.484,p.rim,1,.87)
  b.pole(0,0,1.262,.332,.268,'#c97735',.026,6)
  if(id===2)for(let [y,r,h,c] of [[.613,.298,.081,'#da8d50'],[.692,.291,.043,'#efc764'],[1.044,.273,.072,'#eca455'],[1.323,.242,.055,'#2e6966'],[1.532,.098,.09,'#ffe3a3']])b.pole(0,0,y,h,r,c,r,8)
 })
 if(needed.has('bud'))make('bud',b=>{
  b.pole(0,0,-.31,.677,.309,p.rock,.218,7,skin.rock)
  b.pole(0,0,.294,.791,.168,'#afa4ac',.119,7)
  b.pole(0,0,1.047,.082,.215,p.rim,.211,7)
  b.pole(0,0,1.12,.194,.218,'#d4beba',.021,7)
 })
}

export function anchor(t,s,fork){
 if(fork?.name==='鹭洲桥'&&s>=fork.feature.end*fork.spacing)return fork.feature.end*fork.spacing
 if(fork)return 0
 const list=margins[t.id]
 for(let j=list.length-1;j>0;j--)if(s>=list[j][0])return list[j][0]
 return 0
}
// A cross section in metres. The last argument permits a free-hanging line
// between posts while keeping the underside and the road edge watertight.
export function rimStrips(line,k,p,style,wood){
 const {color:c,accent:g,form:a}=style
 const low=a==='low'||a==='drift',snow=a==='wall'||a==='snow',sill=low?.134:wood?.164:.211
 const side=wood?'#593a2c':p.rock,top=wood?'#a5744e':low?g:p.stone
 const plain=wood?skin.wood:skin.brick
 line(k,-.062,-.037,-.062,sill,side,.893,plain)
 line(k,-.062,sill,.63,sill,top,1.043,wood?skin.wood:skin.wall)
 line(k,.63,sill,.63,-1.32,side,1.073,plain)
 line(k,.68,-1.13,.65,-1.37,top,.846,plain)
 line(k,.63,-1.37,-.59,-1.82,side,.632,plain)
 if(snow){
  const h=a==='wall'?.765:.7
  line(k,.064,sill,.064,h,c,.849,skin.brick)
  line(k,.049,h,.049,h+.09,g,.91)
  line(k,.049,h+.09,.891,h+.135,g)
  line(k,.891,h+.135,.79,-1.157,c,.787,skin.brick)
  line(k,.79,-1.141,.951,-1.469,c,.768,skin.brick)
  // 上层只留矮雉堞，墙身由过水城桥的拱券和梭形墩承托。
  if(style.key==='weir'){
   line(k,.951,-1.469,-.49,-1.812,c,.803,skin.brick)
   return
  }
  line(k,.951,-1.469,1.291,-4.792,'#475a72',.93,skin.brick)
  line(k,1.291,-4.792,1.58,-9.342,'#3f4f63',.934,skin.brick)
  line(k,1.58,-9.342,1.826,-18.733,'#364159',.871,skin.brick)
  line(k,1.826,-18.733,2.011,-24.381,'#2d3c4d',.821,skin.brick)
  return
 }
 if(low){
  const h=a==='drift'?.258:.369
  line(k,.052,sill,.052,h,c,.863,skin.brick)
  line(k,.052,h,.463,h+.029,g,.89,skin.wall)
  line(k,.463,h+.029,.463,sill,c,.932)
  return
 }
 if(a==='lan'){
  line(k,.058,sill,.058,.421,'#516161',.987,skin.brick)
  line(k,.057,.421,.424,.421,'#84957d',1.106,skin.wall)
  for(let h of [.554,.901]){
   const d=h>.8?.141:.065
   line(k,.107,h,.107,h+d,c,1.238,skin.wood)
   line(k,.107,h+d,.305,h+d,h>.8?g:c,1.088)
   line(k,.305,h+d,.305,h,'#792819',.948,skin.wood)
   line(k,.305,h,.107,h,'#4f251c',.822)
  }
  return
 }
 if(a==='stone'){
  line(k,.091,sill,.091,.693,c,.831,skin.wall)
  line(k,.091,.693,.409,.693,c,.97)
  line(k,.409,.693,.409,sill,c,.782,skin.wall)
  line(k,.063,.682,.063,.749,g,.954)
  line(k,.063,.749,.435,.749,c,1.21)
 }
 if(a==='stream'){
  for(let n of [0,1]){
   let low=.55+n*.223
   let sag=n?.157:-.133
   line(k,.115,low,.115,low+.079,n?g:c,1.052,0,sag)
   line(k,.115,low+.079,.281,low+.079,n?g:c,1.254,0,sag)
   line(k,.281,low+.079,.281,low,n?g:c,.939,0,sag)
  }
  return
 }
 const lift=a==='rope'?-.266:0
 const parts=a==='rope'?[[.706,.062,c],[.979,.073,style.key==='chain'?c:g]]:
  a==='stone'?[[.871,.123,c]]:
  a==='lumber'?[[.397,.183,c],[.909,.189,c]]:
  a==='reed'?[[.398,.092,c],[.717,.085,c],[.958,.097,g]]:
  [[.426,.108,c],[.797,.144,c],[.941,.031,g]]
 for(let [y,h,col] of parts){
  let r=.214-Math.min(.164,h)*.78,R=.428-r
  line(k,r,y,r,y+h,col,1,skin.wood,lift)
  line(k,r,y+h,R,y+h,col,1.28,skin.wood,lift)
  line(k,R,y+h,R,y,col,.812,skin.wood,lift)
 }
}
