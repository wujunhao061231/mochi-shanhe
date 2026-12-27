import {jadeCounter} from './turning.js'
import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {curve,WASH,DRY,WINDOW,LIGHT,STOP,TRACE,JADE,LANTERN,STARRY,WEAVE,MOTIF,VERSE} from './quill.js'
import {baseWash,canopy,seam} from './bones.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {NIB,BEAT,DANGLE,ORRERY,SLAT,FOLD_OUT,STRAW,ECHO,LEVER,PIPE,ACCORDION,TINT,SWAY,REEL,BEAD,WEIGH} from './gestures.js'
import {axles,brow,finish,collar,circle,pipe,glass,seamPath} from './joinery.js'

// 49. A shallow pear-wood board climbs at the back to carry the last
// moves. The stones stand proud of the grid; spare stones go in the pots.
function go(b){
 const [d,i,m,p,e]=inks[b.id],R=.378,wood='#b98245',cedar='#704229',black='#14202a',white='#fff5dd'
 baseWash(b,.711,.631,2.103)
 b.ridge([[-2.289,.442,.439,-.067],[-2.064,.761,.61,-.237],[-1.362,.798,.771,-.183],[-.226,.711,.563,-.271],[.776,.616,.611,-.16],[1.618,.853,.729,-.301],[2.267,.67,.535,-.201]],i,{shade:e,shape:4.0})
 const shade=[[-1.159,.344,.834,-.189],[-.712,.536,1.112,-.371],[-.117,.602,1.269,-.628],[.427,.523,1.229,-.569],[.987,.391,.913,-.141]]
 glass(b,shade,e,{shape:3.9})
 // Fold the lower lip of the canopy under the pear wood. At wheel
 // height even a small opening here revealed the pale sky opposite.
 const edge=curve(shade)
 b.pair(()=>{
  b.add(b.lod?17:37,b.lod?3:6,(u,v)=>{
   let [z,x,h,y]=edge(u)
   return [x-.003-.097*v,(h+y+.009)*(1-v)+v*.463,z]
  },e,{shade:d,mode:WASH})
 })
 function board(z,depth,h,pitch,cols,rows,list){
  const map=(u,v,height=0)=>[(u-.5)*1.484,h+.091*Math.sin(v*PI)+pitch*(v-.5)+height,z+(v-.5)*depth]
  b.add(12,14,(u,v)=>map(u,v),wood,{shade:'#e8b971',mode:WASH})
  for(let l of [0,1]){
   b.line([map(0,l),map(1,l)],cedar,.036)
   b.line(Array.from({length:13},(_,j)=>map(l,j/12)),cedar,.037,{n:15})
  }
  const col=j=>.071+.858*j/(cols-1),row=j=>.084+.832*j/(rows-1)
  for(let l=0;l<rows;l++)b.line([map(.069,row(l),.006),map(.931,row(l),.006)],i,.007,{n:4,m:3})
  for(let l=0;l<cols;l++)b.line(Array.from({length:9},(_,j)=>map(col(l),row(j/8*(rows-1)),.006)),i,.007,{n:9,m:3})
  for(let [j,[x,y]] of list.entries()){
   let point=map(col(x),row(y),.04)
   b.oval(point,[.092,.047,.093],j%2?white:black,{life:35,phase:1+j%4,range:.26,mode:WASH,n:b.lod?8:15,m:b.lod?5:7})
  }
 }
 board(-1.642,1.036,.717,.261,7,5,[[4,3],[2,2],[4,2],[3,1],[5,3],[1,3],[5,1]])
 board(1.547,1.253,1.036,-.666,7,6,[[1,1],[1,2],[2,0],[2,2],[2,1],[3,3],[4,4],[4,3],[5,4],[3,5],[2,3],[6,4]])
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,k>0?i:e,wood,{turnIn:.253,height:.102,rim:p,width:.167,lean:.51})
  // An ink return on the inside of the wooden sill keeps the other
  // wheel from shining straight through the two open stones.
  for(let z of axles(b)){
   b.add(b.lod?10:23,5,(u,v)=>{
    let t=u*2-1,h=Math.sqrt(Math.max(0,1-t*t))
    return [(.603+.032*h+.031*v)*(.925+.075*h),.441+h*(v*.581-.247)+.041*t,z+.604*t]
   },d,{shade:i,mode:WASH})
  }
  b.ribbon([[.689,.574,-1.088,.015],[.763,.401,-.493,.178],[.771,.324,.204,.189],[.704,.447,.813,.19],[.788,.833,1.331,.004]],i,{axis:'y',shade:e})
  let s=k>0?d:p
  b.oval([.829,.588,.016],[.283,.274,.397],k>0?m:e,{mode:WASH,shade:i})
  collar(b,[.83,.734,.016],[.259,0,0],[0,0,.341],.105,p)
  for(let j=0;j<7;j++){
   let a=j*TAU/7
   b.oval([.833+.141*Math.sin(a),.798+.026*Math.cos(j*4),.027+.221*Math.cos(a)],[.092,.051,.102],s,{mode:WASH,n:11,m:6})
  }
  b.line([[.606,.613,1.077],[.684,.937,1.544],[.714,.704,2.153]],cedar,.051)
  b.line([[.343,.464,2.147],[.744,.723,2.092],[.726,1.362,.941]],m,.034)
  b.ribbon([[.013,.449,2.271,.027],[.514,.593,2.214,.206],[.901,.744,2.036,.151],[.894,.962,1.641,.003]],e,{axis:'y',shade:i})
  split(b,[[.03,.361,-2.343,.009],[.397,.389,-2.274,.131],[.724,.511,-2.177,.093],[.971,.847,-1.804,.026]],s,m,{wind:.031,range:.103})
  for(let l=0;l<3;l++){
   let w=.072+.008*l
   b.oval([.166+.219*l,.644+.006*l,2.213],[w*.672,w*.672,.049],l%2?white:black,{life:35,phase:l+1,range:.32,n:10,m:6})
  }
 })
 return finish(b,[[.035,.458,-2.354],[.396,.5,-2.291],[.742,.603,-2.208],[.889,.743,-1.861]],[[.161,.51,2.31],[.504,.564,2.276],[.769,.652,2.191],[.914,.799,1.939]],{radius:R,plate:.383,fc:p})
}

