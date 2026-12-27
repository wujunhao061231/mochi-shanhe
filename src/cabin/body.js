import {TAU,PI} from '../util.js'
import {mix} from '../data.js'
import {pt} from './studio.js'
import {INK, PAPER, CERAMIC, GILDING, LACQUER, CORD, WOOD, PATINA, LIGHT, CLOTH, JADE} from './pigment.js'

export function apron(b,opt){
 const c=b.c
 const {open=false,deep=c.dark,base=c.deep,face=c.mid,lacing=c.edge,finish=INK,rim=c.gold,
  material=LACQUER,roof=0,flare=.06,top=-.368,curve=.037,edgeHeight=.13,embellish=false,window=.7}=opt
 // The pillars sweep into the dashboard and the outside shoulder of the
 // bonnet. Open cars instead have a low windshield and wind deflectors.
 b.pair(side=>{
  let sill=[[.0001,top-.011,1.43],[.44,top+curve,1.285],[1.012,top+.026,1.183],[1.45,top+edgeHeight*.78,.94],[1.86,top+edgeHeight,.761],[2.145,top+edgeHeight+.13,.71]]
  let crease=[[0,-.442,1],[.46,-.419,.976],[.931,top-.066,.894],[1.404,top+edgeHeight*.12,.737],[1.81,top+.013,.631],[2.14,-.226,.61]]
  let lip=[[0,-.507,.91],[.47,-.514,.89],[.916,top-.145,.851],[1.381,top-.153,.736],[1.899,top-.091,.63],[2.14,-.346,.6]]
  let belt=[[0,-.785,.871],[.44,-.786,.867],[.914,-.799,.826],[1.378,-.777,.714],[1.879,-.741,.589],[2.14,-.759,.577]]
  let foot=[[0,-1.42,.743],[.42,-1.412,.711],[.934,-1.43,.699],[1.395,-1.43,.614],[1.886,-1.37,.488],[2.18,-1.278,.507]]
  let bow=sill.map(([x,y,d],i)=>[x,y+flare*(i>0?1:.18),d+.137])
  b.strip([sill,bow],face,finish,{shade:c.light,raise:.017})
  b.bezier(bow,lacing,.0063,GILDING)
  b.strip([crease,sill],base,material,{shade:deep,raise:.055})
  b.strip([lip,crease],deep,finish,{shade:base,raise:.028})
  b.strip([belt,lip],deep,material,{shade:deep,raise:.023})
  if(opt.study)foot=foot.map(([x,y,d])=>[x,-1.94,d+.118])
  b.strip([foot,belt],c.ink,INK,{shade:deep})
  b.bezier(crease,deep,.016,material)
  b.bezier(lip,rim,.006,GILDING)
  b.bezier(belt,base,.015,finish)
  // Vehicle flank and side window return.
  let valance=[[1.205,-1.285,.562],[1.512,-1.322,.517],[1.854,-1.359,.425],[2.148,-1.382,.391]]
  if(opt.study)valance=[[1.033,-1.823,.622],[1.393,-1.862,.535],[1.821,-1.894,.432],[2.213,-1.82,.393]]
  b.strip([valance,
   [[1.26,-.697,.731],[1.47,-.621,.635],[1.792,-.598,.521],[2.121,-.474,.409]],
   [[1.415,top+.008,.847],[1.596,top+.091,.744],[1.815,top+.139,.653],[2.179,top+.255,.511]]],deep,material,{shade:base})
  b.bezier([[1.26,-.673,.721],[1.47,-.615,.624],[1.792,-.595,.513],[2.16,-.469,.402]],lacing,.009,GILDING)
  if(opt.study){
   b.bezier([[1.266,-.686,.692],[1.245,-.845,.651],[1.181,-1.141,.594],[1.068,-1.598,.544]],deep,.017,LACQUER)
   b.bezier([[1.289,-.706,.678],[1.257,-.845,.637],[1.194,-1.141,.581],[1.092,-1.599,.532]],rim,.0034,GILDING)
   b.bezier([[1.297,-.84,.671],[1.191,-1.091,.558],[1.223,-1.302,.533],[1.453,-1.541,.475]],base,.012,INK)
  }
  if(!open){
   let peak=1.195+(window-.7)*1.435,tip=.946-roof
   let inner=[[1.729,-.41,.693],[1.73,-.121,.732],[1.629,.187,.679],[1.414,.563,.565],[peak,tip-.072,.452],[peak-.122,tip,.433]]
   let outer=[[2.091,-.42,.573],[1.975,-.102,.622],[1.83,.218,.592],[1.602,.62,.515],[peak+.216,tip,.424],[peak+.088,1.235,.392]]
   let stripe=inner.map(([x,y,d],i)=>[mix(x,outer[i][0],.25),mix(y,outer[i][1],.25),d-.028])
   b.strip([inner,stripe,outer],base,material,{shade:deep,raise:.024})
   b.bezier(inner,deep,.021,LACQUER)
   b.bezier(stripe,lacing,.0053,GILDING)
   b.bezier(outer,deep,.016,finish)
   let shade=[[0,.973-roof,.351],[.512,.949-roof,.371],[1.089,tip-.038,.399],[peak+.104,tip-.168,.433],[1.777,.64-roof,.48],[2.13,.482,.54]]
   b.strip([shade,shade.map(([x,y,d])=>[x,1.28,d*.71])],deep,material,{shade:'#0c131e'})
   b.bezier(shade,base,.035,finish)
   b.bezier(shade.map(([x,y,d])=>[x,y-.014,d-.018]),rim,.0047,GILDING)
  }else{
   const wing=[[1.121,top+.038,1.368],[1.46,top+.197,.933],[1.713,.088,.767],[1.86,.157,.571],[2.088,.087,.497]]
   b.bezier(wing,base,.028,material)
   b.bezier(wing.map(([x,y,d])=>[x,y+.04,d]),lacing,.0041,GILDING)
  }
 })
}
export function hinges(b,opt){
 const c=b.c,trim=opt.rim||c.gold,d=opt.instrument||c.dark
 b.pair(side=>{
  let x=.352+(opt.center||0)*side,y=opt.cluster||-.68
  b.strip([[[.08,y-.67,.682],[.28,y-.54,.708],[x+.173,y-.21,.735],[x+.145,y-.032,.691]],
   [[.02,y-.62,.621],[.062,y-.41,.625],[x+.014,y-.184,.677],[x-.079,y-.03,.711]]],d,opt.material,{shade:c.ink,raise:.025})
  b.bezier([[x+.08,y-.461,.664],[x+.135,y-.242,.617],[x+.081,y-.141,.6]],trim,.008,GILDING)
 })
}
// A slotted outlet, oriented with the sweep of the dash.
export function vent(b,x,y,d,rx,ry,c,mode=GILDING,flat=.6,tilt=0,step=4){
 const {dark}=b.c
 let polar=(a,s=1)=>{
  let sn=Math.sin(a),cs=Math.cos(a)
  let v=Math.sign(sn)*Math.abs(sn)**flat*ry*s,u=Math.sign(cs)*Math.abs(cs)**flat*rx*s
  return [x+u*Math.cos(tilt)-v*Math.sin(tilt),y+u*Math.sin(tilt)+v*Math.cos(tilt)]
 }
 let edge=Array.from({length:41},(_,j)=>polar(TAU*j/40))
 b.fill(edge.slice(0,-1),d,'#0b141a',LACQUER)
 b.bezier(edge.map(([x,y])=>[x,y,d-.007]),c,.012,mode,{n:47})
 let f=(u,v)=>[x+u*Math.cos(tilt)-v*Math.sin(tilt),y+u*Math.sin(tilt)+v*Math.cos(tilt),d-.022]
 for(let i=0;i<step;i++){
  let v=1.63*(i/(step-1)-.5),w=rx*.951*(1-Math.abs(v)**(2/flat))**(flat*.5)
  b.bezier([f(-w,ry*v),f(w,ry*v)],i===0?c:b.c.mid,.0069,mode,{n:4})
 }
}
export function plaque(b,x=1.082,y=-.676,d=.692,scale=1,c=b.c.dark){
 b.emblem(x,y,d,.472*scale,.162*scale,[.25,0,.75,.5],c)
}
export function paddle(h,x,y,z,length,angle=0,mode=GILDING,color=h.c.gold){
 let axis=t=>[x+Math.sin(angle)*t*length,y+Math.cos(angle)*t*length,z+.017*t]
 h.line([[-.5,.008],[0,.016],[.5,.014]].map(([t,w])=>[...axis(t),w]),color,.01,{mode})
 h.ribbon([-.5,0,.5].map(t=>[...axis(t),.037-.031*t*t]),h.c.dark,{axis:'x',mode:LACQUER})
}
export function horizon(b,ps,c,mode=INK){
 const border=ps.map(([x,y,d])=>[x,y-.151,d-.051])
 b.strip([border,ps],c,mode,{shade:b.c.dark,raise:.039})
 b.bezier(ps,b.c.gold,.008,GILDING)
}
