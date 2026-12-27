import {PI,TAU} from '../util.js'
import {clamp,mix,rng,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,jewel,chain,carved,relief} from './toolkit.js'
import {piece} from './fabrication.js'

const pair=[-1,1],{cos,sin,abs,max,min,sqrt}=Math
const cream='#d1cca8',gilt='#d2a559',ink='#243b3e',jade='#33726a',umber='#693727'
const river=['#3e5351','#758982','#bdc5b1','#398479','#812d1b','#daac65']
const mountain=['#324a55','#616d6f','#bac5b3','#44686b','#593827','#a99056']
const stone=['#52554d','#898677','#cdbf95','#8b755e','#844623','#bd9354']
const tones=[river,mountain,stone]

// voussoirs are swept perpendicular to the curved, banked deck. The arch
// feet follow its grade, but the stone cutwaters always stand vertical.
function arch(o,b,road,l,r,rise,pigment,cap){
 let {t}=o
 const [shade,wall,light,glaze,wood,gold]=tones[pigment]
 const n=23,odd=Math.floor(n/2),rows=[]
 for(let i=0;i<=n;i++){
  const a=i*PI/n,u=.5-.5*cos(a),s=mix(l,r,u),q=t.sample(s,0,0,{},road)
  let y=-2.174-rise*(1-sin(a))
  const at=(x,v)=>[q.x+q.right*x,q.y+q.bank*x+v,q.z+q.sin*x]
  rows.push({at,q,s,y,u})
 }
 for(let k of pair){
  const pt=({q,at},x,h)=>at(k*(q.width+x),h)
  const tile=(x1,y1,x2,y2,c,intensity=1,slot=0)=>{
   for(let i=0;i<n;i++){
    let a=rows[i],z=rows[i+1]
    let pr=h=>[0,h,0,0,(z.u-a.u)*6,0,(z.u-a.u)*6,h]
    b.quad(pt(a,x1,y1),pt(a,x2,y2),pt(z,x2,y2),pt(z,x1,y1),c,intensity,slot,pr(1))
   }
  }
  tile(.255,-1.122,.36,-1.361,glaze,1.14,skin.rail)
  tile(.36,-1.361,.351,-1.646,wood,1.04,skin.wood)
  tile(.351,-1.646,-.551,-1.618,shade,.715)
  let foot=-.471
  for(let i=0;i<n;i++){
   let a=rows[i],z=rows[i+1]
   const key=i===odd,brow=key?.237:.052*(i%2)
   const outside=foot+.727+brow,inside=foot-.667
   const at=(u,x,y)=>pt(u,x,u.y+y)
   const side=(x,c,w)=>b.quad(at(a,x,.09),at(z,x,.09),at(z,x,-w),at(a,x,-w),c,key?1.071:i%2?.914:1,skin.wall)
   const w=key?1.024:.813
   side(outside,key?gold:light,w)
   side(inside,wall,w)
   b.quad(at(a,inside,-w),at(z,inside,-w),at(z,outside,-w),at(a,outside,-w),shade,.762,skin.rock)
   b.quad(at(a,outside,.091),at(a,outside,-w),at(a,inside,-w),at(a,inside,.091),shade,.71)
   b.quad(at(z,outside,.091),at(z,outside,-w),at(z,inside,-w),at(z,inside,.091),shade,.71)
   for(let x of [foot+.61,foot-.624]){
    const dn=(z.u-a.u)*6.1
    b.quad(at(a,x,0),at(z,x,0),pt(z,x,-1.411),pt(a,x,-1.411),wall,x>foot?.944:.682,skin.brick,
     [0,-a.y*.225,dn,-z.y*.225,dn,.35,0,.35])
   }
   if(i%3===2&&i<n-1){
    const f=rows[i]
    beam(b,pt(f,-.878,-2.281),pt(f,.415,-1.081),.126,wood,.107,5,skin.wood)
    beam(b,pt(f,-.742,-1.105),pt(f,.702,-1.105),.172,wood,.17,5)
    beam(b,pt(f,.652,-1.105),pt(f,.731,-1.105),.185,gold,.137,5)
   }
  }
  // Continuous mineral green fascia and a thin brass arris, with modillions
  // to catch the light from a car on the other side of the water.
  const line=rows.map(v=>pt(v,.389,-1.57))
  chain(b,line,gold,.045,4)
 }
 for(let idx of (cap?[0,n]:[0])){
  const {at,q,y}=rows[idx]
  for(let k of pair){
   const x=(q.width-.71)*k
   const ground=o.terrain.at(q.x+q.right*x,q.z+q.sin*x)
   const depth=max(3.673-y,q.y-max(-7,ground)+3.194)
   const toe=(z,v)=>[q.x+q.right*x+q.sin*z,q.y+q.bank*x+v,q.z+q.sin*x-q.right*z]
   const shaft=(low,high,ra,rb,c,slot,m=8)=>{
    let prev
    for(let j=0;j<=m;j++){
     let a=(j+.5)*TAU/m
     const p=(v,r)=>at(x,0).map((u,i)=>u+(i===1?v:r*(i===0?(cos(a)*q.right+1.496*sin(a)*q.sin):(cos(a)*q.sin-1.496*sin(a)*q.right))))
     let base=p(low,ra),top=p(high,rb)
     if(prev)b.quad(prev[0],prev[1],top,base,c,.895+.194*cos(a+.37),slot,[0,(high-low)/3.12,0,0,.63,0,.63,(high-low)/3.12])
     prev=[base,top]
    }
   }
   shaft(-depth,y-.71,1.761,1.064,wall,skin.brick)
   shaft(y-1.025,y-.6,1.286,1.684,glaze,skin.rail)
   shaft(y-.61,y-.36,1.677,1.651,light,skin.wall)
   shaft(y-.38,-1.61,.951,.692,wall,skin.brick)
   shaft(-2.079,-1.655,1.084,1.219,wood,skin.rail)
   for(let sign of pair){
    const front=toe(2.263*sign,y-.661)
    beam(b,front,toe(1.396*sign,y-1.574),.252,light,.133,6)
   }
   if(depth+y>9.761)for(let v=y-4.661;v>1.3-depth;v-=6.743){
    const w=1.167+clamp((y-v)/(depth+y))*.724
    shaft(v-.128,v+.18,w,w,shade,skin.rail)
    shaft(v+.178,v+.341,w,w+.14,light,skin.wall)
   }
  }
  for(let sign of pair){
   const x=(q.width-.73)
   const inner=k=>at(x*k,y-.749)
   beam(b,at(x*sign,y-.673),at(x*sign*.256,y+.662),.367,glaze,.276,7,skin.wood)
   if(sign<0)beam(b,inner(sign),inner(-sign),.332,wall,.332,8,skin.brick)
  }
 }
}
export function vaultedRoad(o,road,start,end,n,rise,pigment=0){
 const label='inkArch'+road+'_'+Math.floor(start)+'_'
 for(let j=0;j<n;j+=3){
  piece(o,label+j,b=>{
   for(let a=j;a<min(j+3,n);a++){
    arch(o,b,road,mix(start,end,a/n),mix(start,end,(a+1)/n),rise,pigment,a===n-1)
   }
  })
 }
}