// 50. Nine linked hoops, threaded in succession on a curved long bar.
// The two banks alternate inclination, unlike the concentric armillary.
function puzzles(b){
 const [d,i,m,p,e]=inks[b.id],R=.359
 baseWash(b,.511,.463,2.051)
 b.ridge([[-2.421,.063,.352,-.071],[-2.103,.467,.534,-.113],[-1.489,.557,.653,-.179],[-.884,.533,.673,-.184],[-.129,.489,.52,-.182],[.892,.532,.516,-.209],[1.51,.611,.572,-.201],[2.212,.389,.49,-.162]],i,{shade:d,shape:2.113})
 glass(b,[[-1.467,.221,.709,-.107],[-1.041,.341,.868,-.172],[-.441,.402,1.034,-.427],[.042,.411,1.044,-.428],[.681,.293,.755,-.106],[.945,.181,.58,-.061]],m)
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,d,i,{height:.072,drop:.116,rim:p,reach:.123,width:.119,from:.036,to:.965})
  b.ribbon([[.039,.342,-2.413,.019],[.546,.268,-2.183,.111],[.835,.387,-1.978,.069],[.87,.718,-1.553,.023]],i,{shade:m,axis:'y'})
  b.ribbon([[.063,.364,2.303,.019],[.59,.453,2.18,.138],[.893,.691,1.869,.087],[.969,.782,1.563,.004]],i,{shade:d,axis:'y'})
  let beam=[[.09,.402,-2.394],[.554,.732,-1.647],[.578,.719,-.844],[.604,.463,.061],[.735,.592,.783],[.634,.822,1.321],[.443,.693,1.937],[.133,.461,2.213]]
  b.line(beam,e,.053,{shade:p})
  b.line(beam.map(([x,y,z])=>[x+.062,y-.096,z]),m,.022)
  split(b,[[.596,.561,-1.399,.003],[.893,.478,-.74,.061],[.672,.293,-.26,.066],[.691,.227,.541,.063],[.956,.521,1.177,.021],[1.044,.774,1.736,.003]],d,m,{range:.251,wind:.029})
  b.line([[.317,.65,-1.523],[.367,.844,-.983],[.258,1.043,-.264],[.247,.962,.319],[.532,.597,.881]],p,.018)
 })
 // Four on either side and the single locking ring at the end.
 let j=0
 function hoop(c,a,v){
  let h=j++,o={life:35,phase:1+Math.floor(h/3),range:.839}
  let A=Array.from({length:b.lod?21:38},(_,k)=>{
   let angle=k*TAU/(b.lod?20:37)
   return c.map((x,i)=>x+a[i]*Math.cos(angle)+v[i]*Math.sin(angle))
  })
  b.line(A,h%2?p:m,.034,{...o,n:b.lod?20:38,m:b.lod?5:7,mode:JADE,shade:h%2?m:p})
  let p0=A[Math.floor(A.length*.75)]
  b.line([p0,[p0[0]*.94,.372,p0[2]]],e,.024,{...o,n:4,m:4})
  b.oval(p0,[.051,.052,.068],e,{...o,n:8,m:5})
 }
 for(let l=0;l<4;l++)for(let k of [1,-1]){
  let q=l%2?1:-1
  hoop([k*(.771-.033*l),.558+.043*l,-.679+l*.46],[.197*q,0,.351],[0,.315,.053*q])
 }
 hoop([0,.858,1.627],[.511,0,0],[0,.382,-.293])
 b.line([[0,.431,1.759],[0,.61,1.934],[0,1.064,1.341],[0,1.173,.982],[0,.667,.694]],e,.04,{shade:i})
 return finish(b,[[.043,.417,-2.411],[.419,.398,-2.277],[.737,.491,-2.081],[.953,.669,-1.911]],[[.041,.421,2.316],[.349,.473,2.234],[.767,.563,2.073],[.885,.737,1.886]],{radius:R,plate:.303,fc:p})
}
export const study=[go,puzzles]

