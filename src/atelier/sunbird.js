import {turn} from './turning.js'
import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,MOTIF,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
export function sunbird(b){
 const [ink,night,blue,tone,gold]=inks[5],black='#12151d',warm='#ca8145',rich='#fce495'
 baseWash(b,.617,.488,2.156)
 b.ridge([[-2.429,.045,.311,-.084,.242],[-2.088,.423,.394,-.136,.311],[-1.338,.43,.556,-.21,.134],[-.403,.397,.525,-.177],[.98,.394,.672,-.195],[2.272,.173,.468,-.122,.166]],night,{shape:1.07,shade:blue})
 canopy(b,[[-1.522,.187,.488,-.041,.087],[-.983,.335,.761,-.24,.17],[-.54,.423,.957,-.444,.22],[.058,.456,1.099,-.643,.179],[.648,.336,.886,-.244],[1.044,.238,.671,-.097]],{rail:night,fine:gold,glaze:'#413759',spine:rich,arch:3.35})
 b.pair(()=>{
  b.ribbon([[.097,.234,-2.362,.008,.27],[.561,.365,-2.041,.153,.57],[.732,.668,-1.746,.187,.168],[.818,.871,-1.346,.198,-.27],[.623,.735,-.938,.106,-.44],[.481,.551,-.38,.021,-.46]],black,{shade:blue,mode:WASH})
  b.ribbon([[.791,.364,-2.277,.019],[.932,.494,-2.03,.113],[1.083,.882,-1.471,.084],[1.141,1.067,-.92,.003]],ink,{shade:night,mode:DRY,axis:'y'})
  b.ribbon([[.093,.172,-2.367,.009],[.462,.188,-2.28,.044],[.973,.273,-2.16,.047],[1.107,.442,-1.926,.007]],gold,{shade:warm,mode:DRY,axis:'y'})
  seam(b,[[.376,.197,-2.326],[.796,.46,-2.031],[1.021,.819,-1.526],[1.128,1.052,-.949]],rich,.009)
  b.leaf([[.108,.288,-2.33],[.449,.471,-1.914],[.538,.587,-1.615],[.53,.576,-1.074],[.499,.534,-.596]],
   [[.127,.245,-2.292],[.468,.224,-1.959],[.512,.226,-1.62],[.563,.281,-1.101],[.536,.312,-.613]],black,{shade:night,bow:-.031})
  seam(b,[[.036,.319,-2.363],[.134,.426,-2.002],[.233,.493,-1.413],[.253,.598,-1.097]],warm,.008)
  // The swept central vanes and surface below them are physically separate.
  b.ribbon([[.462,.52,-1.622,.014],[.556,.466,-.801,.148],[.683,.348,-.349,.148],[.812,.381,.366,.14],[1.02,.783,.939,.092],[1.17,.897,1.052,.004]],blue,{shade:ink,axis:'y',mode:MOTIF})
  b.ribbon([[1.034,.499,-1.119,.005],[.953,.279,-.602,.036],[.925,.167,.1,.065],[.998,.241,.861,.072],[1.084,.453,1.107,.002]],black,{shade:night,axis:'y'})
  seam(b,[[.984,.303,-.871],[.965,.212,-.467],[.971,.165,.331],[1.057,.368,.962]],gold,.007)
  b.leaf([[.382,.499,-.45],[.446,.588,.424],[.347,.81,1.261],[.32,.562,1.949],[.382,.359,2.29]],[[.491,.611,-.389],[.874,.638,.606],[1.071,.932,1.566],[.953,.681,2.095],[.779,.561,2.196]],night,{shade:ink,bow:.069})
  for(let j=0;j<3;j++){
   let y=.698+.146*j,z=1.388+j*.211,x=.955-.139*j
   let A=[[x-.333,y-.083,z-.924,.02],[x-.041,y+.066,z-.074,.103],[x+.076,y+.122,z+.52,.068],[x+.131,y+.245,z+.79,.001]]
   b.ribbon(A,j===1?night:blue,{shade:ink,mode:DRY,axis:'y',wind:.24,life:2,range:.348})
   seam(b,A.map(([x,y,z,w])=>[x+.013,y+w*.81,z]),j===1?rich:warm,.011,{wind:.27,life:2,range:.348})
  }
  b.ribbon([[.106,.346,2.152,.017],[.467,.455,2.191,.162],[.841,.497,2.069,.184],[1.067,.977,2.242,.004]],black,{axis:'y',shade:night})
  b.line([[.136,.386,2.214],[.497,.37,2.279],[.76,.342,2.253],[1.091,.673,2.171]],warm,.012)
 })
 // Four openwork birds chase the rim. Twelve fine rays pass behind
 // their tails on a second plane. Both sides read in the turntable.
 const h=1.27,z=2.039
 const solar=(a,r,q=0)=>[r*Math.cos(a),h+r*Math.sin(a),z+q]
 let bird={life:6,phase:h,range:.569},sun={...bird,range:1.13}
 b.adorn("four birds",()=>{
  turn(b,[0,h,z],[1,0,0],[0,1,0],[[.447,-.009],[.471,-.009],[.477,0],[.47,.009],[.446,.009],[.447,-.009]],warm,{...bird,shade:rich,n:b.lod?42:88,mode:TRACE})
  for(let j=0;j<4;j++){
   const a=j*PI/2
   const flight=(t,w,q=0)=>solar(a+1.35*t,.326+.046*Math.cos(2.83*PI*t+.97)+w,.012+q)
   b.add(b.lod?16:32,5,(u,v)=>{
    let w=.012+.041*Math.exp(-((u-.495)**2)*47)+.019*Math.exp(-((u-.856)**2)*538)
    return flight(u,w*(2*v-1)*Math.sin(PI*u)**.317,.012*Math.sin(PI*v))
   },gold,{...bird,shade:rich})
   b.add(11,3,(u,v)=>flight(.57-u*.424,.024+.082*u+.041*(1.-u)*v,.005),warm,{...bird,shade:rich})
   for(let k=0;k<2;k++)b.add(9,3,(u,v)=>flight(.424-u*(.34+k*.071),-.01-.046*u*k-.032*u-.027*v*(1-u),.003),
     k?rich:warm,{...bird,mode:DRY,shade:gold})
   if(!b.lod){
    b.oval(flight(.855,0,.027),[.012,.012,.007],black,{...bird,n:9,m:4})
    b.line(Array.from({length:16},(_,j)=>flight(.1+.696*j/15,0,.027)),rich,.0032,{...bird,n:24,m:3})
   }
  }
 })
 b.adorn("sun rays",()=>{
  let o=[0,h,z-.042]
  turn(b,o,[1,0,0],[0,1,0],[[.103,-.006],[.128,-.006],[.132,0],[.126,.009],[.103,.009],[.103,-.006]],rich,{...sun,n:36})
  for(let k=0;k<12;k++)b.add(b.lod?7:14,3,(u,v)=>{
   return solar(TAU*k/12-u*.347+v*.288*(1-u)**1.05,.123+.134*u,-.042+.005*Math.sin(v*PI))
  },gold,{...sun,shade:warm})
  b.oval(o,[.093,.093,.041],'#b74f26',{mode:LIGHT,shade:gold,n:22,m:10})
 })
 lights(b,[[.053,.326,-2.411],[.452,.403,-2.172],[.778,.519,-2.029],[1.052,.763,-1.711]],
 [[.153,.564,2.281],[.466,.603,2.251],[.888,.651,2.176],[1.061,.895,2.264]],'#f7cb63','#ff5217')
 signature(b,.319,2.34)
 return {lamps:[.731,.642,2.257],exhausts:[[-.67,.298,2.166],[.67,.298,2.167]],shift:.038}
}