export function jadePass(o){
 const {t}=o
 till(o)
 vaultedRoad(o,0,146,434,12,2.526,0)
 vaultedRoad(o,0,434,610,7,4.631,0)
 vaultedRoad(o,0,3176,3324,5,5.048,2)
 vaultedRoad(o,0,3324,3540,7,4.84,2)
 vaultedRoad(o,0,3540,3759,8,3.803,2)
 let w=t.forks[1].feature
 vaultedRoad(o,2,1101,w.s-.311,3,6.217)
 vaultedRoad(o,2,w.e+.297,1523,6,8.107)
 vaultedRoad(o,2,1523,1627,3,4.623)
}


const fire='#bc4022',stoneWhite='#ebe3c4',lacquer='#66261d',deep='#135157'
function turns(b,k,x,y,z,f){
 // Chiselled head and two trailing strokes of a cloud, with an ochre inset.
 const curls=[
  [[0,0,.138],[.553,-.209,.174],[1.397,.054,.132],[1.986,.664,.27],[1.499,1.176,.242],[1.006,.861,.227],[1.498,.59,.029]],
  [[1.629,.131,.253],[2.292,.327,.176],[2.918,.655,.264],[3.861,1.631,.138],[4.628,1.939,.016]],
  [[2.621,.473,.162],[3.533,.531,.146],[4.268,.997,.122],[5.162,1.437,.026]]
 ]
 for(let stroke of curls){
  const pt=(d,h,r,v=0)=>[x+k*d*f,y+h*f,z+v*r*f,r*f*(v===0?1:.192)]
  carved(b,stroke.map(p=>pt(...p)),jade,.2,7,3)
  carved(b,stroke.map(p=>pt(...p,.954)),gilt,.041,4,3)
 }
}