// A rectangular ink block with clipped corners. Keep top, bevel and
// side as separate patches so a raised type has a distinct impression.
function block(b,x,y,z,w,h,l,c,side,o={}){
 let P=[[-.87,-1],[.87,-1],[1,-.86],[1,.86],[.87,1],[-.87,1],[-1,.86],[-1,-.86],[-.87,-1]]
 b.add(8,3,(u,v,j)=>[x+P[j][0]*w,y+h*(v-.5),z+P[j][1]*l],side,{grade:-1,shade:c,...o})
 b.add(8,2,(u,v,j)=>[x+P[j][0]*w*(1-v*.132),y+h*.5+v*.017,z+P[j][1]*l*(1-v*.132)],c,o)
 b.add(8,3,(u,v,j)=>[x+P[j][0]*w*.873*v,y+h*.5+.017,z+P[j][1]*l*.873*v],c,o)
}
// 51. A carved stone runs the full width across the rear axle. Its
// handle is a bridge with a real opening and a braided tie through it.
function sealStone(b){
 const [d,i,m,p,e]=inks[b.id],R=.421,white='#ffe5bd',agate='#d89271'
 baseWash(b,.836,.546,2.086)
 block(b,0,.472,-1.588,.784,.384,.668,i,d)
 block(b,0,.694,1.439,.841,.827,.799,m,i)
 block(b,0,.45,.017,.74,.293,.981,d,i)
 glass(b,[[-1.304,.483,.683,-.072],[-.854,.619,1.069,-.387],[-.469,.652,1.218,-.606],[.197,.631,1.19,-.628],[.719,.599,1.096,-.421],[.872,.476,.973,-.232]],'#693532',{shape:5.06})
 let o={life:30,phase:1.5,range:.722}
 block(b,0,1.146,1.448,.71,.123,.626,i,m,o)
 let edges=[[.09,0],[.132,.516],[.29,.849],[.433,.977],[.568,.977],[.72,.831],[.872,.56],[.91,0]]
 let hole=circle(.504,.398,.19,.228,18)
 for(let z of [1.25,1.678]){
  b.cut(edges,[hole],(u,v)=>[(u-.5)*1.403,1.19+.478*v,z],m,{...o,shade:agate,mode:WASH})
 }
 for(let [loop,c] of [[edges,i],[hole,d]]){
  let a=loop.concat([loop[0]])
  b.add(loop.length,4,(u,v,j)=>[(a[j][0]-.5)*1.403,1.19+.478*a[j][1],1.25+.428*v],c,{...o,shade:m,grade:-1})
 }
 b.line([[0,1.157,.921],[.067,1.328,1.18],[-.139,1.358,1.568],[-.176,1.382,1.901],[-.242,1.288,2.103],[-.346,1.101,2.209]],p,.037,{...o,shade:e})
 pendant(b,-.362,1.098,2.245,.574,d,p,4,.871)
 // A recessed red seal face and the white cut on each cheek.
 b.add(20,18,(u,v)=>[(u-.5)*1.149,.465+.563*v,2.26],i,{mode:MOTIF,seed:-2})
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{width:.201,height:.127,drop:.26,rim:agate,reach:.138})
  b.ribbon([[.691,.654,-1.117,.01],[.731,.603,-.557,.191],[.781,.423,.09,.212],[.776,.587,.585,.166],[.799,.756,1.196,.019]],i,{axis:'y',shade:m})
  b.line([[.835,.719,-.467],[.846,.716,.56],[.866,.358,.558],[.883,.366,-.416],[.901,.571,-.411],[.871,.563,.23]],p,.033,{n:21,m:5,life:28})
  b.line([[.032,.723,-2.258],[.465,.697,-2.243],[.699,.728,-2.116],[.691,.726,-1.458],[.354,.726,-1.278],[.244,.721,-1.581],[.479,.718,-1.87]],p,.026,{n:17,m:5})
  split(b,[[.04,.351,-2.364,.019],[.514,.318,-2.341,.072],[.747,.407,-2.252,.101],[.993,.681,-1.922,.063],[.987,.82,-1.261,.001]],d,i,{life:28,wind:0})
  b.line([[.742,.457,2.249],[.724,.978,2.253],[.659,1.119,2.14]],p,.016)
 })
 return finish(b,[[.114,.517,-2.292],[.566,.526,-2.319],[.818,.571,-2.204],[.93,.749,-2.082]],[[.114,.402,2.271],[.543,.408,2.288],[.789,.467,2.234],[.926,.711,1.991]],{radius:R,plate:.317,tail:2.344,fc:white})
}

