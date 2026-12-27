import {PI,TAU} from '../util.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE} from './pigment.js'

const celadon='#d8e6df',lapis='#1a4282',willow='#21477d',milk='#eeeede'
export function cloud(b,x,y,d,rx,ry,c,mode=INK,theta=0){
 let p=(u,v,s)=>[x+rx*u*Math.cos(theta)-ry*v*Math.sin(theta),y+rx*u*Math.sin(theta)+ry*v*Math.cos(theta),d,s]
 b.brush([p(-.94,-.45,.001),p(-.64,-.18,.024),p(-.32,.39,.028),p(.03,.89,.013),p(.448,.837,.018),p(.535,.33,.026),p(.19,.03,.017),p(.054,.32,.009),p(.201,.41,.001)],c,mode,{axis:'z',bow:.25})
 b.bezier([p(-.812,-.516,.001),p(-.244,-.432,.006),p(.23,-.473,.003),p(.75,-.078,.009),p(.819,.37,.004)],c,.004,mode)
}
export const dragon={
 draft:c=>({center:-.071,material:LACQUER,finish:CERAMIC,base:'#213e61',face:celadon,lacing:'#7aa8c9',rim:'#d3ba8e',
  curve:.032,flare:.037,edgeHeight:.147,top:-.362,window:.733,dial:0,needle:'#8fd4fd',fuel:[.631,-.668,.556,.137]}),
 carve(b,o,s){
  const c=b.c
  s.pair(side=>{
   let dawn=[[.088,-.433,.957],[.439,-.417,.953],[.829,-.396,.894],[1.164,-.357,.775],[1.58,-.254,.697],[1.827,-.032,.541]]
   let sea=[[.073,-.641,.827],[.436,-.621,.833],[.798,-.71,.761],[1.248,-.708,.668],[1.574,-.491,.626],[1.853,-.153,.521]]
   s.strip([sea,dawn],lapis,CERAMIC,{shade:milk,raise:.022})
   s.bezier(dawn,celadon,.015,CERAMIC)
   s.bezier(sea,'#dcca9b',.008,GILDING)
   s.brush([[.186,-.503,.891,.001],[.512,-.532,.846,.054],[.941,-.576,.715,.105],[1.289,-.536,.661,.082],[1.654,-.316,.587,.023],[1.835,-.098,.516,.001]],milk,CERAMIC,{shade:'#9bc0cb'})
   s.brush([[.16,-.501,.893,.001],[.446,-.451,.913,.025],[.807,-.448,.809,.012],[1.174,-.427,.719,.028],[1.504,-.339,.646,.001]],lapis,INK)
   s.bezier([[.077,-.418,.903,.002],[.486,-.383,.849,.009],[.931,-.361,.789,.016],[1.366,-.27,.704,.007],[1.669,-.116,.618,.001]],'#a5c9dd',.007,CERAMIC)
   for(let j=0;j<3;j++){
    s.bezier([[1.243+j*.068,-.733,.622,.001],[1.524+j*.042,-.575,.61,.003],[1.759+j*.027,-.364,.548,.008],[1.925+j*.006,-.154,.486,.001]],j===1?'#ddbe86':celadon,.008,GILDING)
   }
   s.emblem(1.033,-.545,.583,.411,.081,[0,.5,1,.5],celadon,.126)
   cloud(s,1.368,-.438,.563,.158,.061,lapis,CERAMIC,.454)
   vent(s,1.407,-.652,.59,.17,.075,'#d9be85',GILDING,.87,.46)
  })
  b.pair(()=>{
   b.brush([[.028,-.452,.794,.011],[.234,-.446,.796,.04],[.434,-.492,.735,.031],[.506,-.579,.663,.004]],celadon,CERAMIC)
   b.arc(0,-.717,.76,.414,.244,.013,'#bacfd4',CERAMIC,.236,PI*.5)
  })
  b.arc(.99,-.853,.596,.13,.057,.005,celadon,CERAMIC,.24,PI-.24)
  b.bezier([[.877,-.837,.599],[.966,-.877,.6],[1.241,-.873,.595],[1.436,-.836,.548]],'#ab956f',.005,GILDING)
 },
 steer(h){
  h.rim({rx:.463,ry:.431,p:.943,top:.424,r:.046,c:celadon,mode:CERAMIC,grip:lapis,bead:'#c29751',wrap:0})
  h.pair(()=>{
   h.spoke([[.014,-.025,.09],[.176,-.021,.068],[.319,.038,.043],[.461,.074,.061]],milk,CERAMIC,lapis)
   h.ribbon([[.028,-.022,.047,.007],[.168,-.022,.037,.032],[.319,.032,.027,.018],[.451,.084,.044,.002]],willow,{axis:'y',mode:INK,bow:.54})
   h.line([[.068,-.049,.086,.002],[.274,-.048,.071,.014],[.363,.017,.063,.009],[.437,.069,.041,.003]],'#c0986a',.006,{mode:GILDING})
   h.line([[.052,-.066,.028],[.091,-.186,.021],[.12,-.289,.037],[.17,-.361,.027]],celadon,.033,{mode:CERAMIC})
   for(let j=0;j<5;j++){
    let t=.67+.162*j,p=h.rail(t,.002,.997)
    h.line([[p[0]-.006,p[1]-.013,p[2]+.052,.001],[p[0],p[1],p[2]+.054,.012],[p[0]-.019,p[1]+.018,p[2]+.055,.001]],lapis,.007,{mode:INK})
   }
   paddle(h,.309,.08,-.052,.237,.349)
  })
  h.medallion({r:.116,c:milk,trim:lapis,mode:CERAMIC,n:6})
 }
}

