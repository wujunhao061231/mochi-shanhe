import {curve} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {sculpt,jewel} from './azurite.js'
import {articulate} from './movingPart.js'

const {sin,cos}=Math
const dark='#482324',iron='#88432b',clay='#d89266',rose='#c53124',red='#de6128',white='#fffae0',cream='#ffe1ad',yellow='#fff095',gold='#f2a633',copper='#bf5d27',lake='#176265',green='#129f89',mist='#79e2c2'
const flecks=[gold,rose,lake,red,green,clay,iron,cream,mist]
// Cross sections normal to the spine. The silhouette is continuous
// from the windpipe to the withers, with a deep breast, drawn flank
// and lenticular croup. Independent forearms, hocks and pasterns tuck
// underneath. Local Y up. Local -Z points forward.
function ribs(q,steps,length=37,around=28,tone=white,edge=cream){
 let section=curve(steps)
 function skin(u,v,e=0){
  let [z,y,w,h]=section(u),a=v*TAU
  return [sin(a)*(w+e),y+cos(a)*(h+e),z,.951+.121*cos(a)]
 }
 q.add(length,around,(u,v)=>skin(u,v),tone,{shade:edge})
 return skin
}
function back(q){
 const hide=ribs(q,[[-1.029,.103,.006,.018],[-.971,.094,.148,.237],[-.821,.036,.254,.379],[-.691,.006,.318,.402],[-.462,.012,.329,.38],[-.146,.019,.313,.349],[.141,.05,.275,.284],[.374,.08,.249,.251],[.598,.064,.323,.332],[.831,.053,.31,.346],[.983,.044,.211,.261],[1.049,.079,.05,.031]],55,30,white,'#fff4dd')
 const strip=(u,v,w=.01)=>hide(u,v,w).slice(0,3)
 q.pair(()=>{
  let row=(u,d=0)=>[.169+.741*u,.171+.053*sin(2.281*PI*u-.173)+d]
  const line=(u,d)=>strip(...row(u,d),.013)
  let arc=(d,w,c)=>q.line(Array.from({length:24},(_,i)=>line(i/23,d)),c,w,{n:28,m:5})
  q.add(37,6,(u,v)=>line(u,.057*(v-.5)*sin(PI*u)**.451),lake,{shade:green})
  for(let d of [-.029,.029])arc(d,.008,gold)
  for(let i=0;i<9;i++){
   const u=(i+.5)/9
   let b=line(u,0)
   q.oval(b,[.027,.031,.032],flecks[i],{n:9,m:5,shade:i%2?white:yellow})
   for(let k of [-1,1]){
    b=strip(...row(u,k*(.061+.014*cos(i*2.16))),.011)
    q.oval(b,[.017,.021,.029],i%3===0?copper:gold,{n:7,m:4})
   }
  }
  let points=[[.194,.329],[.244,.28],[.339,.291],[.361,.324],[.327,.353],[.284,.338],[.288,.311],[.317,.312]]
  for(let j of [0,1]){
   let p=points.map(([u,v])=>j?[1.106-.909*u,v-.089]:[u,v])
   q.line(p.map(([u,v])=>strip(u,v,.013)),j?rose:lake,.012,{n:32})
  }
 })
 q.line([[.003,.331,-.21,.018],[0,.337,.118,.022],[0,.364,.528,.028],[0,.413,.711,.033],[0,.393,.861,.021],[0,.298,.942,.007]],gold,.027,{n:23})
 // A sloping neck and a narrow windblown crest.
 q.line([[0,.167,-.686,.291],[0,.376,-.778,.228],[0,.548,-.896,.177],[0,.718,-.929,.132],[0,.882,-1.027,.128],[0,.976,-1.051,.158]],white,.2,{m:18,n:31,shade:cream})
 for(let i=0;i<6;i++){
  let h=i*.092
  q.line([[0,.964-h,-.902+h*.46,.049],[.018,.919-h,-.812+h*.481,.074],[.011,.97-h,-.746+h*.593,.051],[-.024,1.002-h,-.572+h*.418,.009]],i%2?gold:iron,.04,{m:5,n:12,shade:cream})
 }
 for(let [h,w,r,c] of [[.497,.195,.021,gold],[.524,.187,.03,lake],[.549,.184,.011,rose],[.56,.177,.009,gold]]){
  let list=Array.from({length:27},(_,i)=>[w*cos(TAU*i/26),h-.036*sin(TAU*i/26),-.871-(h-.5)*.617+w*sin(TAU*i/26)])
  q.line(list,c,r,{m:5,n:27})
 }
 jewel(q,[0,.397,-1.116],.224,.072,gold,red)
 q.oval([0,.296,-1.128],[.027,.064,.026],lake)
}
function crown(q){
 const cheek=ribs(q,[[-.534,-.062,.047,.061],[-.489,-.069,.079,.076],[-.347,-.039,.088,.079],[-.226,.009,.135,.117],[-.165,.032,.161,.151],[-.05,.057,.177,.178],[.042,.057,.149,.143],[.127,.017,.087,.084],[.181,.013,.007,.008]],35,21,cream,white)
 q.oval([0,-.033,-.514],[.072,.054,.059],dark,{n:14,m:9,shade:iron})
 q.oval([0,.171,-.194],[.033,.057,.023],rose)
 q.pair(()=>{
  q.line([[.062,-.091,-.52,.004],[.084,-.106,-.434,.009],[.084,-.089,-.351,.002]],dark,.006,{n:11})
  q.oval([.149,.073,-.147],[.031,.047,.069],iron,{n:11,m:8,shade:dark})
  q.oval([.163,.081,-.142],[.022,.041,.05],dark,{n:11,m:7})
  q.oval([.186,.098,-.161],[.009,.012,.014],white)
  q.line([[.128,.129,-.223,.003],[.146,.137,-.151,.017],[.161,.145,-.068,.008],[.171,.149,-.043,.002]],iron,.012,{n:13})
  // Thin ears are cupped. The cinnabar inner fold stays inside the rim.
  let a=[[.113,.114,.041],[.161,.262,.083],[.313,.354,.172],[.437,.408,.201]],b=[[.113,.114,.04],[.278,.141,.096],[.387,.272,.182],[.437,.408,.201]]
  q.leaf(a,b,white,{n:17,m:6,bow:.021,shade:gold})
  q.leaf([[.176,.17,.045],[.244,.246,.064],[.321,.327,.143],[.404,.372,.169]],[[.176,.17,.045],[.259,.189,.072],[.343,.287,.132],[.404,.372,.169]],iron,{n:14,m:6,bow:.012,shade:rose})
  q.line(a,gold,.009);q.line(b,clay,.009)
  const spur=(list,c=iron)=>q.line(list,c,.037,{n:list.length*4,m:7,shade:gold,toe:yellow})
  spur([[.072,.153,-.067,.053],[.131,.331,-.127,.046],[.237,.488,-.031,.041],[.31,.601,.186,.04],[.487,.791,.362,.029],[.676,1.073,.399,.017],[.663,1.312,.336,.002]])
  spur([[.124,.284,-.089,.034],[.173,.416,-.306,.026],[.18,.532,-.396,.018],[.109,.663,-.41,.003]],gold)
  spur([[.269,.519,.047,.037],[.343,.751,.023,.033],[.401,.867,-.122,.021],[.383,1.015,-.169,.002]])
  spur([[.425,.741,.304,.032],[.526,.839,.142,.027],[.57,1.044,.068,.017],[.494,1.181,.043,.002]],copper)
  spur([[.526,.846,.39,.022],[.683,.86,.541,.02],[.749,1.004,.628,.013],[.752,1.105,.666,.002]],gold)
  spur([[.649,1.012,.395,.021],[.791,1.069,.346,.019],[.862,1.221,.334,.002]])
  q.oval([.309,.617,.17],[.043,.057,.038],green)
 })
}
function flag(q){
 q.line([[0,0,0,.11],[0,.017,.165,.123],[0,.067,.296,.092],[0,.158,.329,.043],[0,.26,.367,.011]],cream,.06,{m:10,n:19,shade:white})
 q.line([[0,.073,.021,.051],[0,.132,.216,.046],[0,.164,.283,.019],[0,.244,.354,.003]],gold,.02,{m:6,n:18,shade:copper})
}
function top(q,hind){
 const r=hind?.184:.138,k=hind?-1:1
 q.line([[0,.083,0,r*.631],[0,-.093,-k*.019,r],[0,-.214,.017*k,r*.811],[0,-.336,.012*k,r*.531],[0,-.455,0,r*.36]],cream,.131,{n:18,m:11,shade:white})
 q.oval([0,-.456,0],[.066,.091,.064],white)
}
function knee(q,hind){
 let k=hind?1:-1
 q.line([[0,0,0,.067],[0,-.119,.011*k,.056],[0,-.257,.026*k,.042],[0,-.451,0,.033],[0,-.485,0,.052]],white,.06,{n:16,m:9,shade:cream})
 q.oval([0,-.472,0],[.041,.079,.053],cream)
}
function fetlock(q){
 q.line([[0,0,0,.048],[0,-.122,.013,.034],[0,-.284,0,.03],[0,-.391,-.026,.046]],cream,.039,{n:12,m:8,shade:clay})
 q.oval([0,-.391,-.031],[.047,.064,.053],iron)
 q.line([[0,-.401,-.044,.041],[0,-.497,-.072,.057],[0,-.535,-.136,.046]],iron,.033,{shade:dark,n:8,m:8})
 for(let [y,r,c] of [[-.231,.042,lake],[-.262,.043,gold],[-.271,.036,red]])q.oval([0,y,0],[r,.024,r],c,{m:5,n:9})
}