// 52. Fourteen loose type blocks stagger over the bed. The face of each
// piece is reversed, as it is the matrix and not the printed impression.
function editions(b){
 const [d,i,m,p,e]=inks[b.id],R=.381,raw='#d0ae75',gold='#dab465'
 baseWash(b,.698,.566,2.069)
 b.ridge([[-2.367,.446,.493,-.151],[-2.086,.69,.623,-.182],[-1.394,.74,.769,-.306],[-.371,.618,.693,-.296],[.563,.648,.574,-.285],[1.303,.74,.737,-.271],[2.182,.662,.608,-.212]],i,{shade:e,shape:3.817})
 glass(b,[[-1.18,.304,.776,-.146],[-.722,.47,.957,-.234],[-.237,.509,1.204,-.591],[.379,.493,1.223,-.631],[.928,.471,.843,-.103]],'#3c525b',{shape:3.129})
 for(let l=0;l<2;l++)for(let j=0;j<7;j++){
  let index=l*7+j,x=(j-3)*.209,y=.941+.16*(1-l)+.071*Math.cos(3.738*j+l),z=1.407+.583*l+.054*Math.cos(1.51*j)
  let o={life:35,phase:1+Math.floor(index/3.504),range:1.38}
  block(b,x,y-.16,z,.098,.331,.246,j%3?raw:p,m,o)
  b.add(7,6,(u,v)=>[x+(.5-u)*.194,y-.238+.183*v,z+.249],p,{mode:VERSE,seed:index,...o})
  b.add(8,6,(u,v)=>[x+(.5-u)*.152,y+.025,z+.116-.248*v],raw,{mode:VERSE,seed:index,...o})
 }
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{reach:.167,width:.142,rim:raw,height:.11,drop:.18})
  b.ribbon([[.035,.419,2.279,.021],[.46,.466,2.162,.111],[.859,.572,2.116,.146],[1.021,.897,1.517,.013]],d,{axis:'y',shade:e})
  b.line([[.75,.579,.889],[.792,.971,1.113],[.797,.941,1.742],[.804,.761,2.221],[.675,.547,2.189]],m,.031,{shade:p})
  for(let j=0;j<6;j++){
   let z=-.652+j*.27,y=.481+.097*Math.sin(2.4*j)
   block(b,.757,y,z,.079,.466,.113,j%3?m:e,i)
   b.add(5,6,(u,v)=>[.841,y-.109+.213*v,z+(u-.5)*.21],p,{mode:VERSE,seed:k>0?j:j+7})
  }
  b.line([[.687,.319,-.97],[.838,.262,-.513],[.873,.253,.346],[.764,.341,.892]],d,.032)
  b.ribbon([[.018,.397,-2.387,.023],[.416,.372,-2.253,.11],[.816,.497,-2.143,.131],[.975,.776,-1.844,.094],[.779,.853,-1.117,.018]],i,{axis:'y',shade:e})
  for(let j=0;j<4;j++){
   let x=.091+j*.178,z=-1.839+.094*Math.sin(1.538*j)
   block(b,x,.674,z,.084,.182,.289,j%2?raw:i,m)
   b.add(8,7,(u,v)=>[x+(.5-u)*.154,.788,z-.211+.397*v],p,{mode:VERSE,seed:j+(k<0?7:0)})
  }
  split(b,[[.074,.537,-2.354,.004],[.319,.611,-2.199,.022],[.695,.767,-1.996,.031],[.76,.803,-1.541,.002]],e,p,{life:28,wind:0,hairs:1})
 })
 return finish(b,[[.119,.454,-2.393],[.538,.473,-2.274],[.831,.627,-2.133],[.963,.782,-1.862]],[[.047,.496,2.317],[.421,.51,2.283],[.754,.607,2.181],[.921,.782,1.937]],{radius:R,plate:.314,tail:2.329,fc:p})
}
study.push(sealStone,editions)

