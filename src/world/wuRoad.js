import * as T from 'three'
import {mod,rng,mix,smooth} from '../data.js'
import {PI,TAU,geom,texture,canvas,basic} from '../util.js'
const {sin,cos,min,max,abs}=Math

// All distances are on the main itinerary. At a divergence both strips
// inherit the same hue, moving towards the branch only after the taper.
const tones=[
 [0,.706,.844,.854],[280,.792,.863,.915],[464,.979,.937,.983],
 [703,1.061,.893,.805],[1041,.972,.937,.91],[1394,.863,.91,1.01],
 [1723,1.019,.988,.89],[2221,1.082,.962,.797],[2636,.943,.921,.864],
 [3127,1.138,.942,.873],[3398,1.048,.978,.944],[3717,.742,.921,.882],
 [4058,.849,.958,.803],[4520,1.039,.971,.87],[4910,.773,.897,.851],
 [5166,.777,.838,.913],[5790,.934,.959,.917],[6133,.95,.859,.896],
 [6515,.848,.813,.967],[7059,1.177,1.128,1.057],[7311,1.163,1.046,1.107],
 [7718,.843,.914,1.039],[8124,.889,.965,1.019],[8546,1.117,1.034,.951],
 [8737,.998,.901,.877],[9293,1.092,1.056,.995],[9661,.963,.991,1.071],
 [10083,1.101,.974,.979],[10668,1.13,1.063,.952],[11161,1.06,.957,.848],
 [11638,.961,.92,.941],[11979,.753,.861,.902],[12160,.706,.844,.854]
]
const sides=[[],[.863,.786,.706],[.623,.917,.89],[.624,.696,.919],[.781,.922,1.119],[1.149,.974,.874],[1.098,.931,.876]]
export function roadStone(list,curve,lamp,f,m,wood){
 let d=f?f.s+m/f.scale:m
 let k=1
 while(k<tones.length-1&&tones[k][0]<d)k++
 const p=tones[k-1],q=tones[k]
 let a=smooth(d,p[0],q[0]),b=f?smooth(min(m,f.len-m),4,54):0
 for(let j=0;j<3;j++){
  let nu=mix(p[j+1],q[j+1],a)
  let factor=f?mix(nu,sides[f.id][j],b):nu
  if(wood)factor=(factor*.486+.513)*[.925,.877,.833][j]
  list.push(factor*curve+lamp*[.281,.174,.066][j])
 }
}
export const graniteDust=`
  float low=1.-smoothstep(54.,184.,pRoad.y);
  float rain=smoothstep(.484,.724,paper*.7+flake*.33+.138*sin(d*.192+1.89*across))*low;
  float day=smoothstep(291.,413.,pRoad.y);
  float mortar=smoothstep(.673,.912,side+.16*sin(.21*d+3.*dry));
  float mist=smoothstep(.26,.84,stroke+.197*sin(d*.151+across*4.56+flake))*.148;
  vec3 matTint=mix(vec3(.273,.453,.341),vec3(.637,.489,.666),day);
  diffuseColor.rgb=mix(diffuseColor.rgb,matTint,(.18+m*.587)*mist);
  diffuseColor.rgb*=1.-rain*.277;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.108,.195,.136),mortar*.499*low);
  float line=1.-smoothstep(.009,.021,abs(v-.757+(.526-flake)*.067+.017*cos(.193*d+3.07*flake)));
  float gold=.091+smoothstep(.29,.751,stroke)*.448;
  diffuseColor.rgb+=vec3(.416,.27,.128)*(1.-rain)*line*gold*overhead*day;
  float patina=survey.z*smoothstep(.16,.96,stroke);
  diffuseColor.rgb*=1.-patina*.581;
  diffuseColor.rgb+=vec3(.037,.113,.153)*patina*patina;
  wet+=.089+.29*rain+.031*day+.417*survey.z;
  if(d>8467.&&d<8883.){
   // Project through the opening at station 8737 along the actual sun.
   vec3 span=pRoad-vec3(61.536,269.558,547.661);
   float dayGap=smoothstep(8487.,8570.,d)*(1.-smoothstep(8793.,8866.,d));
   float offset=dot(span.xz,vec2(.298,.955));
   float height=span.y-.243*dot(span.xz,vec2(.955,-.298));
   float edge=16.37-10.1*smoothstep(29.,46.,height);
   float mask=1.-smoothstep(edge-5.7,edge+1.779,abs(offset)+1.287*(paper-.417));
   float salt=sin(.361*d+.389*across+1.12*flake+.612*wetTime)*.061;
   float stripe=smoothstep(.247,.971,.401*paper+.446*flake+.311*dry+salt);
   float sunset=mask*dayGap;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.857,.674,.721),dayGap);
   diffuseColor.rgb+=vec3(.207,.086,.018)*stripe*sunset;
   diffuseColor.rgb+=vec3(.286,.123,.056)*exp(-.182*abs(offset-2.*stroke))*glare*sunset;
   wet+=sunset*.147;
  }
  if(d>8787.&&d<9408.){
   // Glazed side courses and brass cloud inlay. Mortar is filtered in
   // screen space to avoid aliasing as the joints crest the grade.
   float lift=smoothstep(8791.,8877.,d)*(1.-smoothstep(9313.,9406.,d));
   vec2 cut=vec2(across*5.03,d*.281);
   cut+=.012*vec2(flake-paper,dry-stroke);
   vec2 band=abs(fract(cut+.5)-.5),fw=fwidth(cut);
   vec2 joint=(1.-smoothstep(vec2(.004),vec2(.013)+fw,band))*(1.-smoothstep(vec2(.012),vec2(.101),fw));
   float gap=max(joint.x,joint.y);
   float cloud=smoothstep(.484,.868,stroke+.244*flake+.151*sin(across*13.741+d*.181));
   vec3 blue=mix(vec3(.079,.132,.151),vec3(.119,.267,.278),cloud);
   float wing=smoothstep(.646,.74,v);
   vec3 swatch=mix(diffuseColor.rgb*vec3(.64,.814,.947),blue,wing*.831);
   swatch*=.941+.211*paper+.173*dry-.447*gap;
   float patina=smoothstep(.16,.871,.381*paper+.516*flake+.291*dry);
   float curl=sin(.63*d+sin(.632*d)*1.256);
   float tail=abs(v-.843-.054*curl-.017*sin(1.262*d));
   float rune=1.-smoothstep(.004,.012+fwidth(v),min(abs(v-.701),min(abs(v-.941),tail)));
   vec3 brass=vec3(.856,.489,.164)*(.197+.898*patina);
   swatch+=brass*rune*(.81+.136*cos(.419*d+1.218*wetTime))*overhead;
   swatch+=vec3(.084,.122,.092)*w*cloud*.86;
   diffuseColor.rgb=mix(diffuseColor.rgb,swatch,lift);
   wet+=lift*(.069+.224*wing);
  }
  if(d>7396.&&d<8420.){
   float twilight=smoothstep(7397.,7652.,d)*(1.-smoothstep(8024.,8415.,d));
   vec3 light=normalize(vec3(-.986,.209,.123));
   vec2 diff=vec2(dot(refl,vec3(-.124,0.,-.992)),refl.y-light.y);
   diff+=vec2(.266,.274)*(vec2(paper,flake)-.49)+.05*(dry-.54);
   float off=length(diff*vec2(1.19,.543))+(1.-smoothstep(-.26,.501,dot(light,refl)));
   float gleam=exp(-9.57*off)+.574*(1.-smoothstep(.047,.173,off));
   float edge=.421+.488*flake+.316*stroke;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.497,.654,.916),twilight);
   diffuseColor.rgb+=vec3(.981,.768,.447)*twilight*gleam*edge*edge*overhead;
   wet+=twilight*.084;
  }
`