export function stagParts(o,at,m){
 const part=(name,fn)=>sculpt(o,'jataka'+name,fn,211)
 let big=part('King',back),face=part('Antlers',crown),end=part('Tail',flag)
 let front=part('Carpus',q=>knee(q,false)),rear=part('Tarsus',q=>knee(q,true))
 let arm=part('Brachium',q=>top(q,false)),thigh=part('Thigh',q=>top(q,true))
 let hoof=part('Hoof',fetlock)
 let all=[big,face,end,front,rear,arm,thigh,hoof]
 let mount=x=>articulate(o,x,at,0,.00001)
 let torso=mount(big),head=mount(face),tail=mount(end)
 let legs=[]
 for(let hind of [true,false])for(let k of [-1,1])legs.push({hind,k,upper:mount(hind?thigh:arm),mid:mount(hind?rear:front),lower:mount(hoof)})
 function draw(phase,leap,turn,t,side){
  torso({x:0,y:0,z:0},0,1,0,0,m)
  head({x:0,y:.932,z:-1.055},turn,1,.093*side,.072*cos(phase)-.166*leap-.093*cos(t*4.71),m)
  tail({x:0,y:.151,z:.931},.162*sin(phase+.28),1,.146,-.248+.233*sin(phase*1.081),m)
  for(let {hind,k,upper,mid,lower} of legs){
   let x=k*(hind?.213:.206),y=hind?.002:-.06,z=hind?.689:-.691
   let f=phase+(hind?2.173:0)+.534*k
   let beat=sin(f),fold=.5+.5*cos(f)
   // Elbow and knee bend in opposite directions. A long bound flattens
   // the forward reach and leaves the hind fetlocks trailing.
   let a=hind?.605+.637*beat-1.17*leap:-.258+.707*beat+.598*leap
   let b=hind?-.927+.773*sin(f-.713)-.21*leap:.673+.621*sin(f-.435)+.169*leap
   let c=hind?.254+.679*sin(f-1.112)-.893*leap:b-.232-1.866*fold*(1-leap)
   let one={x,y,z}
   upper(one,0,1,0,a,m)
   let two={x,y:y-.455*cos(a),z:z-.455*sin(a)}
   mid(two,0,1,0,b,m)
   let three={x,y:two.y-.478*cos(b),z:two.z-.478*sin(b)}
   lower(three,0,1,0,c,m)
  }
 }
 return {draw,show(on){for(let set of all)set.reach=on?211:1}}
}
