import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'

// Recurve. A bent strip of horn around the windscreen. A fletched
// arrow slides backwards on the right-hand ledge when the driver draws.
const lapis='#174344',sage='#6d9382',hide='#693e2d',willow='#bd875a'
const archery={
 draft:c=>({top:-.435,edgeHeight:.124,curve:.067,base:lapis,face:c.mid,deep:c.dark,lacing:c.light,material:WOOD,finish:CLOTH,window:.81,rim:gilt,dial:1,mirrorCurve:.431,hub:-.908,fuel:[-.692,-.662,.535,.127]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.07,-.501,.042],[.29,-.411,.072],[.658,-.38,.056],[1.024,-.471,.074],[1.349,-.482,.067],[1.602,-.31,.053],[1.776,-.223,.001]],.645,.043,lapis,WOOD,ink,ivory)
   rail(s,[[.123,-.554],[.683,-.483],[1.31,-.543],[1.667,-.37],[1.748,-.203]],.587,hide,.029,WOOD,gilt)
   line(s,[[.152,-.495],[.846,-.436],[1.748,-.218]],.561,ivory,.005,CORD)
   thread(s,.658,-.477,.533,.042,-.023,.027,6,willow,.006)
   for(let j=0;j<4;j++)blade(s,1.46+.047*j,-.468+.032*j,.479,.963,.309-j*.031,.043,j%2?ivory:sage,CLOTH,gilt,.8)
   for(let j=0;j<2;j++)line(s,[[.306,-.771-.062*j],[.861,-.831+.027*j],[1.554,-.776+.107*j]],.529,j?gilt:sage,.008,LACQUER)
  })
  rail(s,[[.517,-.652],[1.211,-.646],[1.531,-.603]],.577,lapis,.087,WOOD,hide)
  inlay(b,-1.219,-.672,.514,.403,.117,ivory)
 },
 steer(h){
  h.rim({rx:.498,ry:.432,r:.047,mode:WOOD,grip:hide,wrap:20,c:lapis,bead:willow})
  h.pair(()=>{
   h.spoke([[.013,0,.066],[.175,-.05,.048],[.327,-.006,.037],[.447,.173,.062]],sage,CLOTH,ivory)
   h.line([[.124,.078,.037],[.455,.172,.04]],ivory,.008,{mode:CORD})
   hands(h,.327,.113,.207,willow)
  })
  h.medallion({r:.126,trim:willow,c:lapis,n:8,mode:WOOD})
 },
 move(id,d,s,o,paint){
  const arrow=pivot(id,s,paint,.617,-.64,.489,(b,z)=>{
   line(b,[[0,0],[.683,.02]],z,willow,.009,WOOD)
   facet(b,[[-.082,-.003],[.065,.05],[.04,.003],[.061,-.047]],z-.011,ivory,CERAMIC,gilt)
   for(let k of [-1,1])for(let j=0;j<4;j++)blade(b,.44+j*.052,.014,z-.006,.572*k,.097,.023,j<2?cinnabar:ivory,CORD,'')
   thread(b,.362,.008,z-.013,.021,.009,.017,4,gilt)
  })
  return (t,dt,a)=>{
   const u=a.skill?a.focus?.charge||0:0
   arrow.position.x=damp(arrow.position.x,.489*(.617+.192*u-.119*(a.focus?.glow||0)),16,dt)
  }
 }
}
const wave='#226283',deep='#0c2841',blue='#449da6',white='#d7ede0'
function fins(b,x,y,w,d){
 for(let j=0;j<3;j++){
  let s=j*.022
  band(b,[[x,y+s,.003],[x+.238*w,y+.045+s,.019],[x+.58*w,y+.015+s,.032],[x+w,y+.117+s,.002]],d-j*.013,.022,j===2?white:blue,j?JADE:CLOTH,wave,'', 'y')
 }
}
const leviathan={
 draft:c=>({top:-.461,curve:.06,edgeHeight:.078,flare:.037,base:wave,deep,face:c.mid,material:JADE,finish:INK,rim:white,lacing:blue,dial:0,open:true,mirrorCurve:.913,hub:-.944,steering:{open:1.202,fall:.381},center:-.04,fuel:[.681,-.672,.557,.135]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.046,-.521,.077],[.483,-.511,.104],[.978,-.668,.137],[1.281,-.554,.11],[1.785,-.338,.041]],.696,.057,wave,JADE,deep,blue)
   rail(s,[[.347,-.676],[.71,-.806],[1.12,-.781],[1.466,-.69],[1.746,-.37]],.58,blue,.036,JADE,white)
   for(let j=0;j<5;j++){
    let x=.954+.107*j,y=-.766+.043*j
    blade(s,x,y,.54,1.124,.146+.021*j,.023,j===3?white:blue,JADE,white,.871)
   }
   fins(s,.224,-.503,.836,.557)
  })
  inlay(b,-.647,-.647,.54,.529,.13,white)
 },
 steer(h){
  h.rim({rx:.542,ry:.408,p:.854,r:.042,mode:JADE,c:wave,grip:deep,bead:white,spans:[[-1.127,.613],[PI-.613,PI+1.127]]})
  h.pair(()=>{
   h.spoke([[.047,.004,.083],[.201,.089,.026],[.351,.129,.081],[.481,.073,.066]],blue,JADE,white)
   h.line([[.102,-.023,.02],[.269,-.054,.044],[.373,-.018,.033],[.481,.073,.04]],wave,.023,{mode:CLOTH})
   knuckle(h,.469,.023,white,1.616)
   hands(h,.376,.079,.121,blue)
  })
  h.medallion({r:.116,trim:white,c:blue,mode:JADE})
 },
 move(id,d,s,o,paint){
  let fin=[-1,1].map(k=>pivot(id,s,paint,.891*k,-.481,.509,(b,z)=>{b.side=k;fins(b,0,0,.688,z)}))
  return(t,dt,a)=>fin.forEach((q,j)=>{
   let w=sin(t*2.5-.36*j)*.042+(a.focus?.charge||0)*.176+smooth(a.air,0,.27)*.16
   q.rotation.z=damp(q.rotation.z,(j===0?-1:1)*w,11,dt)
  })
 }
}
export const returning=[archery,leviathan]

