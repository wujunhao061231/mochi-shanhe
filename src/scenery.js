import {paintedCanvas} from './world/windVessels.js'
import {rampOcclusion} from './pickup/closeup.js'
import {cypressInk} from './world/cypress.js'
import {tianmen} from './world/wuling.js'
import {cliffInk} from './world/wuRock.js'
import {shuRoad} from './world/shudao.js'
import {muleBreath} from './world/packTrain.js'
import {jianPigment} from './world/shuStone.js'
import {yellowMountain} from './world/autumn.js'
import {graniteInk} from './world/granite.js'
import {bambooPigment} from './world/youhuang.js'
import {rainMirror} from './world/rainMirror.js'
import {waterTown} from './world/fuchun.js'
import {dragonCave} from './world/hiddenDragon.js'
import {runFire} from './world/torchWalk.js'
import {windGate} from './world/bannerToss.js'
import {frozenRivers} from './world/freeze.js'
import {reedPass} from './world/reedRamparts.js'
import {westPass} from './world/cloudKylin.js'
import {powderFall} from './world/powderFall.js'
import {riverSpirit} from './world/riverSpirit.js'
import {iceFolds} from './world/iceFolds.js'
import {cliffs} from './world/knifeEdge.js'
import {beacons} from './world/beacons.js'
import {skyBow} from './world/skyBow.js'
import {postWay} from './world/postWay.js'
import {boatFort,fortGarden} from './world/boatFort.js'
import {rampart} from './world/rampart.js'
import {flyingSashes} from './world/silk.js'
import {westernPass} from './world/relay.js'
import {caravan,pace} from './world/caravan.js'
import {sandTemples} from './world/grotto.js'
import {moonHalls,oasisInk} from './world/oasis.js'
import {springWater} from './world/springs.js'
import {gesture} from './world/citizens.js'
import {watchRoad,orchardGate} from './world/watchRoad.js'
import {springWind} from './world/springWind.js'
import {lanternStreet} from './world/lanternStreet.js'
import {dengSquare} from './world/dengSquare.js'
import {kiteWalk} from './world/kiteWalk.js'
import {westernBridges} from './world/flyingPiers.js'
import {windCut} from './world/yardang.js'
import {resonators} from './world/twinDrums.js'
import {windCaves} from './world/sandfall.js'
import {crescent} from './world/crescent.js'
import {celestialHall} from './world/celestialHall.js'
import {livingMural} from './world/livingMural.js'
import {grains} from './world/sandDance.js'
import {skyCourt} from './world/silkHeaven.js'
import {stoneFleet} from './world/stoneFleet.js'
import {luteBridge} from './world/lute.js'
import {magpie} from './world/magpie.js'
import {bambooShade} from './world/bambooShade.js'
import {drumRace} from './world/streetDrum.js'
import {cityCurb} from './world/cityCurb.js'
import {featherRoad} from './world/swallowPier.js'
import {carryUnder} from './world/furling.js'
import {canals} from './world/imperialBridge.js'
import {fiveHalls} from './world/fiveHalls.js'
import {goldLake} from './world/dragonStandard.js'
import {lockGate} from './world/bascule.js'
import {canal} from './world/canal.js'
import {lightParade} from './world/lamplight.js'
import {eveningMarket} from './world/songstreet.js'
import {cloudBanks} from './world/valleys.js'
import {reflection} from './world/inwater.js'
import {migration} from './world/migration.js'
import {swayLotus} from './world/lotus.js'
import {lacquerMaple} from './world/mapleSprays.js'
import {treeInk} from './world/orchard.js'
import {pennonPaint} from './world/linkedBoats.js'
import {swingingPosts} from './world/tideDeck.js'
import {riverScroll} from './world/jiangshan.js'
import {mineralCliffs} from './world/mineral.js'
import {waterfalls} from './world/waterfalls.js'
import {returnViews} from './world/returnViews.js'
import {foldScenery} from './world/foldScenery.js'
import {turningWalls} from './world/turningWall.js'
import {bankUprights} from './world/banks.js'
import {highlands} from './world/village.js'
import {irrigation,turnWheel} from './world/mill.js'
import {growRice} from './world/crops.js'
import {portTown} from './world/port.js'
import {fleets,floating,driftWood} from './world/boats.js'
import {graniteSea} from './world/shoreStone.js'
import {undersea} from './world/reefs.js'
import {harbourWater} from './world/mouth.js'
import {crossings} from './world/cuts.js'
import {nearCut} from './crossings.js'
import {mountains} from './karst.js'
import {arrivals,couplets} from './portals.js'
import {stamp} from './seals.js'
import {apron,flank} from './leaps.js'
import {makeMarkers,inlay,crossingLine} from './wayfinding.js'
import {inkStone} from './world/shore.js'
import {shelter} from './world/ridgePines.js'
import {blueHills} from './world/blueHills.js'
import {lacquerLeaves} from './world/saplings.js'
import {plantBanks} from './foliage.js'
import {stoneForest} from './crags.js'
import {topography} from './terrain.js'
import {layered} from './craft.js'
import {dressRoads} from './junctions.js'
import * as T from 'three'
import {basic,canvas,texture,mesh,geom,surface,color,V,PI,TAU,imgs,blobTexture} from './util.js'
import {rng,mix,clamp,smooth,mod} from './data.js'
import {ribbons} from './ribbons.js'
import {edge,routeAt} from './forks.js'
import {palettes,bannerTex,skyWorld,horizonMist} from './palette.js'
import {architecture,Instances} from './architecture.js'
import {courseWorks} from './world/works.js'
function makeTrack(scene,t,P,light,clock,lights,puddle,shade){
 const decks=ribbons(scene,t,P,light,clock,lights,puddle,shade)
 crossings(scene,t,P,clock)
 const id=t.id
 // Start and finish share the same line.
 strip(0,0,t.sample(0).width*1.919,2.476,crossingLine(id,P,stamp))
 function strip(s,x,w,d,tex,elev=0,lane=0){
  surface(scene,tex.isMaterial?tex:light.receive(basic(0xffffff,{map:tex,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"street"),1,6,(u,v)=>{
   let p=t.sample(s+d*(v-.5),x+w*(u-.5),elev+.029,{},lane)
   return [p.x,p.y,p.z]
  })
 }
 const pad=inlay(true,clock,id),rm=inlay(false,clock,id)
 light.receive(pad,'street');light.receive(rm,'street')
 for(let it of t.items){
  if(it.kind==='pad')strip(it.s,it.x,5.31,10.85,pad,0,it.route)
 }
 let side=basic(id===3?'#5c4643':'#713726',{side:T.DoubleSide})
 light.receive(side)
 decks.clearRamp=rampOcclusion({value:new T.Vector4()},rm,side)
 for(let j of t.jumps){
  if(j.hoist)continue
  let point=(u,v,h)=>{
   let p=t.sample(j.s-j.len*(1-v),j.x+(u-.5)*j.w,.035+h*j.h,{},j.route)
   return [p.x,p.y,p.z]
  }
  const bank=u=>flank(j,j.x+(u-.5)*j.w)
  light.cast(surface(scene,rm,id===3?36:16,id===3?32:18,(u,v)=>point(u,v,apron(v)*bank(u))))
  surface(scene,side,id===3?36:16,1,(u,v)=>point(u,1,v*bank(u)))
 }
 return decks
}
function islandClear(track){
 // A coarse distance grid reserves a sight corridor around every bend.
 let grid=new Map(),size=55
 let key=(x,z)=>x*1000+z
 for(let rows of [track.rows,...track.forks.map(f=>f.rows)])for(let i=0;i<rows.length;i+=3){
  let p=rows[i],k=key(Math.floor(p.x/size),Math.floor(p.z/size))
  let a=grid.get(k)||[];a.push(p);grid.set(k,a)
 }
 const clear=(p,margin)=>{
  let xx=Math.floor(p.x/size),zz=Math.floor(p.z/size),n=Math.ceil(margin/size)
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
   let list=grid.get(key(xx+i,zz+j))
   if(!list)continue
   for(let other of list)if((other.x-p.x)**2+(other.z-p.z)**2<margin**2)return false
  }
  return true
 }
 clear.rim=(p,gap,skip=null)=>{
  let xx=Math.floor(p.x/size),zz=Math.floor(p.z/size),n=Math.ceil((gap+23)/size)
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
   let list=grid.get(key(xx+i,zz+j))
   if(!list)continue
   for(let a of list){
    if(skip!==null&&((a.roadID||0)===skip||Math.abs(p.y-a.y)>19))continue
    let x=p.x-a.x,z=p.z-a.z
    if(x*x+z*z>(gap+23)**2)continue
    let side=x*Math.cos(a.heading)+z*Math.sin(a.heading)<0?-1:1
    if(x*x+z*z<(gap+edge(a,side)+.321)**2)return false
   }
  }
  return true
 }
 return clear
}
function panelSprite(img,id,shade='#ffffff',height=1,offset=0){
 const geo=new T.PlaneGeometry(1,height)
 geo.translate(0,height*.5+offset,0)
 let uv=geo.getAttribute('uv')
 for(let i=0;i<uv.count;i++){
  let u=uv.getX(i),v=uv.getY(i)
  uv.setXY(i,(id%2)*.5+.004+u*.492,id<2?.51+v*.487:.017+v*.482)
 }
 const peaks=img.image===imgs.peaks
 const mat=basic(shade,{side:T.DoubleSide,map:img,alphaTest:peaks?.056:.479})
 if(peaks){
  mat.transparent=true;mat.depthWrite=false;mat.forceSinglePass=true
  mat.onBeforeCompile=sh=>{
   sh.fragmentShader=sh.fragmentShader.replace('#include <fog_fragment>',`
    #ifdef USE_FOG
     float opacity=1.-smoothstep(118.,254.,vFogDepth);
     gl_FragColor.a*=opacity*.938;
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,.37*smoothstep(51.,162.,vFogDepth));
    #endif
   `)
  }
  mat.customProgramCacheKey=()=>'distantPeaks'
 }
 return [geo,mat]
}
import {changRiver} from './journeys/chang.js'
import {mingRiver} from './journeys/min.js'
import {riverInk} from './journeys/cobble.js'
import {kilnPigment} from './journeys/ceramic.js'
export function landscape(scene,t,light){
 let {id,L,sample}=t,R=rng(871+id),P=palettes[id],clear=islandClear(t)
 let sky=skyWorld(scene,t)
 let ground=mesh(scene,new T.PlaneGeometry(4600,4600),basic(0xffffff,{colorWrite:false}),0,id===2?-27:id===3?-48:-2,0)
 ground.rotation.x=-Math.PI*.5;ground.renderOrder=-999
 if(id===8)harbourWater(ground,t,scene,P,sky.art.clock)
 if(id===7)sky.paintFloor(ground)
 const terrain=topography(scene,t,light,sky.art.clock)

 const springs=springWater({t,scene,clock:sky.art.clock,terrain})
 const frozen=frozenRivers(scene,t,terrain,light)
 const fly=migration(scene,t,terrain,sky.art.clock)
 const pack=new Instances(scene),library=architecture(id)
 const model={}
 
 const paper=texture(imgs.rockwash,true)
 paper.wrapS=paper.wrapT=T.MirroredRepeatWrapping
 const pigment=(strength)=>{
  let m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
  return layered(m,paper,strength)
 }
 const riverBoats=id===10?light.receive(driftWood(kilnPigment(pigment(.337),sky.art.clock),sky.art.clock)):null
 const minEarth=id===11?light.receive(riverInk(pigment(.387),sky.art.clock)):null
 const pottery=id===10?light.receive(kilnPigment(pigment(.298),sky.art.clock)):null
 const rock=pigment(.916),wood=pigment(.384)
 const crag=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 crag.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
    vec3 p=siteXYZ*.024;
    vec3 streak=texture2D(map,vec2(p.x+.81*p.z,p.y*.71)).rgb;
    vec3 rock=texture2D(map,vec2(p.z-.72*p.x,p.y*.77)*2.81+.2*streak.r).rgb;
    vec3 cut=texture2D(map,vec2(p.x+.33*p.z,.36*p.y+.15*p.z)*5.07+.134*rock.g).rgb;
    float lines=smoothstep(.08,.21,rock.g*.62+cut.g*.38);
    float ridge=.77+.12*sin(siteXYZ.y*.65+.51*p.z+streak.g*7.)+.09*cos(p.x*23.+p.z*22.+cut.r*5.);
    vec3 rockTone=mix(vec3(.74,.81,.853),vec3(1.42,1.28,1.08),streak.r+.45*rock.r);
    diffuseColor.rgb*=rockTone*ridge*(.55+.24*lines+.74*streak+.69*rock+.34*cut);
    diffuseColor.rgb+=pow(mix(streak,cut,.49),vec3(1.35))*.059;
   `)
 }
 crag.customProgramCacheKey=()=>'karst'
 light.receive(rock);light.receive(wood);light.receive(crag)
 const wu=id===7?light.receive(cliffInk(paper)):rock
 const reefInk=id===8?light.receive(graniteSea(paper)):rock
 const tian=id===8?reefInk:id===2?light.receive(windCut(paper)):id===7?light.receive(cliffInk(paper,2)):crag
 const jian=id===6?light.receive(jianPigment(paper)):rock
 const granite=id===5?light.receive(graniteInk(paper)):rock
 const mineral=light.receive(mineralCliffs(paper,id))
 const jasper=id===0?light.receive(blueHills(paper)):mineral
 const people=[1,4,5,6,7,8,9].includes(id)?light.receive(gesture(pigment(.416),sky.art.clock)):wood
 const leafWind={value:new T.Vector4()}
 const flutter=!!(id===0||id===1||id===4||id===10)
 const lilies=flutter?light.receive(swayLotus(pigment(.273),sky.art.clock,leafWind)):wood
 const grove=id===4||id===6?bambooPigment(sky.art.clock,id===6):wood
 const lee={value:new T.Vector3()}
 const updraft=id===0?light.receive(paintedCanvas(pigment(.316),sky.art.clock)):wood
 const silkWake=id===0?light.receive(pennonPaint(pigment(.321),sky.art.clock,lee)):wood
 const wetStone=id===0?light.receive(inkStone(paper)):rock
 const maple=lacquerMaple(sky.art.clock,paper)
 const fresh=lacquerLeaves(sky.art.clock,paper)
 const trees=id===6?treeInk(sky.art.clock,paper):fresh
 if(id===6)cypressInk(trees)
 const mules=id===6||id===11?light.receive(muleBreath(pigment(.411),sky.art.clock)):wood
 const camel=id===2?light.receive(pace(pigment(.423),sky.art.clock)):wood
 const reeds=id===2?light.receive(oasisInk(pigment(.416),sky.art.clock)):wood
 const wheel=id===9||id===0?turnWheel(pigment(.382),sky.art.clock):wood
 if(wheel!==wood)light.receive(wheel)
 const drift=[0,1,4,6,8,9].includes(id)?driftWood(pigment(.385),sky.art.clock):wood
 if(drift!==wood)light.receive(drift)
 for(let [key,m] of Object.entries(library)){
  let pos=m.getAttribute('position'),uvs=[],n=m.getAttribute('normal')
  for(let j=0;j<pos.count;j++){
   let x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
   const k=key==='rock'?.92:.136
   let u=Math.abs(n.getZ(j))>Math.abs(n.getX(j))?x:z
   uvs.push(k*(u-.046*y), k*y+(Math.abs(n.getY(j))>.72?k*(x+z)*.61:0))
  }
  m.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  model[key]=pack.asset(m,minEarth&&key.startsWith('mj_')?minEarth:riverBoats&&key.startsWith('ci_ship')?riverBoats:pottery&&(key==='portico'||key.startsWith('ci_'))?pottery:key.startsWith('fullCanvas')?updraft:key.startsWith('waveSilk')?silkWake:key==='arbor1'||key==='arbor6'||key==='tree_redMaple'||key==='tree_honeyMaple'?maple:key.startsWith('qStone')||key.startsWith('qSlab')?wetStone:key.startsWith('wuling')?wu:key.startsWith('jianCliff')?jian:key.startsWith('huangshi')?granite:key.startsWith('bambooInk')?grove:key.startsWith('packHorse')?mules:key.startsWith('camel')?camel:key==='tamarisk'?reeds:key.startsWith('resident')?people:key.startsWith('pond_')?lilies:key.startsWith('tree_shu')||key.startsWith('tree_bracken')?trees:key.startsWith('tree_')||key.startsWith('arbor')?fresh:key==='waterWheel'?wheel:floating.includes(key)||key==='bambooRaft'?drift:id===8&&['rock','reefShelf','deepRidge'].includes(key)?reefInk:key==='spireFalls'?mineral:key.startsWith('spire')&&id===0?jasper:key.startsWith('spire')||id===2&&['dugRidge','westCliff'].includes(key)?tian:['rock','cave'].includes(key)?rock:wood)
 }
 // Keep the silhouette at all distances. A second index stream on the
 // same vertex storage carries twigs, needles, leaf rims and blossoms.
 for(let [key,e] of Object.entries(model)){
  if(e.geo.userData.sprigs){
   const g=new T.BufferGeometry()
   for(let [a,v] of Object.entries(e.geo.attributes))g.setAttribute(a,v)
   g.setIndex(e.geo.userData.sprigs)
   const detail=pack.asset(g,e.mat)
   detail.data=e.data
   if(e.geo.userData.canopy){
    const sunGeo=new T.BufferGeometry()
    sunGeo.setAttribute('position',e.geo.getAttribute('position'))
    sunGeo.setIndex(e.geo.userData.canopy)
    e.sunGeo=sunGeo
    detail.covered=true
    delete e.geo.userData.canopy
   }
   model[key+'_sprigs']=detail
   delete e.geo.userData.sprigs
  }
  if(e.geo.userData.outline){
   let thin=new T.BufferGeometry()
   for(let [a,v] of Object.entries(e.geo.attributes))thin.setAttribute(a,v)
   thin.setIndex(e.geo.userData.outline)
   const distant=pack.asset(thin,e.mat)
   distant.covered=true
   distant.data=e.data
   e.lod=true
   distant.lod=false
   if(key==='wuling3')e.ledge=distant.ledge=true
   model[key+'_distant']=distant
   delete e.geo.userData.outline
  }
 }
 for(let [key,e] of Object.entries(model)){
  if(__DEV__)e.tag=key
  e.solid=/^(mj_(cutFeet|stilt|highFoot)|wuling|spireJiang|spire[0-9]|jianCliff|huangshi|shaft|bridgePier|rock$|cave$)/.test(key)
  if(['marker','bitt','stake','floret','twine','dafo','pin','post','pearlPost','pillar'].includes(key))e.reach=208
  if(key.startsWith('bridgeCraft'))e.reach=key.endsWith('_sprigs')?46:162
  if(key==='rushHood')e.reach=156
  if(key==='lotusFlask')e.reach=143
  if(key.startsWith('ci_')||key.startsWith('mj_')){
   e.solid=true
   if(key.endsWith('_sprigs')){e.reach=58;e.covered=true}
   else if(key.includes('small'))e.reach=137
  }
  if(key==='tamarisk')e.reach=127
  if(key.startsWith('packHorse'))e.reach=104
  if(key.startsWith('shuGuard'))e.reach=124
  if(key.startsWith('resident'))e.reach=87
  if(key.startsWith('baiwu')||key.startsWith('shuInn'))e.reach=223
  if(['slingShu','warpShu','balesShu'].includes(key))e.reach=151
  if(key.startsWith('pond_'))e.reach=127
  if(key.startsWith('tree_'))e.reach=id===6?191:212
  if(key.startsWith('qStone'))e.reach=196
  if(key.startsWith('cliffIvy'))e.reach=106
  if(key.startsWith('arborFern'))e.reach=81
  if(key.startsWith('qSlab'))e.reach=154
  if(key.startsWith('arborPine'))e.reach=184
  if(key==='arborGuest')e.reach=184
  if(!key.startsWith('ci_')&&key.endsWith('_sprigs'))e.reach=key==='arborGuest_sprigs'?71:key.startsWith('arbor')?47:key.includes('plum')||key.includes('Maple')?52:64
  if(key==='apronbamboos')e.reach=109
  if(key==='store'||key==='rig'||key==='interlace')e.reach=202
  if(key.startsWith('stall'))e.reach=186
  if(key.startsWith('cuo'))e.reach=244
  if(key==='deepRidge')e.reach=154
  if(key==='seaCup'||key==='peachCup')e.reach=92
  if(key==='wharf'||key==='jar')e.reach=188
  if(key==='kelp'||key.startsWith('fan'))e.reach=113
  else if(key==='reefTorch'||key==='pearlPost'||key==='tideSpan')e.reach=146
  else if(key==='tideRing')e.reach=184
 }
 const swings=id===0||id===2?swingingPosts(id===2):null
 const inParapet=id===3?fortGarden(t):null
 let at=(n,...v)=>{
  if(inParapet&&typeof n==='string'&&n.startsWith('tree_')&&inParapet(n,...v))return
  // 盘松的树干可能落在谷底，树冠却探进上层云桥，按实际路沿给树冠让位。
  if(id===0&&n==='arborPine2'&&!clear.rim(v[0],Math.abs(v[2]||1)*1.21)){
   if(!clear.rim(v[0],.44))return
   const size=v[2]??1
   v[3]??=size
   v[2]=size*.57;v[4]=.57*(v[4]??size)
  }
  if(n==='tree_wu1'){
   const w=v[2]??1
   // Windward pines can overhang the road below a second deck. Leave their height intact.
   if(!clear.rim(v[0],14.648*w+1.36)){
    v[3]??=w
    v[4]=.835*(v[4]??w)
    v[2]=w*.835
   }
  }
  const e=typeof n==='string'?model[n]:n
  if(__DEV__&&!e)throw Error('未注册沿路模型 '+n+' 地图 '+id)
  if(e.sapling){
   let [p,turn=0,x=1,y=x]=v
   if(id===2&&e.sapling===11&&!clear.rim(p,Math.abs(x)*1.16+.732))x*=.714
   if(e.sapling===9&&(id===5||id===8)&&!clear.rim(p,Math.abs(x)*.694+.608))x*=.738
   let k=clamp(Math.abs(x)*.064,.17,.74)
   return pack.at(e,p,turn+Math.sin(p.x+p.z*.91)*.631,x,y,Math.abs(x)*(.877+.136*k))
  }
  pack.at(e,...v)
  if(swings&&v[0].moor)swings.tether(e,v[0])
  if(e.geo.userData.anchors)shelter(at,e.geo.userData.anchors,...v)
 }
 let banner=couplets[id].map(text=>pack.asset(new T.PlaneGeometry(1.384,4.14),basic('#fff',{map:bannerTex(text,P,true),side:T.DoubleSide})))
 let signs=t.course.landmarks.map(name=>pack.asset(new T.PlaneGeometry(8.921,1.969),basic(0xffffff,{map:bannerTex(name,P),side:T.DoubleSide})))
 let gateSign=pack.asset(new T.PlaneGeometry(8.921,1.969),basic(0xffffff,{map:bannerTex(t.course.name,P)}))
 const peakMap=texture(imgs.peaks)
 const plants=Array.from({length:12},(_,i)=>model['arbor'+i])
 for(let i=0;i<plants.length;i++){
  const e=plants[i]
  e.sapling=i+1;e.reach=i<8||i===10?175:109
 }
 if(id!==1)plantBanks({at,terrain,t,clear,plants})
 const hills=[0,1,2,3].map(i=>pack.asset(...panelSprite(peakMap,i,id===3?'#a4bcdf':id===4?'#899e97':id===5?'#d7b293':'#ffffff')))
 stoneForest({at,terrain,t,clear,plants})
 let lights=[]
 const markers=makeMarkers({t,at,pack,P,clock:sky.art.clock,lights,clear})
 const junctions=dressRoads({t,scene,pack,at,light,P,markers,lights,terrain,clear,clock:sky.art.clock})
 function stand(s,off,dy=0){
  let a=sample(s,off)
  a.y-=a.bank*off
  a.y+=dy
  return a
 }
 let placed=0
 bankUprights(t,at)
 turningWalls({t,at,model,P,wood,pack,scene})
 const turnLanterns=t.bendCount?returnViews({t,at,model,P,wood,pack,scene,clear,terrain}):foldScenery({t,at,model,P,wood,pack,scene})
 const stations=arrivals({at,t,gateSign,signs,banner})
 highlands({t,at,lights,terrain,clear,pack,clock:sky.art.clock})
 irrigation({t,at,model,P,wood,pack,terrain,clear,light,scene,clock:sky.art.clock})
 growRice({t,at,pack,terrain,clear,clock:sky.art.clock})
 portTown({t,at,pack,lights,terrain,clear})
 fleets({at,t,clear,terrain,pack,clock:sky.art.clock})
 undersea({at,scene,t,pack,lights,terrain,clear,clock:sky.art.clock})
 const inkWall=id===3?westPass({t,at,model,pack,P,wood,paper,scene,light,lights,terrain,clear}):null
 const lakeSpirit=id===3?riverSpirit({scene,t,paper,clock:sky.art.clock,model}):null
 const westFall=id===3?powderFall({scene,t,paper}):null
 if(id===3)iceFolds({scene,t,at,pack,model,wood,light,paper,P})
 if(id===3)cliffs({scene,t,at,pack,model,wood,light,paper,P})
 const archers=id===3?windGate({t,at,terrain,clear,P,wood,pack,lights,light,model,scene}):null
 const fires=id===2?reedPass({at,t,terrain,clear,P,wood,pack,light,paper,model}):rampart({t,at,terrain,clear,P,wood,pack,lights,light,model})
 const arrowPass=id===3?skyBow({t,at,terrain,clear,P,wood,pack,lights,light,model,scene}):null
 const couriers=id===3?postWay({t,at,terrain,clear,P,wood,pack,lights,light,model,scene}):null
 const beiyuan=id===3?boatFort({t,at,terrain,clear,P,wood,pack,lights,light,model,scene}):null
 const kindle=beacons(scene,t,fires,sky.art.clock)
 const sentry=runFire({t,scene,model,wood,light,pack,at,terrain,clear,lights,P})
 moonHalls({at,t,terrain,clear,plants})
 sandTemples({t,at,pack,light,scene,clear,terrain})
 westernPass({at,t,terrain,clear})
 flyingSashes({t,scene,at,clear,clock:sky.art.clock})
 const walk=caravan({t,terrain,model,clear,at})
 canals({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 orchardGate({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 watchRoad({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 const tympani=drumRace({t,at,model,P,wood,pack,scene,light,lights})
 const turningLeaves=bambooShade({t,at,model,P,wood,pack,scene,fresh,terrain,clear})
 cityCurb({t,at,pack,model,P,wood,lights,terrain,clear})
 featherRoad({t,at,pack,model,P,wood,lights,terrain})
 westernBridges({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const curtains=windCaves({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear,rock:tian})
 const lagoon=crescent({t,scene})
 const vault=celestialHall({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const spirit=livingMural({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const sandVeils=grains({t,scene,clock:sky.art.clock})
 const lutes=luteBridge({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const blackbirds=magpie({t,scene})
 const sailing=carryUnder({t,at,pack,clock:sky.art.clock,model,P,wood})
 const palace=fiveHalls({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 dengSquare({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 const koi=lanternStreet({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 const fair=springWind({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 kiteWalk({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 const regatta=goldLake({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 const riverLock=lockGate({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations,scene,P,wood,light,pigment,model})
 canal({t,at,terrain,clear,clock:sky.art.clock,pack,lights,stations})
 lightParade({t,at,pack,clock:sky.art.clock,lights,stations,clear})
 const fronts=eveningMarket({t,at,pack,clear,terrain,clock:sky.art.clock,lights,stations})
 if(id===1)plantBanks({at,terrain,t,clear,plants,fronts})
 cloudBanks({t,at,pack,clock:sky.art.clock})
 const heaven=tianmen({t,at,terrain,clear,wood,rock:tian,peaks:wu,pack,clock:sky.art.clock,lights,scene,light,P,model,plants})
 const shu=shuRoad({t,at,terrain,clear,wood,rock,pack,clock:sky.art.clock,lights,scene,light,P,model,plants})
 const autumn=yellowMountain({t,at,terrain,clear,wood,rock,pack,clock:sky.art.clock,lights,scene,light,P,model,plants})
 const hamlets=waterTown({t,at,terrain,clear,wood,rock,pack,clock:sky.art.clock,lights,scene,light,P,model,plants})
 const riverTown=(id===11?mingRiver:changRiver)({t,at,terrain,clear,wood,rock,pack,paper,pigment,mineral:minEarth,clock:sky.art.clock,lights,scene,light,P,model,plants})
 const looseFog=riverScroll({at,t,pack,model,P,wood,lights,wetStone,jasper,clock:sky.art.clock,clear,plants,terrain,light,scene})
 waterfalls({at,t,pack,clock:sky.art.clock,clear,plants})
 dragonCave({t,scene,at,lights,light,clock:sky.art.clock})
 mountains({at,pack,t,plants,terrain,clear,lights,scene,light,crag:id===7?light.receive(cliffInk(paper,3)):tian})
 // Architecture, islands and scenery clusters vary by quarter-lap.
 for(let s=0;s<L;s+=8+R()*6.5){
  if(nearCut(t,s,0,11,14))continue
  const spanClear=s>75&&!nearCut(t,s,0,88,289)&&!stations.some(u=>Math.abs(u-s)<51)&&!t.jumps.some(j=>!j.route&&s-j.s>-22&&s-j.s<178)
  let nearMouth=t.forks.some(f=>Math.abs(f.s-s)<113||Math.abs(f.e-s)<108)
  let progress=s/L,b=Math.floor(progress*4),road=sample(s)
  if(id<=7||id>=9||id===8&&(road.y<.51||s<1150||s>7270&&s<8554||s>9495))continue
  let bridge=id===0?(progress<.083||progress>.733&&progress<.946||progress>.324&&progress<.39):id===1?progress>.197&&progress<.313||progress>.74&&progress<.8:false
  for(let side of [-1,1]){
   if(nearMouth&&t.forks.some(f=>f.side===side&&Math.abs(f.s-s)<161||f.exitSide===side&&Math.abs(f.e-s)<141))continue
   let r=R(),xoff=11.9+R()*5.5
   let market=id===1&&!bridge&&(b===2||b===3||side>0)
   let highbank=id===0?(b===2?side<0:side>0):id===1?side<0:id===2?b!==1&&side>0:false
   let turn=-road.heading-side*PI*.5
   if(id===3){
    if(placed%16===4&&side===1||placed%20===13&&side===-1){
     let f=stand(s,side*21,-1)
     if(clear(f,18))at('fort',f,-f.heading)
    }
    if(spanClear&&placed%52===0&&side===1&&!nearMouth)at('arch',stand(s,0),-road.heading)
   }else if(id===2){
    if(spanClear&&placed%22===0&&side===1&&!nearMouth)at('silk',stand(s,0),-road.heading,(road.width+1.21)/10.271,1.17,1)
    if((b===2||b===0)&&side===1&&placed%3===2){
     let f=stand(s,side*31,-4)
     if(clear(f,29))at('cave',f,turn,1.33,1.1+R()*.4,1.24)
    }
   }else if(spanClear&&id===1&&side===1&&placed%7===3&&b===2&&!nearMouth)at('arch',stand(s,0),-road.heading)
   if(market&&placed%3!==2){
    let f=stand(s,side*19.8,-.52)
    if(clear(f,18.8)){at(placed%3?'house':'market',f,turn,.892,1.02+R()*.377,1.1)}
   }
   if(id<2&&(bridge||!highbank)&&!market&&R()<.17){
    let f=stand(s,side*(31+R()*47))
    f.y=-2
    if(clear(f,25))at('junk',f,turn+R()*2.24,1+R()*.365)
   }
   if(!bridge&&(!market||placed%3===2)){
    let f=stand(s,side*(xoff+4.71),-2.768)
    let rnd=R(),sz=R()*2.2+6
    let hgt=(id===2?6:3.34)+(highbank?rnd*4.65:rnd*1.2)
    if(clear(f,17.7)&&terrain.at(f.x,f.z)>f.y-9.6){
     let rockBase=terrain.at(f.x,f.z)
     if(rockBase<f.y-1.1){let u=f.y-rockBase-1;f.y-=u;hgt+=u}
     let free=xoff+4.71-road.width-1.017
     sz=Math.min(sz,Math.max(3.14,free/1.465))
     if(id<5||R()<.44)at('rock',f,-road.heading+R()*.42,sz*.877,hgt,sz)
     let groups=[
       [0,0,0,7,0,1,5,4,0,0],[2,2,2,1,4,6,4,2],[0],[3,3,3,7,3,3,3,3],
       [2,2,2,4,4,0,2,5],[1,1,6,1,6,0,0,1],[5,5,4,0,0,5,0],[0,5,0,5,0,0],[0,7,11,8,0,2],[5,4,0,6,1,5,4]
      ][id],treetype=groups[(r*groups.length)|0]
     if(id!==2&&R()<(id===3?.46:market?.54:id>=6?.285:.7)){
      let pos=stand(s+.18,side*(xoff+3.28),hgt*.42-2.53)
      let size=(id===3?5.85:id>=6?3.84:6.85)+R()*6.86
      pos.y=id<5?Math.max(pos.y-.87,terrain.at(pos.x,pos.z)-.85):terrain.at(pos.x,pos.z)-.68
      at(plants[treetype],pos,-road.heading+side*-.31,(R()<.5?1:-1)*size,size*(.86+R()*.45),1)
     }
    }
   }
   if(!bridge&&R()<.302){
    let scale=1+R()*1.6,px=(id===3?28:39)+21*R(),pos=stand(s,side*px,-6)
    if(clear(pos,32)&&terrain.at(pos.x,pos.z)>pos.y-13){
     at('rock',pos,turn,8.98*scale,(highbank?18:9)*scale,7*scale)
     if(id===0&&R()<.24){
      pos.y+=13.7*scale;at('pagoda',pos,turn,1.14+R()*.46)
     }
    }
   }
   if(!bridge&&id<2&&R()<.064){
    let pos=stand(s,side*(33+R()*19),-1)
    if(clear(pos,23)&&terrain.at(pos.x,pos.z)>pos.y-11)at(id===1?'pagoda':'house',pos,turn,1+R())
   }
   if(id<6&&placed%9===0&&s>117&&s<L-40&&!(id===1&&side===1)){
    let aim=stand(s,side*(79+R()*57))
    aim.y=id===3?-7:id===2?-5:-2.8
    let sz=(id===1?39:53)+R()*47
    if(clear(aim,sz*.52+13)){
     let k=id===0?(R()<.73?0:1):id===1||id===4?1:id>=5?0:id
     let hgt=id===2?.53:id===1?.63:.94
     at(hills[k],aim,turn+(R()-.5)*.8,(R()<.5?1:-1)*sz,sz*hgt*(.67+R()*.74),1)
    }
   }
  }
  placed++
 }
 const puddle=rainMirror(scene,id)
 const updateTrack=makeTrack(scene,t,P,light,sky.art.clock,lights,puddle,id===6?{map:grove.map,lamps:t.lamps}:null)
 // Diffuse lantern glows face the current view with a single draw call.
 if(lights.length){
  let points=new T.BufferGeometry().setFromPoints(lights)
  const glow=new T.PointsMaterial({color:id===1?'#ff963b':'#ffb363',size:id===10?7.453:5.48,map:blobTexture(false),opacity:id===3?.66:id===10?.57:.4,depthWrite:false,blending:T.AdditiveBlending,transparent:true})
  if(id>=10){
   glow.fog=false
   glow.onBeforeCompile=sh=>{
    sh.vertexShader='varying float lampFade;\n'+sh.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     float dist=length(mvPosition.xyz);
     lampFade=(.93+.07*cos(position.x*1.34))*(1.-smoothstep(37.,154.,dist))*smoothstep(1.8,9.,dist);
    `)
    sh.fragmentShader='varying float lampFade;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
     diffuseColor.a*=lampFade;
     #include <opaque_fragment>
    `)
   }
   glow.customProgramCacheKey=()=>'quay-light'
  }
  let orbs=new T.Points(points,glow)
  orbs.frustumCulled=false;scene.add(orbs)
 }
 const machinery=courseWorks({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const court=skyCourt({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear})
 const fleet=stoneFleet({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear},updateTrack.shimmer)
 const drumBodies=resonators({t,at,scene,P,light,clock:sky.art.clock,model,pack,wood,paper,terrain,clear},updateTrack.shimmer)
 pack.build()
 // 先落笔桥面、栏杆和林木，再画石壁，让被遮住的远山尽早通过深度测试剔除。
 if(id===7)for(let [k,e] of Object.entries(model)){
  if(e.obj&&k.startsWith('wuling'))e.obj.renderOrder=k.endsWith('_distant')?5:4
 }
 puddle?.paint(model)
 terrain.understory?.attach(model)
 const water=reflection(scene,t,P,ground,sky.art.clock,model,springs||frozen,id===0||id===3?updateTrack.shimmer.uniforms:null)
 horizonMist(scene,sky,t)
 for(let e of Object.values(model))if(e.obj)pack.cast(e,light)
 return {water,puddle,...(__DEV__?{shimmer:updateTrack.shimmer}:null),clearRamp:riverLock?((...args)=>{riverLock.lens(...args);updateTrack.clearRamp(...args)}):updateTrack.clearRamp,layout:__DEV__?pack.entries:null,update(camera,s,time,quality,center,r,prefs){turnLanterns?.(time,camera.position);if(r&&riverTown)riverTown.tick(r,camera.position,prefs);if(r)machinery?.(r,camera.position,prefs);if(archers&&r){archers(r);couriers(r,quality);arrowPass(r,quality);beiyuan(r,camera.position,quality);sentry(r);inkWall(r,prefs);lakeSpirit(r,prefs);westFall(r,camera.position,prefs)}if(r&&lutes){court(r);fleet(r,prefs);drumBodies(r,prefs);curtains(r,prefs);lagoon(r,prefs);lutes(r,camera.position,prefs);sandVeils(r,prefs);spirit(r,camera.position,prefs);vault(r,camera.position,prefs)}riverLock?.draw(r,camera.position);regatta?.(r,camera.position,prefs);palace?.(r,camera.position,prefs);sailing?.(r,camera.position);blackbirds?.(r,camera.position,prefs);turningLeaves?.(r,camera.position,prefs);tympani?.(r,camera.position);fair?.(r,camera.position);koi?.(r,camera.position,prefs);looseFog?.(r,prefs);if(flutter&&r){const a=r.me,z=t.sample(a.s,a.x,0,{},a.route);leafWind.value.set(z.x,z.z,a.air?0:clamp((a.v-8)/56)*(z.wash||0),0)}if(swings&&r)lee.value.set(camera.position.x,camera.position.z,clamp((r.me.v-26)/44));heaven?.wind(r);heaven?.wake(time,camera.position,r,prefs);shu?.wind(r);autumn?.wake(time,camera.position,r,prefs);hamlets?.tide(time,r);hamlets?.dance(time,camera.position);if(hamlets&&r){hamlets.scroll(r,camera.position);hamlets.mill(r);hamlets.swallows(r,camera,prefs);hamlets.shoal(r,camera,prefs);hamlets.dam(r,camera,prefs)}kindle?.(s,r);fly?.(time,camera.position,r);walk?.(time);sky.update(camera,time,s,prefs);swings?.swing(r);pack.update(camera,quality,center);updateTrack.update(camera.position,quality,r,prefs)},dispose(){terrain.understory?.dispose();puddle?.dispose();water?.dispose();fly?.dispose();junctions.dispose();updateTrack.membrane?.release();fleet?.release();updateTrack.coat.dispose();sky.dispose();pack.dispose()}}
}