export function plume(b,x,y,d,angle,len,w,col,dark,rib){
 let pt=(u,v,r,z=d)=>[x+Math.cos(angle)*len*u-Math.sin(angle)*w*v,y+Math.sin(angle)*len*u+Math.cos(angle)*w*v,z,r]
 let ps=[pt(0,0,.003),pt(.25,.14,.52*w,d-.024),pt(.592,.181,.819*w,d-.048),pt(.891,.061,.35*w,d-.076),pt(1,-.093,.001,d-.093)]
 b.brush(ps,col,LACQUER,{axis:[-Math.sin(angle),Math.cos(angle),0],shade:dark,bow:.406})
 b.bezier([pt(0,0,.001,d-.013),pt(.373,-.088,.0047,d-.048),pt(.82,.038,.003,d-.101),pt(1,-.093,.001,d-.097)],rib,.004,GILDING)
}
export const phoenix={
 draft:c=>({center:0,material:LACQUER,finish:LACQUER,deep:'#220f1c',base:'#551628',face:'#8c211c',lacing:'#e18e42',rim:'#efb56a',dial:1,
  top:-.375,curve:.003,flare:.071,window:.653,roof:.029,edgeHeight:.071,fuel:[.625,-.65,.664,.132],needle:'#ffc55e',mirrorCurve:.32}),
 carve(b,o,s){
  s.pair(()=>{
   let spine=[[0,-.53,.86],[.36,-.456,.858],[.769,-.425,.818],[1.095,-.391,.79],[1.507,-.288,.67],[1.841,.061,.588]]
   horizon(s,spine,'#9f2014',LACQUER)
   let warm=['#eabc71','#a52219','#e54b1c','#ec7a2b','#ffd47c']
   for(let j=0;j<5;j++){
    const a=.327-.091*j
    plume(s,.287+j*.067,-.728-j*.018,.842-j*.024,a,(1.318-.088*j),.101-j*.0028,warm[j],j%2?'#8c1622':'#bb2b16',o.rim)
   }
   for(let i=0;i<4;i++){
    let u=1.501+.044*i
    s.brush([[u-.31,-.603,.652,.001],[u-.164,-.483,.604,.031],[u,-.349,.564,.052],[u+.088,-.154,.53,.038],[u+.042,-.031+i*.064,.512,.004]],i===0?'#e8ad66':'#c1361e',LACQUER,{axis:'x',shade:i%2?'#8c1420':'#df7416'})
   }
   vent(s,1.058,-.641,.568,.259,.064,o.rim,GILDING,.611,.142,3)
   s.bezier([[.632,-.921,.582,.002],[1.023,-.767,.579,.008],[1.389,-.645,.533,.003],[1.776,-.307,.499,.001]],o.rim,.007,GILDING)
  })
  b.arc(0,-.637,.787,.277,.228,.01,o.rim,GILDING,0,PI)
  b.arc(0,-.637,.795,.261,.212,.03,'#c73d20',LACQUER,0,PI)
  plaque(b,1.132,-.844,.531,.705)
 },
 steer(h){
  h.rim({rx:.451,ry:.429,p:.727,r:.051,mode:LACQUER,top:.385,spans:[[-.832,.595],[PI-.595,PI+.832]],grip:'#450e19',c:'#a71d1e',bead:'#f2c575'})
  h.pair(()=>{
   h.spoke([[0,-.043,.094],[.177,-.088,.066],[.303,-.071,.063],[.426,.018,.069]],'#8e211a',LACQUER,'#f5ae57')
   for(let j=0;j<3;j++){
    h.ribbon([[.037,-.051,.094,.005],[.133,-.065-j*.039,.058,.024],[.247,-.036-j*.041,.055,.034],[.386,.008-j*.056,.056,.021],[.488,.071-j*.066,.031,.003]],j===0?'#f9cd89':'#cf4421',{axis:'y',shade:j%2?'#ffae51':'#a71f1e',mode:LACQUER,bow:.74})
   }
   h.line([[0,-.042,.02],[.216,-.23,.014],[.346,-.292,.021]],'#e77027',.032,{mode:LACQUER})
   h.line([[.365,.269,.025],[.433,.242,.025],[.478,.139,.013]],'#f4b456',.012,{mode:GILDING})
   paddle(h,.329,.078,-.039,.277,.349,LACQUER,'#a31315')
  })
  h.medallion({r:.124,c:'#63111c',trim:'#ffc880',shape:.838,n:8})
 }
}

