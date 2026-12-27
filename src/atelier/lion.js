import {PI,TAU} from '../util.js'
import {mix} from '../data.js'
import {inks} from '../washField.js'
import {curve,DRY,STOP,LIGHT,TRACE,WEAVE,JADE} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {LION} from './life.js'
function glance(b){
 const gold='#ffbd42',snow='#fff6d8',ink='#231726',red='#c22a13'
 const o={life:LION,phase:1.09,range:-1}
 function arc(r,from,to,z,stroke,w){
  b.line(Array.from({length:25},(_,i)=>{
   const a=mix(from,to,i/24)
   return [.572+r*Math.cos(a),.721+r*.937*Math.sin(a),z+.022*Math.cos(a)]
  }),stroke,w,{...o,n:b.lod?22:45})
 }
 b.oval([.574,.713,-2.046],[.272,.269,.153],red,o)
 b.oval([.574,.713,-2.119],[.213,.215,.138],snow,o)
 b.oval([.548,.713,-2.178],[.157,.156,.108],ink,o)
 arc(.233,-.78,5.3,-2.167,gold,.023)
 arc(.131,.138,4.93,-2.25,gold,.012)
 b.oval([.589,.766,-2.269],[.041,.053,.027],snow,{mode:LIGHT,...o})
 b.oval([.527,.656,-2.284],[.02,.017,.018],gold,o)
 const brow=[[.241,.791,-2.119,.039],[.472,.972,-2.106,.093],[.722,1.003,-1.983,.077],[.866,.91,-1.815,.044],[.969,1.023,-1.711,.013]]
 b.ribbon(brow,snow,{axis:'y',mode:DRY,shade:'#ffe095',life:LION,range:1.453,phase:1.09})
 seam(b,brow.map(([x,y,z,w])=>[x,y+w*.82,z-.021]),gold,.021,{life:LION,range:1.453,phase:1.09})
}
export function lion(b){
 const [plum,red,ruby,cream,gold]=inks[19],ivory='#fff3c9',base='#391727',dark='#231c2b',coral='#ed7137'
 baseWash(b,.739,.627,2.204)
 b.ridge([[-2.261,.236,.661,-.183,.037],[-2.083,.536,.787,-.243,.229],[-1.733,.723,.885,-.176,.187],[-.876,.626,.877,-.241,.173],[-.229,.677,.779,-.129],[.964,.666,.847,-.213],[1.877,.744,.802,-.22,-.084],[2.24,.47,.686,-.281,-.082]],red,{shade:ruby})
 canopy(b,[[-1.006,.36,.837,-.062,.211],[-.676,.564,1.082,-.245,.155],[-.231,.643,1.363,-.623,.128],[.498,.637,1.419,-.571,-.026],[1.016,.615,1.337,-.43,-.081],[1.651,.52,.881,-.141,-.092]],{rail:red,fine:gold,arch:5.1,glaze:'#653139'})
 b.ridge([[-.589,.087,1.149,-.043,.17],[-.244,.469,1.394,-.078,.141],[.388,.55,1.451,-.093,.035],[1.047,.483,1.381,-.047,-.057],[1.373,.291,1.187,-.075,-.069]],red,{shade:ruby,mode:WEAVE})
 // The mirror and tuft sit on the ridge, well forward of the cab.
 b.oval([0,.894,-1.572],[.213,.187,.189],gold,{mode:JADE})
 b.oval([0,.926,-1.659],[.146,.13,.129],ivory,{mode:JADE})
 b.line([[0,.91,-1.514],[0,1.126,-1.415],[0,1.22,-1.328]],gold,.021,{life:LION,range:.6})
 for(let i=0;i<8;i++){
  let a=i*TAU/8
  b.oval([.093*Math.cos(a),1.219+.084*Math.sin(a),-1.329],[.081,.088,.104],i%2?red:ruby,{n:11,m:6,life:LION,phase:.011*i,range:1.49})
 }
 b.oval([0,1.218,-1.426],[.102,.114,.053],gold,{life:LION,mode:JADE,range:1.49})
 b.pair(()=>{
  for(let k of [-1,1]){
   const A=[[.521,.412,2.167,.047],[.776,.678,2.022,.251],[.843,.955,1.693,.269],[.816,.987,1.398,.277],[.883,.909,1.047,.254],[.887,.612,.768,.171],[.776,.381,.521,.055]].map(([x,y,z,w])=>[x,y,k*z,w])
   b.ribbon(A,ruby,{shade:red,bow:-k*.213})
   seam(b,A.map(([x,y,z,w])=>[x+.911*w,y,z]),plum,.043)
   b.ribbon([[.514,.393,2.216*k,.006],[.921,.454,2.083*k,.081],[1.088,.826,1.801*k,.132],[1.101,.964,1.404*k,.089],[1.119,.832,1.012*k,.104],[.948,.363,.627*k,.006]],cream,{shade:ivory,mode:DRY,axis:'y',life:LION,range:.427,phase:.637})
  }
  b.ribbon([[.752,.611,-1.054,.013],[.789,.512,-.734,.221],[.801,.511,.091,.23],[.777,.581,.728,.176],[.918,.803,1.029,.044]],plum,{shade:red,axis:'y',mode:WEAVE})
  b.ribbon([[.809,.413,-.927,.001],[.96,.253,-.626,.112],[.972,.207,.314,.083],[.928,.319,.763,.11],[1.022,.627,.917,.016]],dark,{axis:'y',shade:plum})
  for(let j=0;j<3;j++){
   let z=-.431+.473*j
   let spiral=Array.from({length:25},(_,k)=>{
    let t=k/24,a=2.34*PI*t+.481,d=.229-.184*t
    return [.893+.073*t,.599+d*Math.sin(a),z+d*Math.cos(a),.071-.049*t]
   })
   b.ribbon(spiral,j%2?ivory:ruby,{axis:'y',shade:gold,life:LION,phase:1.132*j})
  }
  glance(b)
  b.ribbon([[.022,.55,-2.271,.014],[.253,.543,-2.316,.091],[.562,.368,-2.243,.071],[.914,.536,-2.043,.134],[1.091,.816,-1.716,.005]],ivory,{axis:'y',mode:DRY,shade:cream,life:LION,range:.52})
  b.line([[.0,.321,-2.354],[.353,.248,-2.292],[.761,.264,-2.185],[1.066,.559,-2.019]],plum,.064)
  let lobes=[[.292,.831,-1.442,.071],[.648,1.038,-1.268,.171],[.912,1.194,-1.164,.131],[1.091,1.213,-1.301,.085],[.976,1.067,-1.466,.011]]
  b.ribbon(lobes,ruby,{axis:'z',shade:red,mode:WEAVE,life:LION,phase:.98})
  seam(b,lobes.map(([x,y,z])=>[x,y+.02,z-.096]),gold,.023,{life:LION,phase:.98})
  b.ribbon([[.073,.573,2.209,.063],[.527,.556,2.233,.139],[.811,.713,2.106,.17],[.995,.79,1.929,.019]],red,{axis:'y',shade:plum})
  b.line([[.035,.331,2.249],[.53,.246,2.206],[.902,.364,2.114],[1.091,.731,1.877]],dark,.066)
  // Scallops on the trailing cloth flex with the lion's leap.
  for(let i=0;i<4;i++){
   let x=.144+i*.218,z=1.143+i*.061
   let y=1.266-i*.082
   let f=[[x*.71,y,z,.044],[x,y-.148,z+.309,.116],[x+.018,y-.269,z+.532,.146],[x+.083,.695,2.243-i*.049,.054],[x+.107,.851,2.197-i*.059,.002]]
   b.ribbon(f,i%2?ruby:red,{axis:'x',mode:WEAVE,shade:i%2?red:coral,life:LION,phase:i*.722})
   seam(b,f.map(([x,y,z,w])=>[x+w*.699,y+.035,z+.024]),i%2?ivory:gold,.031,{life:LION,phase:i*.722})
  }
 })
 lights(b,[[.057,.389,-2.386],[.494,.346,-2.298],[.836,.405,-2.242],[1.07,.699,-1.982]],
 [[.112,.579,2.273],[.531,.613,2.314],[.856,.659,2.253],[1.073,.853,1.971]],ivory,'#ff6a21')
 signature(b,.417,2.338,.288)
 return {lamps:[.759,.685,2.292],exhausts:[[-.658,.281,2.24],[.658,.281,2.24]],shift:.026,radius:.416}
}