// 53. A bent calculating frame spanning the full tail. Beads slide on
// the very same tilted axes as the rods, and cannot cross the beam.
function abacus(b){
 let [d,i,m,p,e]=inks[b.id],R=.381,black='#2e2433',red='#ab3427',dark='#325657',jade='#8ee2bc'
 baseWash(b,.613,.441,2.043)
 b.ridge([[-2.343,.432,.428,.043],[-2.042,.679,.639,-.223],[-1.312,.673,.716,-.259],[-.61,.521,.632,-.227],[.676,.616,.631,-.202],[1.376,.714,.664,-.228],[2.224,.651,.53,-.193]],i,{shade:m,shape:4.14})
 glass(b,[[-1.201,.242,.808,-.147],[-.743,.437,.987,-.232],[-.227,.577,1.136,-.506],[.38,.536,1.137,-.536],[.888,.367,.872,-.137],[1.168,.241,.686,-.097]],'#356056')
 const pos=(x,h)=>[x,.704+h,2.169-h*.387]
 for(let h of [0,.435,.739])b.line([pos(-.821,h),pos(0,h),pos(.821,h)],h===.435?m:i,h===.435?.029:.049,{shade:d})
 for(let j=-4;j<=4;j++){
  let x=j*.164
  b.line([pos(x,0),pos(x,.739)],p,.013,{n:3,m:4})
  for(let l=0;l<5;l++){
   let h=l<4?.087+.069*l:.632
   let o={life:BEAD,phase:1+Math.abs(j)%3,range:l===4?-.096:.073}
   let c=l===4?p:j%2?e:red
   b.adorn("counter "+j+"/"+l,()=>jadeCounter(b,pos(x,h),c,l===4?m:j%2?dark:i,j%2?jade:p,o))
  }
 }
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{turnIn:.247,height:.078,width:.154,drop:.117,rim:p})
  b.line([pos(.81,-.056),pos(.81,.373),pos(.81,.813)],i,.044,{shade:d})
  b.line([pos(.814,.71),[.772,.956,1.163],[.684,.619,.923]],m,.027)
  b.ribbon([[.046,.341,2.289,.034],[.454,.424,2.211,.146],[.853,.586,2.095,.15],[1.042,.824,1.611,.016]],i,{axis:'y',shade:red})
  b.ribbon([[.043,.366,-2.352,.007],[.446,.318,-2.241,.153],[.763,.493,-2.092,.111],[.999,.843,-1.508,.035],[.803,.829,-.813,.001]],i,{shade:d,axis:'y'})
  b.line([[.056,.466,-2.357],[.494,.573,-2.128],[.679,.781,-1.644],[.581,.842,-1.218],[.393,1.051,-.377],[.512,.816,.619]],p,.017,{shade:e})
  for(let j=0;j<3;j++){
   let h=.311+j*.143,x=.837+j*.025
   b.line([[x,h+.137,-.903],[x,h,-.512],[x,h,.48],[x,h+.126,.902]],j===1?e:i,.028,{n:11})
   for(let t of [-1,1])for(let l of [0,1])b.oval([x,h,t*(.212+.146*l)],[.088,.079,.064],j===1?p:j===0?m:i,{mode:JADE,shade:l?red:e,n:10,m:5})
  }
  split(b,[[.156,.517,-2.284,.006],[.281,.636,-1.982,.059],[.369,.747,-1.614,.073],[.231,.804,-1.291,.003]],e,jade,{axis:'x',life:28,wind:0})
 })
 return finish(b,[[.062,.489,-2.37],[.363,.421,-2.334],[.719,.541,-2.159],[.941,.674,-1.946]],[[.077,.432,2.332],[.513,.479,2.278],[.814,.562,2.194],[.958,.749,1.934]],{radius:R,plate:.309,tail:2.313,fc:p})
}

