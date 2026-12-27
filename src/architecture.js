import {shoreStone} from './world/shoreStone.js'
import {coloursOf} from './journeys/atlas.js'
import {bridgeSpindles} from './world/skyBridge.js'
import {mountainModels} from './world/mountainTemple.js'
import {drumModels} from './world/guardDrum.js'
import {ancientTrees,fernForms} from './world/cypress.js'
import {gibbons} from './world/vineBridge.js'
import {stageModels} from './world/shuOpera.js'
import {oxRelics} from './world/oxTunnel.js'
import {oxStoneModels} from './world/stoneOx.js'
import {shopModels} from './world/lanternShop.js'
import {groveModels} from './world/shuGrove.js'
import {cloisterModels} from './world/shuCloister.js'
import {shuTowerModels} from './world/shuTower.js'
import {loomModels} from './world/skyLoom.js'
import {dyerModels} from './world/dyeLane.js'
import {shuMillModels} from './world/shuMill.js'
import {sunModels} from './world/westernSun.js'
import {bianzhong} from './world/chimeCloud.js'
import {vaneModels} from './world/anemoscope.js'
import {campModels} from './world/ridgeCamp.js'
import {grainModels} from './world/grain.js'
import {canopyModels} from './world/skyTrestle.js'
import {capstanModels} from './world/mortise.js'
import {relayModels} from './world/packTrain.js'
import {gateBladeModels} from './world/jianBridge.js'
import {villageShu} from './world/shuVillage.js'
import {jialingModels} from './world/jialing.js'
import {mountainPass,staff} from './world/jianGate.js'
import {skylineRig} from './world/wuHaul.js'
import {ridgeModels} from './world/redRidge.js'
import {carouselModels} from './world/horseLamp.js'
import {moonHallModels} from './world/moonHall.js'
import {cassiaModels} from './world/cassia.js'
import {mountainBellModels} from './world/eveningBell.js'
import {wheelModels} from './world/jadeWheel.js'
import {kiteModels} from './world/paperSwallows.js'
import {vaultModels} from './world/moonCave.js'
import {silkFrames} from './world/flyingSilk.js'
import {loftModels} from './world/loftTown.js'
import {bowModels} from './world/woodenBow.js'
import {walkModels} from './world/cloudWalk.js'
import {qingModels} from './world/stoneNotes.js'
import {rigModels} from './world/tianSuo.js'
import {skyModels} from './world/skyPavilion.js'
import {dripModels} from './world/cloudDrop.js'
import {astroModels} from './world/astrarium.js'
import {liftModels} from './world/skyLift.js'
import {wuGrove} from './world/wuForest.js'
import {wuRocks} from './world/wuRock.js'
import {shuRocks} from './world/shuStone.js'
import {graniteShapes} from './world/granite.js'
import {pineModels} from './world/welcomingPine.js'
import {fanModels} from './world/fanShop.js'
import {stoneBridgeModels} from './world/stoneBridge.js'
import {teaHouses} from './world/teaHill.js'
import {galleryModels} from './world/listening.js'
import {bambooModels} from './world/youhuang.js'
import {rainMarketModels} from './world/rainMarket.js'
import {gardenModels} from './world/riverGarden.js'
import {fishingModels} from './world/fishing.js'
import {riverHouseModels} from './world/riverHouses.js'
import {winterDragon} from './world/hiddenDragon.js'
import {frostModels} from './world/hoarfrost.js'
import {outpostModels} from './world/outposts.js'
import {iceModels,parapetStone} from './world/winter.js'
import {sills} from './world/abutment.js'
import {silkModels} from './world/silk.js'
import {postModels} from './world/relay.js'
import {caravanModels} from './world/caravan.js'
import {caveModels} from './world/grotto.js'
import {springModels} from './world/oasis.js'
import {citizens} from './world/citizens.js'
import {canalModels} from './world/canal.js'
import {cordModels} from './world/lamplight.js'
import {marketModels} from './world/songstreet.js'
import {watersideModels} from './world/tea.js'
import {lotusModels} from './world/lotus.js'
import {ridgePines} from './world/ridgePines.js'
import {saplings} from './world/saplings.js'
import {paintedGrove} from './world/orchard.js'
import {scrollModels} from './world/jiangshan.js'
import {fallsModels} from './world/waterfalls.js'
import {reliefPosts} from './world/banks.js'
import {registerWays} from './world/thresholds.js'
import {routes} from './itineraries.js'
import {villageModels} from './world/village.js'
import {millModels} from './world/mill.js'
import {portModels} from './world/port.js'
import {vessels} from './world/boats.js'
import {reefModels} from './world/reefs.js'
import {naturalArch} from './karst.js'
import {gateways} from './gates.js'
import {markerModels} from './wayfinding.js'
import {cragModels} from './crags.js'
import {skin} from './craft.js'
import {bridgeModels} from './junctions.js'
import * as T from 'three'
import {geom,color,V,PI,TAU} from './util.js'
import {mix,rng} from './data.js'
import {palettes} from './palette.js'
const bases={}
function tinted(hex,s=1){
 const b=bases[hex]||(bases[hex]=color(hex))
 return [b.r*s,b.g*s,b.b*s]
}
export function Builder(theme){
 this.theme=theme;this.v=[];this.c=[];this.ix=[];this.tiles=[]
}
Builder.prototype.quad=function(a,b,c,d,k,shade=1,slot=0,uv){
 let st=uv||[0,0,0,1,1,1,1,0]
 for(let i=0;i<8;i+=2)this.tiles.push(st[i],st[i+1],slot)
 const idx=this.v.length/3
 this.v.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2],d[0],d[1],d[2])
 if(__DEV__&&(!Number.isFinite(this.v.at(-1)+a[0]+a[1]+a[2]+b[0]+b[1]+b[2]+c[0]+c[1]+c[2]+d[0]+d[1])))throw Error('Nonfinite corner')
 const tone=tinted(k,shade)
 this.c.push(...tone,...tone,...tone,...tone)
 const faces=this.detail?(this.fine||(this.fine=[])):this.ix
 faces.push(idx,idx+1,idx+2)
 if(!((slot===41||slot===46||this.canopy)&&(a===d||c===d)))faces.push(idx,idx+2,idx+3)
}
Builder.prototype.clad=function(slot,x,y,z,w,h,d,k,s=1,taper=1){this.prism(x,y,z,w,h,d,k,s,taper,slot)}
Builder.prototype.prism=function(x,y,z,w,h,d,k,s=1,taper=1,slot=0){
 let p=this.theme
 if(!slot){
  if(p.stone===k||p.rock===k)slot=h>5?skin.brick:skin.wall
  if(k===p.wood||k===p.rails||k==='#422619')slot=skin.wood
 }
 let face=(width,height)=>{
  let W=1,H=1
  if(slot===26){W=width*.83;H=height*.94}
  if(slot===skin.brick){W=width/4.77;H=height/4.13}
  if(slot===skin.wall||slot===skin.rock){W=width/3.81;H=height/3.91}
  if(slot===skin.wood){W=width/1.546;H=height/4.22}
  if(slot===skin.lintel){H=.5;W=Math.max(1,Math.round(width/height*.41))}
  if(slot===skin.rail){H=.25;W=Math.max(1,Math.round(width/height*.255))}
  return [0,0,0,H,W,H,W,0]
 }
 let ux=face(w,h),uz=face(d,h)
 let u=w*.5,v=d*.5,Y=y+h,U=u*taper,V=v*taper
 let a=[x-u,y,z-v],b=[x+u,y,z-v],c=[x+u,y,z+v],e=[x-u,y,z+v]
 let A=[x-U,Y,z-V],B=[x+U,Y,z-V],C=[x+U,Y,z+V],D=[x-U,Y,z+V]
 this.quad(a,A,B,b,k,.73*s,slot,ux)
 this.quad(b,B,C,c,k,.68*s,slot,uz)
 this.quad(c,C,D,e,k,.91*s,slot,ux)
 this.quad(e,D,A,a,k,s,slot,uz)
 this.quad(A,D,C,B,k,1.28*s)
 this.quad(a,b,c,e,k,.49*s)
}
Builder.prototype.pole=function(x,z,y,h,r,c,w2=r,n=8,slot=0){
 if(!slot&&c===this.theme.wood)slot=skin.wood
 for(let i=0;i<n;i++){
  let k=TAU*i/n,t=TAU*(i+1)/n
  let a=Math.sin(k),b=Math.cos(k),f=Math.sin(t),e=Math.cos(t)
  this.quad([x+a*r,y,z+b*r],[x+f*r,y,z+e*r],[x+f*w2,y+h,z+e*w2],[x+a*w2,y+h,z+b*w2],c,.76+.275*Math.cos(k+.568),slot,[i/n,0,(i+1)/n,0,(i+1)/n,1,i/n,1])
 }
}
Builder.prototype.roof=function(x,y,z,w,d,h,tile,edge,full=false,ridge=.57){
 // Four sloped flanks, a straight ridge and gently lifted corners.
 const link=(side,u,v)=>{
  let t=u*2-1,j=h*(v*.49+v*v*.51)
  let curl=.32*h*Math.pow(Math.abs(t),3)*(1-v)**1.7
  let tx=side%2===0?(side===0?1:-1)*t*mix(w*.5,w*ridge*.5,v):(side===1?1:-1)*mix(w*.5,w*ridge*.5,v)
  let tz=side%2===0?(side===0?1:-1)*d*.5*(1-v):(side===1?-1:1)*t*d*.5*(1-v)
  return [x+tx,y+j+curl,z+tz]
 }
 for(let i=0;i<4;i++){
  let n=full?20:7,m=full?4:3
  for(let a=0;a<n;a++){
   let u=a/n,t=(a+1)/n
   for(let b=0;b<m;b++){
    let v=b/m,q=(b+1)/m
    let A=link(i,u,v),B=link(i,t,v),C=link(i,t,q),D=link(i,u,q)
    let shade=(.7+.31*Math.cos(i*PI/2+.17))*((a%2)*.136+.93)+.19*v
    let width=Math.max(1,Math.round((i%2===0?w:d)/4.182)),height=1
    this.quad(A,B,C,D,tile,shade,skin.tile,[u*width,v*height,t*width,v*height,t*width,q*height,u*width,q*height])
    if(!b){
     this.quad(A,B,[B[0],B[1]-.175,B[2]],[A[0],A[1]-.175,A[2]],edge,.85)
     this.quad([A[0],A[1]-.27,A[2]],[B[0],B[1]-.27,B[2]],[B[0],B[1]-.174,B[2]],[A[0],A[1]-.174,A[2]],tile,.42)
    }
    if(!a){
     this.quad([A[0]-.066,A[1]+.066,A[2]],[A[0]+.066,A[1]+.066,A[2]],[D[0]+.066,D[1]+.066,D[2]],[D[0]-.066,D[1]+.066,D[2]],edge,1.05)
    }
   }
  }
 }
 let len=w*ridge
 this.prism(x,y+h-.026,z,len+.35,.19,.246,tile,1.13)
 for(let s of [-1,1])this.prism(x+s*len*.5,y+h,z,.237,.414,.26,edge,1,.44)
}
Builder.prototype.lantern=function(x,y,z,col,sz=1){
 let k='#fdc473',d='#352e26'
 this.pole(x,z,y-.59*sz,.47*sz,.069*sz,k,.027*sz,5)
 this.pole(x,z,y-.41*sz,sz*.15,sz*.22,d,sz*.286,8)
 this.pole(x,z,y-.32*sz,.145*sz,.276*sz,col,.419*sz,9)
 this.pole(x,z,y-.179*sz,.41*sz,.417*sz,col,.417*sz,12,skin.lamp)
 this.pole(x,z,y+.219*sz,.125*sz,.42*sz,col,.276*sz,9)
 this.pole(x,z,y+.335*sz,.107*sz,.27*sz,k,.246*sz,8)
 this.prism(x,y+.42*sz,z,.052,.816*sz,.054,d)
}
Builder.prototype.build=function(){
 const geo=geom(this.v,this.ix,null,this.c)
 if(this.padRings||this.lazyShade||this.shadeFans){
  let compact=[]
  // Keep woody axes. Leaf details have low projected coverage and
  // at most a few pixels of shadow, even in the high quality pass.
  for(let i=0;i<this.ix.length;i+=3){
   const idx=this.ix[i],tile=this.tiles[3*idx+2]
   if(tile>41.5&&tile<42.5)continue
   if((this.padRings||this.shadeFans?.length)&&tile===46)continue
   if(this.lazyShade&&tile===43&&i%2)continue
   compact.push(idx,this.ix[i+1],this.ix[i+2])
  }
  if(this.padRings){
   let distant=compact.slice()
   for(let [first,n] of this.padRings){
    const top=first+2,base=first+8
    // Four lobes are enough to occlude the sun. The horizon silhouette
    // retains the original scallops and a concave skirt.
    for(let j=0;j<n;j+=2){
     const k=j+2<n?j+2:0
     compact.push(top,first+j*12+4,first+k*12+4)
    }
    if(!this.farTree)continue
    for(let j=0;j<n;j++){
     const q=first+j*12+4
     distant.push(q,q+1,top,base,q+1,q)
    }
   }
   if(this.farTree)geo.userData.outline=distant
  }
  if(this.shadeFans?.length)compact.push(...this.shadeFans)
  this.canopy=compact
 }
 geo.setAttribute('tileCode',new T.Float32BufferAttribute(this.tiles,3))
 if(this.anchors)geo.userData.anchors=this.anchors
 if(this.farLedges)geo.userData.outline=this.farLedges
 if(this.fine?.length)geo.userData.sprigs=this.fine
 if(this.canopy?.length)geo.userData.canopy=this.canopy
 return geo
}
import {mingModels} from './journeys/min.js'
import {porcelainModels} from './journeys/chang.js'
export function architecture(id){
 const p=palettes[id],snow=id===3,winter=snow?'#d8e7f2':p.roof,gold='#e7b05c',onyx='#302a29',amber='#ffc471',jade=p.roof
 const built={}
 const obj=(name,fn)=>{
  let b=new Builder(p)
  b.river=id===0
  b.lazyShade=id===0&&/^(arborBamboo|arborFern|tree_|arbor[2458])/.test(name)
  fn(b)
  built[name]=b.build()
 }
 obj('post',b=>{
  if(id===9){
   for(let z of [-.108,.108])b.pole(0,z,-.411,1.649,.144,'#a98443',.131,7,skin.wood)
   for(let h of [.211,.814,1.041]){
    b.pole(0,0,h,.093,.237,'#483828',.229,7)
    b.pole(0,0,h+.093,.057,.226,'#c19451',.216,7)
   }
   b.pole(0,0,1.15,.117,.238,'#c29861',.003,7)
   return
  }
  if(id===8){
   b.clad(skin.rock,0,-.382,0,.612,.756,.602,p.stone)
   b.pole(0,0,.241,1.083,.227,'#943824',.189,8)
   b.pole(0,0,1.012,.129,.252,p.rim,.275,8)
   b.pole(0,0,1.132,.206,.291,'#174a52',.054,8)
   return
  }
  b.prism(0,-.28,0,.51,.57,.5,p.stone)
  b.prism(0,.23,0,.38,1.04,.38,p.rails)
  b.prism(0,1.09,0,.51,.186,.5,p.stone)
  b.prism(0,1.277,0,.39,.22,.395,p.rim,.92,.22)
 })
 obj('crenel',b=>{
  if(id===3)return parapetStone(b,false)
  b.prism(0,.67,0,.874,.734,1.83,p.stone,.84,.8)
  b.prism(0,1.384,0,.91,.13,1.82,'#e0edf8')
 })
 obj('pole',b=>{
  b.prism(0,-.51,0,.65,1.19,.64,p.stone)
  b.pole(0,0,.43,5.1,.116,p.wood,.089)
  b.pole(0,0,5.31,.74,.174,gold,.001)
  for(let y of [1.1,4.24,5.18])b.prism(0,y,0,.268,.118,.267,gold)
  b.prism(-.52,5.12,0,1.6,.163,.135,p.wood)
  b.lantern(-.947,4.35,0,p.lantern,1.26)
 })
 obj('flag',b=>{
  b.prism(0,-.3,0,.52,.82,.52,p.stone)
  b.pole(0,0,.41,6.04,.085,onyx,.067,6)
  b.pole(0,0,6.05,1,.125,p.rim,.004)
  b.prism(.699,5.854,0,1.859,.132,.172,p.wood)
  b.prism(.699,1.68,0,1.859,.082,.123,p.rim)
 })
 obj('gate',b=>{
  let h=8.88
  for(let s of [-1,1]){
   let x=10.2*s
   for(let j of [0,4.12]){
    let X=x+j*s,H=h-j*.54
    b.prism(X,-3,0,1.51,4.44,1.64,p.stone)
    b.prism(X,1.41,0,1.632,.26,1.796,p.rock)
    b.pole(X,0,1.55,H-1.14,j?.42:.547,p.wood,j?.39:.51,10)
    for(let k of [1.78,H-1.86,H-.88,H-.48]){
     b.pole(X,0,k,.133,j?.457:.62,gold,j?.467:.632,10)
    }
    b.prism(X,H-1,0,1.678,.36,2.6,p.wood)
    b.prism(X,H-.5,0,2.116,.56,3.4,jade)
   }
   b.roof(s*12.8,7.25,0,7.92,4.5,1.73,winter,p.rim)
   b.clad(skin.lintel,12.52*s,5.52,0,4.52,1.29,1.2,p.wood)
   b.prism(s*12.52,6.2,0,4.4,.28,1.24,p.rim)
   for(let j of [6.92,8.116,12.87])b.lantern(j*s,j<10?6.475:4.769,.156,p.lantern,1.668)
  }
  b.clad(skin.lintel,0,h-1.324,0,22.562,1.474,2.2,p.wood)
  b.prism(0,h-1.39,0,21.23,.172,2.333,p.rim)
  b.clad(skin.rail,0,h-.998,0,22.86,.406,2.28,jade)
  b.prism(0,h+.022,0,24.19,.566,3.5,p.wood)
  for(let i=-11;i<=11;i++){
   b.prism(i,h+.25,0,.424,.462,4.48,jade)
   b.prism(i,h-.9,1.15,.22,.235,.086,gold)
  }
  b.roof(0,h+.706,0,26.344,6.22,2.7,winter,p.rim,true,.76)
  b.roof(0,h+2.416,0,17.188,4.18,1.866,winter,p.rim,true,.762)
  b.prism(0,7.168,1.25,9.5,2.29,.536,onyx)
  b.prism(0,7.31,1.518,9,2,.11,gold)
 })
 function hall(b,w,d,y,n,wall,ornate=false){
  let h=n===1?4.08:3.48,x=w*.5,z=d*.5
  let mat=snow?'#574241':wall
  for(let j=0;j<n;j++){
   let Y=y+j*h
   b.clad(skin.plaster,0,Y,0,w,h,d,mat)
   b.prism(0,Y,0,w*1.09,.322,d*1.15,p.wood)
   b.clad(ornate?skin.lintel:skin.wood,0,Y+h-.764,0,w*1.05,.49,d*1.13,jade)
   for(let s of [-1,1]){
    let m=w>9?4:3
    for(let k=0;k<=m;k++){
     let X=w*(k/m-.5)
     b.prism(X,Y,z*s,.21,h,.279,p.wood)
     if(k===m)continue
     let cx=X+x/m,l=w/m-.71
     b.prism(cx,Y+.898,(z+.099)*s,l,1.633,.106,onyx)
     b.clad(id===1||snow?skin.lattice:skin.screen,cx,Y+.964,(z+.16)*s,l*.935,1.482,.064,id===1||snow?amber:'#686159')
     if(ornate)b.prism(cx,Y+1.71,(z+.2)*s,l,.082,.06,p.wood)
    }
    b.prism(0,Y+.814,s*z,w+.34,.134,.385,p.wood)
    b.prism(s*(x+.023),Y+.673,0,.083,.094,d,p.wood)
    for(let v=-1;v<=1;v++)b.clad(id===1?skin.lattice:skin.screen,s*(x+.015),Y+.99,v*d*.31,.104,1.683,d*.18,id===1?amber:onyx)
    if(ornate&&j===0)b.lantern(s*(x-.8),Y+2.48,z+.86,p.lantern,.834)
   }
   b.roof(0,Y+h-.17,0,w+2.47,d+2.37,h*.522,winter,ornate?p.rim:jade,false)
  }
 }
 obj('house',b=>{
  b.prism(0,-7,0,10.23,7.22,8.97,p.rock)
  hall(b,9.5,7.51,.14,1,'#e1d6bb')
 })
 obj('market',b=>{
  b.prism(0,-11,0,13,11.1,8.77,p.stone)
  hall(b,12.8,8,0,2,'#d5b18a',true)
  b.prism(0,2.7,4.553,12.567,.146,1.47,id===1?'#c84322':p.rails)
 })
 obj('pagoda',b=>{
  b.prism(0,-24,0,14,24.22,14,p.stone,.84,.79)
  for(let j=0;j<5;j++){
   let w=9-j*1.138,y=j*4.56,z=w*.5
   b.clad(skin.rail,0,y,0,w+.512,.62,w+.512,p.wood)
   b.prism(0,y+.62,0,w,3.511,w,jade)
   for(let s of [-1,1]){
    for(let i=-1;i<=1;i++){
     b.clad(j===0?skin.screen:skin.lattice,s*z,y+.93,i*w*.314,.376,2.085,w*.181,j===0?onyx:amber)
     b.clad(j===0?skin.screen:skin.lattice,i*w*.314,y+.93,s*z,w*.18,2.085,.376,j===0?onyx:amber)
    }
    for(let t of [-1,1])b.prism(s*z,y,t*z,.52,4,.52,p.wood)
   }
   b.roof(0,y+3.69,0,w+4.43,w+4.43,j===4?4.2:2.371,winter,gold,false,j===4?.022:.2)
  }
  b.pole(0,0,25.53,4.079,.397,gold,.01,7)
 })
 obj('fort',b=>{
  b.prism(0,-24,0,18.23,33.6,16.67,p.rock,1,.71)
  b.prism(0,8.573,0,13.63,1.14,13.61,p.stone)
  for(let k=-2;k<=2;k++)for(let s of [-1,1]){
   b.prism(s*6.32,9.41,k*2.686,1.174,1.22,1.453,p.stone)
   b.prism(k*2.658,9.41,s*6.26,1.432,1.22,1.21,p.stone)
   b.prism(s*6.453,10.576,k*2.686,1.234,.19,1.452,'#daeaff')
   b.prism(k*2.658,10.562,s*6.282,1.476,.215,1.329,'#daeaff')
   if(Math.abs(k)>1)continue
   b.prism(s*6.95,4.51,k*3.02,.54,2.27,.87,onyx)
   b.prism(k*3.34,4.51,s*6.4,1.1,2.27,.54,onyx)
  }
  hall(b,8.91,7.91,9.53,1,'#6d5360',true)
 })
 obj('junk',b=>{
  let sand=id===1?'#db6c3b':'#e6d2a4'
  b.prism(0,-1.55,0,3.411,2.478,11.954,'#653924',1,1.492)
  b.prism(0,.822,0,5.298,.247,17.99,onyx)
  for(let s of [-1,1]){
   b.prism(2.53*s,1.05,0,.12,.52,14.7,p.wood)
   b.prism(0,1.083,s*7.57,4.742,1.01,2.77,p.wood)
  }
  b.prism(0,1,3.95,3.67,1.946,4.121,'#c4985c')
  b.roof(0,2.943,3.95,4.637,4.564,1.132,jade,gold)
  for(let i of [0,1]){
   let z=i?-4.98:1.12,top=i?9.51:15.2,d=i?4.17:6.83
   b.pole(0,z,1.07,top,.183,onyx,.106,6)
   for(let j=0;j<8;j++){
    const q=(u,v)=>[.47*Math.sin(v*PI),mix(3,top,v),z+d*(u-.32)*(.768+.26*Math.sin(v*PI))]
    let t=j/8,a=q(0,t),c=q(1,t)
    b.quad(a,c,q(1,t+.125),q(0,t+.125),sand,.818+.17*Math.sin(t*PI),skin.sail,[0,t,1,t,1,t+.125,0,t+.125])
    b.prism(a[0],a[1],(a[2]+c[2])*.5,.112,.116,c[2]-a[2]+.32,onyx)
   }
  }
 })
 obj('rock',b=>{
  if(id===8)return shoreStone(b,-1)
  let R=rng(5031+id)
  let N=16,M=8,rows=[]
  let shape=Array.from({length:N},()=>.73+R()*.39)
  let cs=[['#446763','#537468','#609188','#7ca187'],['#4b665a','#92755c','#859456','#ae7b3a'],['#a54924','#d47842','#ed9759','#f5bf70'],['#2a4161','#3a5271','#7690a6','#c0d7f5'],['#333e3d','#45534e','#626e63','#788477'],['#53443f','#795e50','#887065','#ac8b65'],['#343e31','#555a43','#7a8358','#aab988'],['#46455b','#685f76','#8d7e92','#ada0a7'],['#274748','#577769','#738b6e','#a6a07b'],['#3f4f37','#7d793f','#92885e','#c69f60'],...coloursOf('greens')][id]
  for(let j=0;j<=M;j++){
   let row=[]
   for(let i=0;i<N;i++){
    let t=i/N*TAU
    let rad=shape[i]*(1.07-.057*j+R()*.23)*(j===M?.027:1)
    let y=(j/M)**.789+R()*.102
    row.push([Math.cos(t)*rad+.28*j/M,y-.25,Math.sin(t)*rad])
   }
   rows.push(row)
  }
  for(let y=0;y<M;y++)for(let i=0;i<N;i++){
   let a=rows[y],c=rows[y+1],k=(i+1)%N
   let shade=.92+.24*Math.cos(i/N*TAU+1.1)+R()*.15
   b.quad(a[i],a[k],c[k],c[i],cs[y===M-1?3:y>=M-3?2:R()<.42?0:1],shade)
  }
 })
 obj('cave',b=>{
  let R=rng(172)
  b.clad(skin.rock,0,-19,-3,26,36,21,'#bd6d3f',1,.84)
  b.prism(0,16,-3,21,2.28,16,'#cf8546',1,.89)
  for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
   b.prism(i*4.2,4.72*j+1,6.151-.26*j,2.04,3.47,.39,'#74371f')
   b.prism(i*4.2,4.72*j+1,6.351-.26*j,1.55,2.83,.271,'#381c1a')
   b.prism(i*4.2,4.72*j+.58,6.401-.26*j,2.414,.516,.566,'#eb995d')
   if(R()>.63)b.roof(i*4.2,j*4.72+3.64,6.368,3.324,2.11,.974,p.roof,gold)
  }
 })
 obj('silk',b=>{
  for(let s of [-1,1]){
   b.pole(10.271*s,0,-2,16,.157,'#572b24',.112)
   b.pole(10.271*s,0,13.44,2.9,.262,p.rim,.013)
  }
  for(let j=0;j<4;j++){
   let q=(u,v)=>{
    let x=mix(-10.3,10.3,u)
    let y=12.63-j*.816-Math.sin(u*PI)*(.6+j*.55)+.77*Math.sin(u*TAU+j*.62)
    return [x,y+v*.62,-.85*Math.sin(u*TAU+.26*j)-v*.49]
   }
   for(let i=0;i<22;i++){
    let u=i/22,t=(i+1)/22
    b.quad(q(u,0),q(t,0),q(t,1),q(u,1),['#ce3020','#ffd788','#007d7e','#cf5725'][j],.845+.25*Math.sin(u*TAU*2+j))
   }
  }
 })
 obj('arch',b=>{
  // Arc of lanterns above the street
  for(let i=-5;i<=5;i++){
   let x=i*2.21,y=8.84+.084*x*x/3
   b.lantern(x,y,0,p.lantern,i%2?1.14:1.477)
   if(i<5){
    let u=x+2.21,z=8.84+.084*u*u/3
    b.quad([x,y+1.03,0],[u,z+1.03,0],[u,z+1.114,0],[x,y+1.114,0],onyx)
   }
  }
  for(let s of [-1,1])b.pole(s*11.1,0,-2,16,.174,p.wood,.11)
 })
 naturalArch(obj,id)
 gateways(obj,p,id)
 reliefPosts(obj,p,id)
 fallsModels(obj,p,id)
 scrollModels(obj,p,id)
 paintedGrove(obj,p,id)
 saplings(obj,p,id)
 ridgePines(obj,id)
 lotusModels(obj,p,id)
 watersideModels(obj,p,id)
 marketModels(obj,p,id)
 cordModels(obj,p,id)
 canalModels(obj,p,id)
 citizens(obj,p,id)
 springModels(obj,p,id)
 caveModels(obj,p,id)
 caravanModels(obj,p,id)
 postModels(obj,p,id)
 silkModels(obj,p,id)
 sills(obj,p,id)
 iceModels(obj,p,id)
 outpostModels(obj,p,id)
 frostModels(obj,p,id)
 winterDragon(obj,p,id)
 riverHouseModels(obj,p,id)
 fishingModels(obj,p,id)
 gardenModels(obj,p,id)
 rainMarketModels(obj,p,id)
 bambooModels(obj,p,id)
 galleryModels(obj,p,id)
 teaHouses(obj,p,id)
 stoneBridgeModels(obj,p,id)
 fanModels(obj,p,id)
 pineModels(obj,p,id)
 mountainModels(obj,p,id)
 bridgeSpindles(obj,p,id)
 graniteShapes(obj,p,id)
 wuRocks(obj,id)
 wuGrove(obj,id)
 liftModels(obj,id)
 astroModels(obj,id)
 dripModels(obj,id)
 skyModels(obj,id)
 rigModels(obj,id)
 qingModels(obj,id)
 walkModels(obj,id)
 bowModels(obj,id)
 loftModels(obj,id)
 silkFrames(obj,id)
 vaultModels(obj,id)
 kiteModels(obj,id)
 wheelModels(obj,id)
 mountainBellModels(obj,id)
 cassiaModels(obj,id)
 moonHallModels(obj,id)
 carouselModels(obj,id)
 ridgeModels(obj,id)
 skylineRig(obj,id)
 shuRocks(obj,id)
 drumModels(obj,id)
 ancientTrees(obj,p,id)
 fernForms(obj,id)
 gibbons(obj,id)
 oxStoneModels(obj,id)
 oxRelics(obj,id)
 stageModels(obj,id)
 shopModels(obj,id)
 groveModels(obj,id)
 cloisterModels(obj,id)
 shuTowerModels(obj,id)
 loomModels(obj,id)
 dyerModels(obj,id)
 shuMillModels(obj,id)
 sunModels(obj,id)
 bianzhong(obj,id)
 vaneModels(obj,id)
 campModels(obj,id)
 grainModels(obj,id)
 canopyModels(obj,id)
 capstanModels(obj,id)
 relayModels(obj,id)
 gateBladeModels(obj,id)
 villageShu(obj,id)
 jialingModels(obj,id)
 mountainPass(obj,p,id)
 staff(obj,id)
 markerModels(obj,p,id)
 cragModels(obj,id)
 bridgeModels(obj,p,id)
 registerWays(obj,p,id,routes[id])
 reefModels(obj,p,id)
 vessels(obj,p,id)
 portModels(obj,p,id)
 millModels(obj,p,id)
 villageModels(obj,p,id)
 porcelainModels(obj,p,id)
 mingModels(obj,p,id)
 return built
}
// A mirror may reverse the visible order just after a forward pass.
// Upload only the active prefix. An instance buffer can also be changed
// twice before it becomes visible; both versions must stay covered.
function transfer(attr,count){
 if(attr.count>=8){
  const n=Math.max(count*attr.itemSize,attr.updateRanges[0]?.count||0)
  attr.clearUpdateRanges()
  attr.addUpdateRange(0,n)
 }
 attr.needsUpdate=true
}
// Consecutive static placements usually follow the same bank of the
// river. Gather conservative spheres without reordering or duplicating
// any transparent leaves, carved panels, or shadow casters.
function districts(e){
 const a=e.data
 if(e.animated||a.length<24)return
 const blocks=[]
 for(let i=0;i<a.length;){
  const first=i,anchor=a[i].b.center,center=V()
  for(;i<a.length&&i<first+32;i++){
   const p=a[i].b.center
   if(i>first&&p.distanceToSquared(anchor)>213*213)break
   center.add(p)
  }
  center.multiplyScalar(1/(i-first))
  let radius=0
  for(let j=first;j<i;j++)radius=Math.max(radius,center.distanceTo(a[j].b.center)+a[j].b.radius)
  blocks.push({first,end:i,center,radius:radius+.01})
 }
 return blocks.length*3<=a.length?blocks:null
}
// Shared, indexed geometry is submitted only in short visible batches.
export class Instances{
 constructor(scene){this.scene=scene;this.entries=[];this.projection=new T.Matrix4();this.frustum=new T.Frustum();this.bound=new T.Sphere();this.tmp=new T.Object3D()}
 asset(geo,mat){
  let list={geo,mat,data:[],last:[]}
  geo.computeBoundingSphere()
  this.entries.push(list);return list
 }
 at(set,p,rot=0,sx=1,sy=sx,sz=sx,roll=0,pitch=0){
  let o=this.tmp
  o.position.set(p.x,p.y,p.z);o.scale.set(sx,sy,sz)
  o.rotation.set(pitch,rot,roll,'YXZ')
  o.updateMatrix()
  let mat=o.matrix.clone()
  let b=set.geo.boundingSphere.clone().applyMatrix4(mat)
  // A vertical column can be hundreds of metres tall but only a few
  // metres wide. Scaling a unit sphere by its tallest axis engulfed
  // the entire neighbouring gorge, even when looking away from it.
  let box
  if(set.solid){
   let geo=set.geo
   if(!geo.boundingBox)geo.computeBoundingBox()
   box=geo.boundingBox.clone().applyMatrix4(mat).expandByScalar(.707)
   const {min:lo,max:hi}=geo.boundingBox
   const radius=.5*Math.hypot((hi.x-lo.x)*sx,(hi.y-lo.y)*sy,(hi.z-lo.z)*sz)+.707
   if(radius<b.radius){
    b.center.addVectors(lo,hi).multiplyScalar(.5).applyMatrix4(mat)
    b.radius=radius
   }
  }
  set.data.push({mat,b,box})
 }
 build(){
  for(let e of this.entries){
   if(!e.data.length)continue
   e.blocks=districts(e)
   let m=e.obj=new T.InstancedMesh(e.geo,e.mat,e.data.length)
   m.frustumCulled=false;m.count=0
   m.instanceMatrix.setUsage(T.DynamicDrawUsage)
   if(e.contacts){
    const pads=new T.InstancedBufferAttribute(new Float32Array(4*e.data.length),4)
    e.geo.setAttribute('pads',pads.setUsage(T.DynamicDrawUsage))
   }
   this.scene.add(m)
  }
 }
 // Shadow and view passes share triangles, not instance lists. A
 // distant house may fill the view without affecting a single texel of
 // the moving sun map. Conversely, trees behind us still cast shadows.
 cast(e,light){
  if(e.depth||e.covered)return
  if(e.contacts||e.animated||e.mat.allowOverride===false){
   light.cast(e.obj)
   return
  }
  const m=e.depth=new T.InstancedMesh(e.sunGeo||e.geo,e.mat,e.data.length)
  m.layers.set(5);m.visible=false;m.frustumCulled=false;m.count=0
  m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  e.shadowList=[]
  this.scene.add(m)
 }
 update(camera,hq,center=null){
  camera.updateMatrixWorld()
  this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  let limit=hq===0?244:hq===1?334:423
  for(let e of this.entries){
   let obj=e.obj
   if(!obj)continue
   let k=0,dirty=false,drawn=0,shadeDirty=false
   const depth=e.depth,clip=center?.volume
   let reach=e.reach?Math.min(limit,e.reach*(hq===0?.821:hq===1?1:1.134)):limit
   const blocks=e.blocks,parts=blocks?.length||1,data=e.data
   for(let j=0;j<parts;j++){
    let first=0,end=data.length
    if(blocks){
     const b=blocks[j]
     if(b.center.distanceToSquared(camera.position)>(reach+b.radius)**2)continue
     first=b.first;end=b.end
    }
    for(let cursor=first;cursor<end;cursor++){
     const a=data[cursor]
     let d2=a.b.center.distanceToSquared(camera.position)
     if(d2>(reach+a.b.radius)**2)continue
     // Keep the sphere as a quick reject. A tall, shallow outcrop may
     // still be hundreds of metres behind the camera or the sun frustum.
     const box=a.box
     const big=e.lod==null||(e.lodRange?d2<(e.lodRange[hq]+a.b.radius)**2:e.ledge
       ?d2<((hq===0?82:hq===1?108:132)+a.b.radius)**2
       :d2<((hq===0?37:hq===1?52:74)+2.67*a.b.radius)**2)
     const sight=(e.lod==null||big===e.lod)&&this.frustum.intersectsSphere(a.b)&&(!box||this.frustum.intersectsBox(box))
     const near=center&&(depth||obj.layers.isEnabled(5))&&a.b.center.distanceToSquared(center)<(99+a.b.radius)**2
     if(!sight&&!near)continue
     if(depth&&clip&&clip.intersectsSphere(a.b)&&(!box||clip.intersectsBox(box))){
      if(e.shadowList[drawn]!==a){
       depth.setMatrixAt(drawn,a.mat);e.shadowList[drawn]=a;shadeDirty=true
      }
      drawn++
     }
     if(depth&&!sight&&obj.layers.mask===1)continue
     if(e.animated||e.last[k]!==a){
      obj.setMatrixAt(k,a.mat);e.last[k]=a;dirty=true
      if(a.pads)e.geo.attributes.pads.array.set(a.pads,k*4)
     }
     k++
    }
   }
   if(depth){
    depth.count=drawn;depth.visible=drawn>0
    if(shadeDirty)transfer(depth.instanceMatrix,drawn)
   }
   if(dirty)transfer(obj.instanceMatrix,k)
   if(dirty&&e.contacts)transfer(e.geo.attributes.pads,k)
   obj.count=k;obj.visible=k>0
  }
 }
 dispose(){
  for(let e of this.entries){
   e.depth?.dispose()
   e.obj?.dispose()
   if(!e.obj){e.geo.dispose();e.mat.dispose();e.mat.map?.dispose()}
  }
 }
}
