import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {beam,carved,jewel,chain,ovalArc} from './toolkit.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver} from './starGate.js'
import {resonators} from '../wuSong.js'

const both=[-1,1],antique='#664235',sun='#f9d388'
const {cos,sin,exp}=Math

// The outer crane is tied back under the bridge. Each of the stone blades
// hangs from the pierced corner, clear of the road even on the launch side.
function rack(b){
 b.clad(skin.wood,-.97,-1.386,0,8.286,.889,2.971,antique)
 b.clad(skin.lintel,.093,-.537,0,6.044,.373,2.75,teal)
 b.clad(skin.wood,.162,-.2,0,6.076,.276,2.872,oak)
 for(let d of both){
  let z=d*1.115
  beam(b,[-3.139,-3.715,z],[2.29,-.711,z],.247,antique,.389,6,skin.wood)
  beam(b,[-2.327,-.196,z],[2.386,1.578,z*.368],.129,oak,.122,6)
  b.pole(2.447,z*.486,0,8.198,.278,antique,.179,8,skin.wood)
  for(let y of [.17,.527,2.071,5.26,7.131,7.827])b.pole(2.447,z*.486,y,.139,y<.8?.394:.302,brass)
  b.clad(skin.wood,.082,7.357,z*.463,6.386,.414,.348,oak)
  b.clad(skin.lintel,.063,7.793,z*.464,6.672,.238,.47,teal)
  b.prism(.079,8.013,z*.46,6.755,.094,.481,light)
  carved(b,[[2.426,5.474,z*.481],[2.21,6.133,z*.459],[1.488,7.058,z*.463],[.608,7.424,z*.463]],jade,.176,6,3)
  chain(b,[[2.375,1.419,z*.498],[2.031,.722,z*.785],[1.486,.078,z]],brass,.077)
  // Bronze cloud tips, with a little silk binding under each.
  carved(b,[[d*1.916,8.074,z*.465],[d*2.696,8.204,z*.465],[d*3.4,8.546,z*.465],[d*3.518,8.84,z*.465],[d*3.179,8.766,z*.465]],brass,.107,6,3)
 }
 b.clad(skin.wood,2.442,8.151,0,.63,.237,1.582,jade)
 b.clad(skin.lintel,.184,7.128,0,.792,.78,1.544,brass)
 b.prism(.184,6.999,0,.585,.217,1.284,shadow)
 for(let k of both){
  b.pole(.183,k*.372,5.815,1.219,.056,verm,.049,6)
  jewel(b,.183,6.416,k*.373,.156,.206,.133,verm,6,4)
 }
 b.pole(-2.838,0,6.819,.72,.052,shadow,.081)
 jewel(b,-2.838,6.729,0,.163,.26,.181,brass)
 b.pole(-2.84,0,5.484,1.192,.141,verm,.068,6,skin.sail)
 b.pole(-2.84,0,6.221,.072,.112,light)
 // A small gold bird with a long, folded tail.
 const bird=[[1.073,8.151,0],[.668,8.467,0],[.219,8.888,0],[-.17,8.945,0],[-.387,9.196,0],[-.366,9.624,0],[-.829,9.795,0],[-1.249,9.624,0]]
 carved(b,bird,brass,.161,6,2)
 jewel(b,.003,8.816,0,.812,.365,.424,jade)
 jewel(b,-.768,9.734,0,.359,.272,.239,light)
 beam(b,[-.962,9.663,0],[-1.624,9.431,0],.126,brass,.017)
 for(let k of both){
  jewel(b,-.825,9.789,k*.234,.053,.052,.044,coal,5,3)
  for(let i=0;i<3;i++){
   const z=k*(.193+i*.128),r=.423*i
   carved(b,[[.021,8.795,z],[.684,8.896,z*1.277],[1.411,9.726-r,z*1.56],[2.413+r,10.073-r,z*1.713]],i===1?light:brass,.099,5,3)
  }
 }
}
// The shape follows the two overhanging arms of a qing, not a pendant disc.
// A lighter bevel meets an inlaid line on both faces of the stone.
function stone(b,bright){
 const surface=bright?'#96d6bf':'#ffcd86',edge=bright?'#346663':'#9a582a'
 const ink=bright?'#1b5650':'#83442c'
 const profile=[[-1.615,-1.285],[-.456,-.174],[.524,-.044],[1.697,-1.664]]
 const heel=[[-.683,-2.811],[.034,-1.452],[.122,-1.44],[1.286,-2.256]]
 const at=(pt,z,t=1)=>[.146+(pt[0]-.146)*t,-1.391+(pt[1]+1.391)*t,z]
 const outline=[...profile,...heel.slice().reverse(),profile[0]]
 for(let i=1;i<outline.length;i++){
  const p=outline[i-1],q=outline[i]
  b.quad(at(p,-.109),at(q,-.109),at(q,.109),at(p,.109),edge,.913,skin.paper)
  for(let k of both)b.quad(at(p,k*.109),at(q,k*.109),at(q,k*.18,.946),at(p,k*.18,.946),light,i%3===0?1.26:.968)
 }
 for(let k of both){
  const v=k*.18
  for(let i=1;i<4;i++){
   let a=profile[i-1],c=profile[i],d=heel[i],e=heel[i-1]
   b.quad(at(a,v,.946),at(c,v,.946),at(d,v,.946),at(e,v,.946),surface,.978+.036*i,skin.paper)
  }
  chain(b,outline.map(p=>at(p,k*.193,.824)),ink,.024)
  ovalArc(b,.185,-.494,k*.19,.193,.193,ink,.056,0,TAU,10)
  jewel(b,.185,-.493,k*.18,.117,.116,.056,coal,6,4)
  beam(b,[.185,-.492,k*.26],[.183,.092,k*.372],.051,verm,.056)
  for(let [x,y,r] of [[-.747,-1.465,.358],[.348,-.971,.21],[1.087,-1.567,.167]]){
   let p=[]
   for(let i=0;i<=16;i++){
    let a=i*.583,rr=r*(.118+.058*i)
    p.push([x+rr*cos(a),y+rr*sin(a),k*.202])
   }
   chain(b,p,ink,.025)
  }
 }
}
export function qingModels(make,id){
 if(id!==7)return
 make('wuNotesArm',rack)
 make('wuNotesJade',b=>stone(b,true))
 make('wuNotesAmber',b=>stone(b,false))
 make('wuNotesHalo',b=>{
  ovalArc(b,.083,-1.347,.12,1.803,1.803,'#fff5ae',.065,0,TAU,38)
  ovalArc(b,.083,-1.347,.12,2.084,2.084,'#fffddb',.022,-1.36,1.38,16)
 })
}
export function stoneNotes(o){
 const {at,t,model}=o,notes=[],obj=new T.Object3D()
 for(let i=0;i<resonators.length;i++){
  const s=resonators[i]
  for(let side of both){
   const p=t.sample(s,(t.sample(s).width+3.899)*side)
   const yaw=-p.heading+(side>0?0:PI)
   at('wuNotesArm',p,yaw)
   const anchor={x:p.x,y:p.y+5.815,z:p.z}
   const key=side<0?'wuNotesJade':'wuNotesAmber'
   const size=1.214-(side<0?i:4-i)*.088
   model[key].animated=true
   model.wuNotesHalo.animated=true
   at(key,anchor,yaw,size,size,size)
   at('wuNotesHalo',anchor,yaw,1.225)
   const item=model[key].data.at(-1),halo=model.wuNotesHalo.data.at(-1)
   halo.mat.makeScale(.0001,.0001,.0001).setPosition(p.x,anchor.y,p.z)
   notes.push({item,halo,anchor,yaw,i,side,size})
  }
 }
 return r=>{
  for(let {item,halo,anchor,yaw,i,side,size} of notes){
   const strike=r?.qing?.strikes[i],t=r?.t||0
   const age=strike?.side===side?t-strike.time:80
   const energy=exp(-age*3.24)*(strike?.strike?1:.47)
   obj.position.set(anchor.x,anchor.y,anchor.z)
   obj.scale.setScalar(size)
   obj.rotation.set(.021*sin(t*1.147+i)+energy*.48*sin(14.259*age),yaw+.133*sin(1.1*t-.78*i),-.077*energy*sin(age*11.721),'YXZ')
   obj.updateMatrix()
   item.mat.copy(obj.matrix)
   const flash=age>=0&&age<.387
   obj.scale.setScalar(flash?size*(1+age*1.317):.0001)
   obj.updateMatrix()
   halo.mat.copy(obj.matrix)
  }
 }
}