// 54. A dense root, an open tip, and a forked pool of dragged ink.
// Every hair follows a slightly different centre line.
function brush(b){
 const [d,i,m,p,e]=inks[b.id],R=.352,ochre='#c78943',amber='#efbd76'
 baseWash(b,.434,.398,2.082)
 const shape=[[-2.493,.006,.443,-.016,.022],[-2.316,.24,.521,-.087],[-1.974,.471,.592,-.19],[-1.586,.63,.717,-.331],[-1.214,.622,.696,-.309],[-.321,.496,.553,-.202],[.612,.47,.627,-.241],[1.441,.562,.639,-.221],[2.201,.339,.472,-.162]]
 b.ridge(shape,d,{shade:m,shape:1.92})
 let bristle=curve(shape.slice(0,5))
 glass(b,[[-1.229,.261,.712,-.08],[-.653,.366,.881,-.212],[.126,.394,1.031,-.428],[.674,.386,1.057,-.446],[1.184,.329,.863,-.298],[1.631,.189,.71,-.104]],m)
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,d,m,{turnIn:.298,height:.074,reach:.201,rim:p,width:.123,drop:.098,lean:.435})
  for(let j=0;j<(b.lod?8:19);j++){
   let lane=j/(b.lod?8:19)
   let A=Array.from({length:9},(_,l)=>{
    let t=l/8,[z,w,h,dh]=bristle(t),s=lane+.052*Math.sin(2*t+j)
    return [w*s,h+dh*s*s+.02+.036*t*b.r(),z+.081*t*Math.sin(2.14*j),.001+.057*Math.sin(t*2.05)*(.563+b.r()*.66)]
   })
   b.ribbon(A,j%3?d:i,{mode:DRY,shade:j%4?p:m,wind:.012,n:13,m:3,life:7,range:.18})
  }
  let trail=[[.034,.357,-2.385,.001],[.448,.318,-2.017,.082],[.834,.573,-1.811,.137],[.991,.824,-1.324,.081],[.874,.668,-.803,.139],[.702,.378,-.233,.113],[.781,.296,.568,.098],[.944,.527,.967,.064],[1.058,.847,1.343,.022]]
  split(b,trail,m,p,{range:.314,wind:.193,phase:k})
  for(let l=0;l<3;l++){
   let A=trail.slice(3).map(([x,y,z,r],j)=>[x-.131+.061*l,y+.085*l-.136,z,.41*r])
   b.ribbon(A,l===0?e:p,{axis:'y',mode:DRY,shade:d,life:NIB,phase:l*.43,range:.447,wind:.211})
  }
  let pen=[[.516,.521,-1.006,.092],[.563,.6,-.343,.083],[.523,.624,.298,.076],[.554,.701,.972,.064],[.679,.771,1.751,.059],[.728,.81,2.196,.041]]
  b.line(pen,ochre,.081,{n:24,m:9,mode:WASH,shade:amber})
  for(let j of [.041,.089,.18,.77,.807,.94])b.oval(curve(pen)(j),[.093,.093,.034],j>.8?e:d,{mode:WASH,shade:i,n:11,m:5})
  b.ribbon([[.056,.461,2.271,.018],[.467,.526,2.196,.129],[.882,.638,2.083,.102],[.994,.797,1.694,.007]],d,{axis:'y',shade:m})
  for(let j=0;j<(b.lod?3:7);j++){
   let t=j/(b.lod?3:7)
   let h=.793+.147*t
   let A=[[.258+.46*t,.623,1.179,.021],[.244+.541*t,h,1.592,.113],[.287+.514*t,h+.157*Math.cos(3.61*j),1.941,.097],[.215+.601*t,h+.267*Math.sin(j),2.293,.062],[.529+.369*t,h+.39*Math.sin(j*1.97),2.459+.262*t,.001]]
   b.ribbon(A,j%3?i:p,{axis:'x',shade:j===3?e:d,mode:DRY,life:NIB,phase:2.131*j,range:.9,wind:.44,n:18,m:4})
   if(j%2===1)flake(b,.45+.381*t,h,2.315,j===1?e:d,.026,.6)
  }
 })
 return finish(b,[[.077,.488,-2.417],[.287,.464,-2.272],[.661,.506,-2.071],[.937,.733,-1.81]],[[.044,.397,2.314],[.374,.447,2.266],[.717,.581,2.199],[.984,.707,1.936]],{radius:R,plate:.292,tail:2.289,fc:p,ports:[.365,.278,2.191]})
}
study.push(abacus,brush)