// Three amber windows on a curved lacquer lintel. A running figure,
// a mountain and a stag are cut directly into the three paper panels.
const vermilion='#a03727',redwood='#572020',amber='#f0af55',tea='#461d15'
function scene(b,x,y,z,j){
 facet(b,[[x-.094,y-.073],[x-.084,y+.082],[x+.086,y+.082],[x+.095,y-.073]],z,j===1?peach:amber,PAPER,gilt)
 if(j===1){
  for(let i=-1;i<=1;i++)facet(b,[[x-.045+i*.041,y-.041],[x+.04*i,y+.061-.044*abs(i)],[x+.043+i*.041,y-.042]],z-.011,i===0?ink:tea,INK,'')
  return
 }
 const sign=j===0?1:-1
 z-=.01
 dot(b,x,y-.009,z,.019,tea,INK,1.89)
 line(b,[[x+.024*sign,y-.009],[x+.039*sign,y+.028],[x+.062*sign,y+.024]],z,tea,.009,INK)
 for(let k of [-1,1])line(b,[[x+.02*k,y-.017],[x+.042*k,y-.056]],z,tea,.006,INK)
 if(!j){
  for(let i of [0,1])line(b,[[x+.046,y+.034],[x+.013+.022*i,y+.065]],z,tea,.004,LACQUER)
 }else blade(b,x+.024,y-.004,z,.57,.051,.013,tea,INK,'')
}
const lantern={
 draft:c=>({top:-.41,edgeHeight:.157,curve:.091,flare:.017,base:vermilion,face:c.mid,deep:redwood,lacing:amber,material:LACQUER,finish:CLOTH,window:.773,roof:.047,rim:gilt,dial:5,mirrorCurve:.416,center:.029,hub:-.924,fuel:[-.678,-.69,.541,.127]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.039,-.453,.05],[.599,-.393,.086],[1.073,-.387,.084],[1.389,-.346,.097],[1.887,-.141,.026]],.567,.085,vermilion,CLOTH,redwood,amber)
   rail(s,[[.086,-.488],[.437,-.477],[1.276,-.492],[1.718,-.268]],.509,gilt,.016,GILDING,ivory)
   line(s,[[.273,-.829],[.879,-.79],[1.184,-.83],[1.632,-.657]],.518,gilt,.014,WOOD)
   for(let j=0;j<7;j++){
    let x=.609+.122*j
    lozenge(s,x,-.434+(j/6)**3*.097,.531,.049,.036,redwood,LACQUER,j%3?amber:ivory)
   }
   thread(s,1.406,-.567,.481,.091,.009,.041,5,amber)
   line(s,[[1.34,.719],[1.187,.842],[.832,.878]],.391,amber,.007)
  })
  for(let j=0;j<3;j++)scene(s,.607+j*.239,-.631,.525,j)
  inlay(b,-1.122,-.634,.52,.331,.104,ivory)
 },
 steer(h){
  h.rim({rx:.483,ry:.442,r:.042,p:.766,c:vermilion,mode:LACQUER,grip:redwood,bead:amber,wrap:18})
  h.pair(()=>{
   h.spoke([[.039,0,.074],[.191,.033,.064],[.315,.045,.041],[.459,.097,.049]],redwood,WOOD,amber)
   h.line([[.144,.002,.057],[.209,.061,.061],[.264,.01,.064],[.208,-.034,.053],[.144,.002,.057]],gilt,.011,{mode:GILDING})
   hands(h,.39,.117,.211,gilt)
  })
  h.medallion({r:.139,n:6,trim:gilt,c:redwood,mode:LACQUER})
 },
 move(id,d,s,o,paint){
  let slider=pivot(id,s,paint,.846,-.631,.448,(b,d)=>{
   line(b,[[-.103,-.089],[-.106,.093],[.103,.093],[.103,-.09],[-.103,-.089]],d,ivory,.008,LIGHT,{n:4})
   lozenge(b,0,-.09,d-.012,.041,.025,amber,JADE,ivory)
  })
  return(t,dt,a)=>{
   let j=a.skill?(a.focus?.count||0):1
   slider.position.x=damp(slider.position.x,.448*(.607+.239*(j%3)),14,dt)
  }
 }
}
const heartwood='#76442d',ore='#bc8253',jade='#7aaea1',dark='#293134'
function beam(b,x,y,l,d,c,flip){
 const pts=[[0,-.032],[l*.379,-.032],[l*.379,-.064],[l*.604,-.064],[l*.604,-.032],[l,-.032],[l,.032],[l*.669,.032],[l*.669,.009],[l*.326,.009],[l*.326,.032],[0,.032]]
 facet(b,pts.map(([u,v])=>[x+(flip?-v:u),y+(flip?u:v)]),d,c,WOOD,peach)
}
const burr={
 draft:c=>({top:-.416,edgeHeight:.083,curve:.028,base:heartwood,deep:'#30201b',face:c.mid,lacing:jade,material:WOOD,finish:PATINA,window:.723,rim:ore,mirrorCurve:.124,dial:2,center:-.019,hub:-.926,fuel:[.694,-.659,.521,.122]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.304,-.415],[1.434,-.393],[1.547,-.466],[1.31,-.724],[.613,-.759],[.327,-.675]],.693,heartwood,WOOD,ore)
   for(let j=0;j<3;j++){
    beam(s,.318+.438*j,-.465,.446,.599,j%2?dark:heartwood)
    beam(s,.541+.438*j,-.514,.153,.572,j%2?jade:ore,true)
    dot(s,.541+.438*j,-.465,.548,.018,gilt,GILDING)
   }
   rail(s,[[.158,-.766],[.891,-.782],[1.196,-.734],[1.635,-.467]],.539,dark,.034,WOOD,jade)
   if(k>0)vent(s,1.141,-.616,.566,.112,.079,jade,PATINA,.237,.16,3)
   for(let j=0;j<3;j++)lozenge(s,1.347+j*.084,-.491+j*.058,.516,.051,.061,dark,PATINA,jade)
  })
 },
 steer(h){
  h.rim({rx:.484,ry:.412,p:.557,mode:WOOD,r:.042,c:heartwood,grip:dark,bead:jade})
  h.pair(()=>{
   h.spoke([[.041,0,.082],[.191,.01,.062],[.32,.01,.056],[.458,.008,.047]],ore,WOOD,heartwood)
   for(let j=0;j<3;j++)h.line([[.23+j*.097,-.06,.051],[.23+j*.097,.074,.051]],j%2?jade:dark,.021,{mode:PATINA,n:2})
   hands(h,.367,.076,.217,jade)
  })
  h.medallion({r:.135,shape:.53,trim:jade,c:heartwood,mode:WOOD})
 },
 move(id,d,s,o,paint){
  let slats=[0,1].map(j=>pivot(id,s,paint,-1.237,-.578-.079*j,.52,(b,z)=>beam(b,0,0,.626,z,j?ore:jade)))
  return (t,dt,a)=>slats.forEach((q,j)=>{
   const k=j?1:-1,f=a.skill?clamp((a.focus?.count||0)/2):1
   q.position.x=damp(q.position.x,(-1.213+k*(f*(.116+.021*sin(t*2.161))))*.52,14,dt)
  })
 }
}
returning.push(lantern,burr)