// A dusk-blue inlay inside the flagstones. This is perspective geometry,
// with the very same rows and diagonals as the main paving mesh.
function starChart(){
 const g=canvas(1024),R=rng(489250)
 g.translate(512,512)
 let ink='#28233e',bronze='#d2ac71',ivory='#fdf3ce'
 function loop(r,c,w,a=0,b=TAU){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,b);g.stroke()
 }
 function line(x,y,u,v,c,w){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function dot(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 dot(0,0,423,'#1a2c43b8')
 for(let [r,w,c] of [[448,9,ink],[442,3,ivory],[428,15,ink],[408,8,bronze],[389,3,ivory],[343,2,bronze],[267,3,bronze],[133,1.8,ivory],[52,2.3,bronze]])loop(r,c,w)
 for(let j=0;j<144;j++){
  let d=j*TAU/144
  let r=j%12?j%3?399:381:363
  line(r*cos(d),r*sin(d),418*cos(d),418*sin(d),j%12?bronze:ivory,j%12===0?8:3)
  if(j%12===0){
   line(53*cos(d),53*sin(d),365*cos(d),365*sin(d),'#c7985dbc',1.6)
   loop(460,bronze,4,d-.159,d+.137)
   g.save();g.rotate(d)
   g.strokeStyle=bronze;g.lineWidth=4
   g.beginPath();g.moveTo(453,0);g.bezierCurveTo(459,-31,485,-23,485,0);g.bezierCurveTo(485,21,469,34,453,0);g.stroke()
   dot(466,0,4.5,ivory)
   g.restore()
  }
 }
 for(let j=0;j<32;j++){
  let d=j*TAU/32+.236*R(),r=57+263*R()
  let x=cos(d)*r,y=sin(d)*r
  for(let k=0;k<4;k++){
   let a=x+R()*82-41,b=y+R()*77-39
   line(x,y,a,b,bronze,2.5)
   dot(a,b,6*R()+1,ivory)
   x=a;y=b
  }
 }
 for(let i=0;i<360;i++){
  let a=R()*TAU,r=368*Math.sqrt(R())
  dot(r*cos(a),r*sin(a),R()*2.6+.814,ivory)
 }
 // The gold inlay is rubbed thin where wheels crossed the centre.
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<4580;i++){
  g.fillStyle=R()>.5?'#0000005e':'#0000002e'
  let x=(R()-.5)*954
  g.fillRect(x,(R()-.5)*991,R()*5+1,R()*41+2)
 }
 return texture(g.canvas,false,8)
}
export function vaultPavement({t,pack,at,light}){
 const mat=light.receive(basic('#f3e3d4',{map:starChart(),depthWrite:false,transparent:true,opacity:.68,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:T.DoubleSide}),'street')
 const {rows,step}=t
 for(let [s,angle,w] of [[39,.311,1.047],[12103,1.46,.916],[6724,.838,.995]]){
  const xs=[],uv=[],ix=[],a=cos(angle),b=sin(angle)
  const N=Math.ceil(13.92/step)
  for(let j=-N;j<=N;j++){
   let row=rows[mod(Math.round(s/step)+j,rows.length)]
   for(let k=0;k<=14;k++){
    const m=mix(-row.left,row.rightEdge,k/14)
    xs.push(row.x+m*cos(row.heading),row.y+row.bank*m+.012,row.z+m*sin(row.heading))
    uv.push(.5+(a*m-b*(j*step))/(w*19.527),.5+(b*m+a*(j*step))/(w*19.527))
    if(k<14&&j<N){
     let i=(j+N)*15+k
     ix.push(i,i+1,i+15,i+15,i+1,i+16)
    }
   }
  }
  let item=pack.asset(geom(xs,ix,uv),mat)
  item.reach=136
  at(item,{x:0,y:0,z:0})
 }
}