// 55. A steelyard suspended from a fork, the load at the short end and
// the poise sliding along the long arm. The pivot lies off the mid-line.
function scales(b){
 let [d,i,m,p,e]=inks[b.id],R=.379,reed='#d4aa61',green='#317369'
 baseWash(b,.559,.418,2.044)
 b.ridge([[-2.386,.128,.451,-.148],[-2.044,.483,.583,-.201],[-1.344,.748,.774,-.227],[-.41,.732,.703,-.259],[.736,.603,.602,-.238],[1.404,.729,.712,-.313],[2.199,.584,.521,-.224]],i,{shade:d})
 glass(b,[[-1.271,.261,.741,-.087],[-.842,.412,.98,-.218],[-.242,.567,1.143,-.475],[.323,.577,1.114,-.418],[.899,.343,.826,-.201],[1.244,.276,.746,-.063]],'#765140')
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{turnIn:.212,height:.083,reach:.16,drop:.163,rim:p})
  b.ribbon([[.021,.367,-2.368,.051],[.538,.308,-2.209,.081],[.91,.541,-2.003,.142],[1.013,.842,-1.439,.087],[.858,.772,-.917,.071],[.742,.409,-.199,.145],[.687,.361,.372,.137],[.838,.561,1.131,.006]],k<0?green:i,{axis:'y',shade:m})
  for(let j=0;j<2;j++){
   let y=.329+j*.117
   b.line([[.773,.72,-1.071],[.801,y+.087,-.593],[.867,y,-.141],[.821,y,.396],[.821,.671,1.027]],j===1?e:d,.016)
  }
  split(b,[[.088,.379,2.303,.041],[.426,.466,2.243,.153],[.873,.598,2.068,.178],[.998,.879,1.44,.041],[.807,.67,1.042,.009]],d,m,{life:28,wind:.015})
  b.line([[.626,.691,1.081],[.434,.927,1.326],[-.181*k,1.266,1.661],[.146,.769,2.008],[.591,.546,2.181]],i,.049,{shade:m})
  split(b,[[.061,.474,-2.396,.017],[.419,.648,-1.891,.12],[.541,.821,-1.373,.078],[.393,.917,-.824,.001]],m,p,{axis:'x',range:.16,wind:.031})
 })
 let o={life:WEIGH,phase:1.289,range:0},weight={...o,range:.887}
 b.line([[-1.03,1.297,1.619,.046],[-.264,1.289,1.701,.056],[.257,1.291,1.741,.045],[1.079,1.307,1.792,.027]],d,.042,{...o,shade:m,m:9})
 for(let j=0;j<16;j++){
  let x=-.089+.071*j
  b.line([[x,1.264,1.778+x*.084],[x,1.315+(j%3?0:.023),1.778+x*.084]],p,j%3?.006:.011,{...o,n:3,m:4})
 }
 collar(b,[-.201,1.348,1.711],[.114,0,0],[0,.203,0],.132,e,o)
 b.oval([-.182,1.291,1.739],[.057,.057,.061],e,{n:10,m:6})
 collar(b,[.571,1.218,1.767],[.124,0,0],[0,.141,0],.119,p,weight)
 pipe(b,[.571,1.11,1.782],[.571,.819,1.827],.089,.166,green,m,{...weight,lip:e,mode:WASH})
 for(let x of [-.98,-.667,-.353])b.line([[-.707,1.315,1.64],[(x-.707)/2,1.058,1.742],[x,.811,1.858]],reed,.012,{...o,n:6,m:4})
 b.add(31,9,(u,v)=>[-.666+.358*v*Math.sin(u*TAU),.687+v*v*.133,1.819+.351*v*Math.cos(u*TAU)],e,{...o,grade:-1,shade:i})
 collar(b,[-.666,.817,1.819],[.361,0,0],[0,0,.351],.039,p,o)
 b.oval([-.648,.85,1.806],[.166,.105,.143],green,{...o,mode:JADE,n:11,m:7})
 return finish(b,[[.041,.441,-2.417],[.388,.434,-2.314],[.762,.542,-2.122],[.927,.717,-1.985]],[[.046,.483,2.317],[.418,.534,2.304],[.783,.629,2.173],[.887,.783,1.963]],{radius:R,plate:.341,tail:2.327,fc:p})
}