export const bronze={
 draft:c=>({material:PATINA,finish:PATINA,base:'#17433d',face:'#8f8547',deep:'#1a3030',lacing:'#d4ad66',rim:'#d8b777',
  top:-.361,curve:.029,edgeHeight:.029,flare:.024,window:.697,roof:.044,dial:2,fuel:[.597,-.67,.708,.137],mirrorCurve:.171,needle:'#ffdd86'}),
 carve(b,o,s){
  s.pair(()=>{
   let upper=[[.158,-.461,.916],[.427,-.391,.929],[.684,-.39,.879],[.829,-.407,.778],[1.15,-.398,.758],[1.469,-.29,.699],[1.858,-.291,.586]]
   horizon(s,upper,'#356a5e',PATINA)
   let wall=[[.207,-.922,.672],[.411,-.852,.717],[.57,-.839,.767],[.912,-.795,.679],[1.202,-.82,.652],[1.472,-.74,.61],[1.753,-.651,.531]]
   s.strip([wall,upper],'#132a2e',PATINA,{shade:'#549381',raise:.039})
   s.emblem(1.05,-.51,.593,.666,.129,[0,.5,1,.5],'#1a403e')
   for(let j=0;j<4;j++){
    let x=.514+j*.28
    s.bead(x,-.423,.637-j*.029,.024,.023,'#d3b45d',GILDING,.84)
    s.bead(x,-.422,.655-j*.029,.039,.039,'#1f332c',PATINA,1.16)
   }
   s.arc(1.116,-.7,.61,.191,.086,.02,'#b78c4f',PATINA,0,TAU,.744)
   s.bead(1.116,-.701,.626,.182,.085,'#12242e',PATINA)
   s.arc(1.116,-.701,.571,.066,.066,.019,'#b7a35c',GILDING)
   s.bead(1.116,-.701,.56,.048,.047,'#63b095',JADE)
   s.bezier([[.763,-.845,.569],[.991,-.904,.557],[1.387,-.837,.56],[1.511,-.71,.556],[1.417,-.641,.549],[1.367,-.703,.549]],'#bf9e6e',.0079,GILDING)
   vent(s,1.626,-.537,.539,.1,.173,'#a39157',PATINA,.397,-.276,5)
   for(let j=0;j<8;j++)s.bezier([[1.684-j*.039,-.024+j*.109,.567,.011],[1.759-j*.043,-.018+j*.111,.568,.007]],'#9f9553',.008,PATINA)
  })
  b.bezier([[0,-.452,.858],[.03,-.405,.793],[0,-.392,.781],[-.03,-.405,.793],[0,-.452,.858]],'#dcae62',.013,GILDING)
 },
 steer(h){
  h.rim({rx:.414,ry:.413,p:.584,r:.044,c:'#24524b',mode:PATINA,grip:'#142b2d',top:.392,bead:'#d0a852',swell:.39})
  h.pair(()=>{
   h.spoke([[0,-.032,.081],[.238,-.021,.089],[.423,-.04,.119]],'#29776a',PATINA,'#d8b461')
   let d=[[.121,.019],[.369,.017],[.374,-.094],[.175,-.092],[.174,-.033],[.293,-.033],[.295,-.054]]
   h.line(d.map(([x,y])=>[x,y,.055]),'#c79f66',.009,{mode:GILDING,n:42})
   for(let j=0;j<4;j++){
    let p=h.rail(.692+j*.167)
    h.oval([p[0],p[1],p[2]+.046],[.013,.013,.012],'#d0af72',{mode:PATINA})
   }
   h.line([[.052,-.046,.077],[.112,-.216,.021],[.116,-.342,.03]],'#c7a56d',.038,{mode:PATINA})
   paddle(h,.344,.13,-.031,.221,.118,PATINA)
  })
  h.medallion({r:.122,shape:.448,c:'#123e38',mode:PATINA,trim:'#e6b574'})
 }
}
