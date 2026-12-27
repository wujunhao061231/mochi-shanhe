import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {SURGE} from './life.js'
import {mix} from '../data.js'

// A difference in pressure between the outside and inside brush forms
// a hollow crest. The indigo resist dots follow the same locus as the crest.
function wave(b,points,inside,outside,pale,strength,phase=0){
 const f=curve(points),o={life:SURGE,range:strength,phase}
 b.ribbon(points,inside,{shade:outside,axis:'y',...o})
 const at=(t,h,m=.0)=>{
  let [x,y,z,w]=f(t)
  let a=f(Math.max(0,t-.019)),d=f(Math.min(1,t+.019)),u=d[1]-a[1],v=d[2]-a[2]
  let R=h*w/(Math.hypot(u,v)||1)
  return [x+m,y+R*v,z-R*u]
 }
 seam(b,Array.from({length:21},(_,i)=>at(i/20,.874,.018)),pale,.023,{n:b.lod?21:58,...o})
 if(!b.lod){
  for(let j=0;j<17;j++){
   let t=.062+j*.05,r=.026*Math.sin(t*PI)**.61
   b.oval(at(t,.443,.037),[.014,r,r],pale,{n:8,m:5,...o})
  }
  b.ribbon(Array.from({length:17},(_,i)=>[...at(.05+.056*i,-.486,.036),.012*i/16+.002]),pale,{mode:DRY,axis:'y',n:42,...o})
 }
}
// A water droplet held between the two breaking rollers.
export function tide(b){
 const [deep,blue,cyan,fog,white]=inks[9],navy='#162351',milk='#fffdf4',indigo='#1a3574'
 baseWash(b,.583,.399,2.18)
 b.ridge([[-2.447,.231,.277,-.035,.123],[-2.22,.418,.423,-.126,.061],[-1.476,.531,.533,-.147,.021],[-.666,.598,.638,-.281,.087],[.116,.582,.518,-.119],[1.023,.517,.56,-.148],[1.906,.433,.576,-.112,-.064],[2.266,.317,.386,-.126,-.09]],blue,{shade:cyan})
 canopy(b,[[-1.538,.137,.53,-.076,.224],[-.896,.399,.792,-.24,.101],[-.251,.521,1.051,-.627,.036],[.286,.5,1.124,-.693,.018],[1.163,.372,.876,-.421,-.035],[1.996,.086,.573,-.104,-.017]],{rail:indigo,fine:white,glaze:'#467293',arch:2.312,spine:cyan})
 b.pair(()=>{
  b.ribbon([[.081,.213,-2.41,.063],[.638,.237,-2.31,.091],[.954,.419,-2.165,.148],[1.041,.622,-1.883,.091],[1.025,.825,-1.49,.013]],deep,{shade:blue,axis:'y',mode:DRY})
  b.ribbon([[.176,.299,-2.359,.042,.265],[.611,.556,-2.073,.227,.278],[.829,.846,-1.648,.279,.174],[.758,.92,-1.256,.223,-.313],[.584,.746,-.76,.151,-.218],[.467,.543,-.473,.006,-.141]],cyan,{shade:blue,life:SURGE,range:.223})
  seam(b,[[.152,.394,-2.368],[.521,.596,-2.068],[.648,.787,-1.687],[.641,.921,-1.373],[.506,.713,-1.006]],white,.021,{life:SURGE,range:.223})
  wave(b,[[.602,.346,-2.228,.017],[.991,.55,-2.034,.117],[1.043,.875,-1.692,.11],[1.048,.974,-1.377,.092],[.987,.844,-1.26,.043],[.979,.816,-1.361,.009]],blue,fog,white,.413)
  b.ribbon([[.841,.286,-.984,.009],[.873,.213,-.536,.065],[.893,.167,.145,.083],[.922,.247,.734,.079],[1.031,.491,1.063,.005]],deep,{axis:'y',shade:blue})
  wave(b,[[.787,.758,-.947,.011],[.798,.505,-.612,.118],[.816,.35,-.096,.137],[.908,.422,.368,.183],[.894,.761,.698,.169],[.778,.879,.991,.09],[.751,.727,1.09,.008]],cyan,indigo,white,.664,.89)
  wave(b,[[.811,.826,-1.372,.003],[.962,.651,-.814,.121],[.98,.596,-.456,.136],[.972,.723,-.09,.126],[.91,.809,.117,.071],[.881,.701,.179,.021],[.892,.693,.093,.003]],blue,fog,milk,.532,1.644)
  b.leaf([[.492,.527,.294],[.447,.632,.923],[.419,.628,1.562],[.254,.569,1.868],[.079,.567,2.198]],
   [[.602,.6,.473],[.91,.792,.91],[1.043,.931,1.49],[.921,.737,2.009],[.793,.389,2.199]],blue,{shade:cyan,bow:.069})
  b.ribbon([[.253,.471,2.136,.021],[.734,.554,2.216,.111],[1.075,.915,2.123,.134],[1.063,1.235,1.94,.088],[.878,1.318,1.87,.016]],deep,{axis:'y',shade:cyan,mode:DRY,life:SURGE,range:.685})
  // Twin rollers are deliberately open in the centre when seen in pursuit.
  const crest=[[.938,.689,.834,.014],[.949,.919,1.196,.103],[1.066,1.141,1.611,.167],[.955,1.248,1.97,.158],[.659,1.235,2.156,.142],[.504,.973,2.235,.135],[.651,.815,2.286,.078],[.79,.91,2.316,.03],[.68,1.023,2.342,.005]]
  b.ribbon(crest,blue,{axis:'z',shade:fog,bow:.061,life:SURGE,range:.774,mode:WASH})
  const spiral=curve(crest)
  for(let i=0;i<3;i++){
   let f=(i-1)
   let points=Array.from({length:21},(_,j)=>{
    let [x,y,z,w]=spiral(j/20)
    return [x+(x-.754)*f*.23,y+(y-1.036)*f*.226,z+w*.72,.002+(.019-.004*i)*Math.sin(PI*j/20)]
   })
   b.line(points,i===1?fog:milk,.014,{life:SURGE,range:.774,n:b.lod?23:62})
  }
  for(let j=0;j<6;j++){
   let t=j/6,w=.047-.004*j
   b.oval([.67-t*.312,1.223+.171*Math.sin(PI*t),2.16+t*.119],[w,.467*w,1.16*w],white,{life:SURGE,range:1.13,phase:t*1.63,n:9,m:6})
  }
  b.ribbon([[.067,.436,2.259,.006],[.413,.46,2.257,.139],[.817,.517,2.191,.067],[1.079,.791,2.144,.011]],deep,{axis:'y',shade:indigo})
  b.line([[.216,.243,2.206],[.671,.191,2.208],[.892,.309,2.12],[1.063,.586,2.033]],blue,.042)
  seam(b,[[.119,.25,2.212],[.606,.233,2.245],[.976,.413,2.089]],white,.024)
 })
 lights(b,[[.037,.311,-2.435],[.413,.369,-2.399],[.737,.462,-2.317],[.923,.673,-2.117]],
 [[.091,.544,2.312],[.518,.517,2.344],[.822,.58,2.261],[1.08,.767,2.185]],milk,'#fe4853')
 signature(b,.375,2.324,.242)
 return {lamps:[.691,.552,2.292],exhausts:[[-.614,.284,2.201],[.614,.284,2.201]],shift:.047}
}