// 56. Eroded ink limestone. The drawing is cut twice, and connected
// along every contour, including each of the four holes.
function rock(b){
 const [d,i,m,p,e]=inks[b.id],R=.416,moss='#7d9751',mist='#ccceb3'
 baseWash(b,.721,.502,2.024)
 b.ridge([[-2.393,.122,.452,-.109],[-2.141,.591,.537,-.199],[-1.496,.804,.919,-.357],[-.72,.611,.8,-.296],[.41,.632,.572,-.246],[.967,.716,.731,-.327],[1.817,.813,.596,-.211],[2.207,.622,.532,-.201]],i,{shade:m})
 glass(b,[[-1.212,.361,.853,-.122],[-.71,.474,1.18,-.408],[-.12,.643,1.281,-.652],[.414,.564,1.21,-.581],[.947,.423,.873,-.186]],m)
 let outline=[[.062,.01],[.134,.172],[.029,.271],[.003,.438],[.109,.65],[.232,.711],[.214,.883],[.262,.986],[.401,.944],[.487,.78],[.421,.61],[.553,.634],[.683,.802],[.843,.819],[.972,.744],[.982,.591],[.903,.507],[.85,.366],[.924,.268],[.979,.041],[.684,.087],[.617,.166],[.413,.089],[.271,.025]]
 let holes=[[.229,.441,.122,.156],[.478,.371,.077,.112],[.732,.542,.091,.151],[.335,.801,.051,.059]].map(([x,y,r,h],j)=>circle(x,y,r,h,b.lod?12:21).map(([a,z],l)=>[a+.008*Math.cos(2.3*l+j),z+.017*Math.sin(l*2.4)]))
 let stone=(u,v,s=0)=>[(u-.5)*1.743+.091*Math.sin(6*v+u)*s,.421+1.163*v+.061*s,2.134-.354*v-.17*(u-.5)**2-.487*s+.053*Math.sin(19*u+v*11)]
 for(let s of [0,1])b.cut(outline,holes,(u,v)=>stone(u,v,s),s?p:m,{shade:s?m:i,mode:WASH})
 for(let [j,loop] of [outline,...holes].entries()){
  let a=loop.concat([loop[0]])
  b.add(a.length-1,b.lod?5:11,(u,v,l)=>{
   let [x,y]=a[l]
   return stone(x+.022*Math.sin(3.14*v)*Math.cos(l*1.371),y+.038*Math.sin(PI*v)*Math.sin(l*1.324),v)
  },j===0?p:d,{shade:m,grade:-1})
  b.line(a.map(([x,y])=>stone(x,y)),j===3?moss:mist,j===0?.027:.016,{mode:DRY,n:a.length-1,m:5,shade:i})
 }
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,m,i,{turnIn:.178,height:.129,drop:.132,rim:mist,width:.194,lean:.437})
  let map=(u,v)=>[.818+.156*v+.041*Math.sin(9*u),.236+.558*v+.087*Math.cos(TAU*u),1.842*(u-.5)]
  b.cut([[0,0],[0,1],[.224,.846],[.396,.929],[.478,.619],[.704,.816],[.878,.939],[1,1],[1,0],[.708,.109],[.341,.028]], [circle(.244,.491,.097,.213,14),circle(.66,.391,.131,.19,14)],map,i,{shade:m})
  split(b,[[.029,.411,-2.384,.007],[.428,.306,-2.173,.086],[.659,.491,-1.994,.157],[.738,.747,-1.742,.219],[.906,.889,-1.38,.108],[.821,.663,-.719,.001]],i,m,{range:.128,wind:0})
  split(b,[[.093,.426,2.299,.027],[.438,.476,2.266,.113],[.81,.592,2.117,.118],[.953,.872,1.913,.026]],i,m,{life:28,wind:0})
  for(let j=0;j<3;j++){
   let z=-1.967+j*.281
   b.oval([.519,.787+j*.079,z],[.086+.026*j,.119,.247],j===1?i:m,{shade:mist,mode:WASH,n:b.lod?8:14,m:b.lod?5:8})
  }
 })
 let branch=[[.348,.609,1.986,.031],[.429,.987,1.922,.027],[.573,1.271,1.843,.018],[.839,1.347,1.789,.013],[.964,1.507,1.804,.001]]
 b.line(branch,d,.018,{shade:e,life:7,range:.312})
 for(let j=0;j<12;j++){
  let t=.374+j*.055,[x,y,z]=curve(branch)(t),s=j%2?1:-1
  b.ribbon([[x,y,z,.004],[x+s*.061,y+.087,z+.019,.056],[x+s*.112,y+.096,z+.087,.037],[x+s*.151,y+.093,z+.126,.003]],j%2?e:'#cd782e',{axis:'z',mode:DRY,life:7,phase:j,n:8,m:3})
  if(j%4===1)flake(b,x,y+.067,z,e,.058,.41)
 }
 return finish(b,[[.028,.434,-2.402],[.446,.442,-2.288],[.768,.547,-2.107],[.979,.771,-1.946]],[[.041,.498,2.336],[.41,.509,2.296],[.739,.571,2.217],[.891,.764,1.946]],{radius:R,plate:.349,tail:2.331,fc:p})
}
study.push(scales,rock)