export function pairedGates(make){
 for(let i=0;i<2;i++)make('jadeBeacon'+i,b=>{
  const firewood=i?jade:fire,counter=i?lacquer:deep
  b.clad(skin.rock,0,-3.761,0,2.718,4.317,2.616,ink,1,.78)
  b.clad(skin.wall,0,.331,0,2.356,.427,2.241,cream,1,.906)
  b.prism(0,.778,0,1.742,.224,1.742,counter)
  b.pole(0,0,.991,.591,.932,cream,.679,10)
  b.pole(0,0,1.536,5.561,.517,firewood,.437,16,skin.wood)
  for(let [h,r,d,c] of [[1.416,.8,.196,ink],[1.591,.779,.227,gilt],[1.831,.628,.464,counter],
    [2.307,.573,.109,gilt],[5.51,.522,.109,gilt],[5.612,.544,.44,counter],[6.029,.682,.219,gilt]]){
   b.pole(0,0,h,d,r,c,r-.022,12)
  }
  for(let j=0;j<8;j++){
   let a=j*TAU/8,pt=(d,y)=>[cos(a)*d,y,sin(a)*d]
   beam(b,pt(.958,.871),pt(.738,1.312),.183,stoneWhite,.124,6)
   beam(b,pt(.443,6.171),pt(1.237,6.941),.177,counter,.116,6)
  }
  b.roof(0,6.932,0,3.683,3.513,.906,counter,firewood,false,.034)
  for(let a of pair){
   b.clad(skin.wood,0,6.276,a*.428,2.081,.249,.313,firewood)
   b.clad(skin.wood,a*.426,6.616,0,.342,.214,2.484,counter)
   b.prism(0,6.793,a*.53,2.991,.251,.44,gilt)
   if(a<0)continue
   turns(b,1,.213,5.874,.141,.682)
   const x=1.727
   b.pole(x,.154,4.137,1.841,.024,ink,.024,6)
   b.lantern(x,4.023,.154,i?'#e33b21':'#ffd982',.947)
   b.pole(x,.154,2.935,.768,.036,fire,.027,6)
  }
  b.pole(0,0,7.817,.116,.263,gilt,.33,9)
  jewel(b,0,8.151,0,.311,.318,.311,i?fire:gilt)
  b.pole(0,0,8.409,.396,.16,cream,.006,9)
 })
}
function till(o){
 const {t,at,clear,terrain}=o,f=t.forks[1],R=rng(856502)
 const rock=(s,x,width,h,len,type,flora=null,scale=1)=>{
  let p=t.sample(s,x,0,{},2)
  const a=-p.heading+(R()-.5)*1.511
  const bottom=max(-7,terrain.at(p.x,p.z)-6.11)
  if(h>=0&&!clear.rim(p,1.116*width))return
  let top=p.y+h
  at('spireJiang'+type,{...p,y:bottom},a,width,top-bottom,len)
  if(flora){
   const d=[.125,-.26,-.188,.092][type]*width
   p.x+=cos(a)*d;p.z-=sin(a)*d;p.y=top-.368*scale
   at(flora,p,a,scale*(x<0?1:-1),scale*.911,scale*.905)
  }
 }
 let e=f.feature
 for(let [s,k] of [[e.s,-1],[e.e,1]]){
  // The piers at the lips stand on separate outcrops. No tie crosses
  // the flight line; silhouettes on the far side frame the landing.
  rock(s+k*14,.4,16.8,-2.148,13.77,2)
  rock(s+k*3,.2,9.713,-1.692,8.84,3)
  for(let side of pair){
   let d=s+k*3.617
   let p=t.sample(d,side*6.513,0,{},2)
   at('jadeBeacon'+(k>0?1:0),p,-p.heading,side*(k>0?1.19:.856),k>0?1.13:.812,k>0?1.151:.931)
   rock(d,side*7.022,7.446,-1.151,7.145,0)
  }
 }
 for(let line of [
  [1146,16,7.8,3.1,6.491,0,'tree_cloudPine',.91],
  [1170,-23,12.689,7.32,12.636,2,'tree_cloudPine',1.251],
  [1177,-39,23,13,19.236,1,'tree_cloudPine',1.013],
  [1191,21,10.617,-4.971,9.869,1,'tree_plum',.873],
  [1201,-13,5.84,1.028,7.576,1,'tree_plum',.665],
  [1254,-39,18.142,6.547,17.465,0,'tree_cloudPine',1.119],
  [1296,33,21.8,3.137,21.842,2,'tree_cloudPine',.912],
  [1307,47,22,13.637,21.51,1,'tree_cloudPine',1.128],
  [1326,-15,8.471,1.46,8.589,0,'tree_plum',.882],
  [1352,-26,16.341,9.13,15.382,2,'tree_cloudPine',.729],
  [1359,-64,28,31,27.892,1,'pagoda',.454],
  [1376,21,10.884,-2.616,12.187,2,'tree_plum',.817],
  [1391,32,20.419,-5.716,18.319,0,'tree_plum',1.141],
  [1455,-25,16.311,2.073,14.11,1,'tree_plum',1.117],
  [1473,-16,9.51,-1.317,8.374,2,'tree_plum',.766],
  [1520,27,16,-7.314,12.941,0,'tree_cloudPine',1.09],
  [1547,-24,15.312,-2.228,11.746,2,'tree_plum',.912],
  [1588,-29,14,3.71,14.42,1,'tree_plum',.843]
 ])rock(...line)
}

