import * as T from 'three'
import {shelf,rows,cols,foot,crest} from '../plough.js'
import {mod} from '../data.js'

// A pair of longitudinal brush cuts with one frosted shoulder. Oriented
// herringbone flecks are lost to compression in a frequently travelled rut.
export const imprint=`
 if(d>8521.&&d<9637.){
  float apron=smoothstep(8521.,8774.,d)*(1.-smoothstep(9546.,9637.,d));
  float fan=smoothstep(8736.,8818.,d)*(1.-smoothstep(9497.,9600.,d));
  vec2 s=vec2(survey.z,d-8736.);
  vec2 texel=1./vec2(${cols}.,${rows}.);
  vec2 xy=vec2(80.5+4.*s.x,s.y+.5)*texel;
  vec2 grain=vec2(.123*s.x-.064*s.y,.0083*s.y+.061*s.x);
  float spindrift=texture2D(roadMarks,grain*.441).r;
  float haze=texture2D(roadMarks,grain*vec2(4.173,1.742)).g;
  float micro=texture2D(roadMarks,s*vec2(.31,.73)).r;
  float st=.131*(micro-.54)+.16*(dry-.5);
  xy.x+=st*texel.x;
  vec4 track=texture2D(snowChart,xy);
  vec4 l=texture2D(snowChart,xy-vec2(.895*texel.x,0.));
  vec4 u=texture2D(snowChart,xy+vec2(.895*texel.x,0.));
  float fluff=1.-smoothstep(.066,.753,track.r);
  float flank=track.a*(.744+.33*micro);
  float grooves=smoothstep(.051,.791,track.g+st*.4);
  float hollow=1.21*(l.g-u.g)-.36*(l.a-u.a)+.28*(l.r-u.r)+2.74*(u.b-l.b);
  float slash=.5+.5*cos(2.11*s.x+1.13*s.y+4.91*haze+2.4*spindrift);
  float crystal=smoothstep(.684,.819,micro+.086*flake)*smoothstep(.46,.71,paper);
  float tint=.36*stroke+.18*flake+.283*spindrift+.271*haze+.073*slash+.176*track.b;
  vec3 base=mix(vec3(.143,.223,.355),vec3(.734,.889,1.052),tint);
  base*=.717+.23*micro+.051*slash+.104*dry+.137*fluff;
  float block=sin(32.14*s.y+5.818*abs(l.g-u.g))*.5+.5;
  float tread=(1.-smoothstep(.03,.197,fwidth(s.y)))*grooves;
  float ripple=.037*(slash-.5)*fluff;
  base+=vec3(.477,.549,.659)*(ripple+.583*crystal*overhead);
  base=mix(base,mix(vec3(.075,.14,.199),vec3(.273,.439,.572),stroke),track.r*.705);
  base*=.996-.412*grooves-.056*track.g+.11*block*tread+.172*flank+clamp(hollow,-1.,1.)*.307;
  base+=vec3(.116,.117,.148)*flank*(.6+.43*stroke);
  float brush=smoothstep(.1,.67,apron+.621*spindrift+.103*dry+.123*slash-.522);
  diffuseColor.rgb=mix(diffuseColor.rgb,base,clamp(.3*apron+.58*brush*apron+.191*fan+.24*track.b,0.,.973));
  wet=mix(wet,.046+.128*track.r,apron);
 }
`
export function snowPack(shimmer){
 const blank=new Uint8Array(cols*rows*4)
 const chart=new T.DataTexture(blank,cols,rows,T.RGBAFormat,T.UnsignedByteType)
 chart.minFilter=chart.magFilter=T.LinearFilter
 chart.needsUpdate=true
 shimmer.uniforms.snowChart={value:chart}
 const mesh=[]
 let last=null,tick=-1,seconds=-10
 return {
  sew(geometry){
   const {position,dye}=geometry.attributes
   const index=[]
   for(let i=0;i<position.count;i++){
    let s=dye.getX(i)
    if(s>8968&&s<9486)index.push(i,position.getY(i))
   }
   if(index.length){
    position.setUsage(T.DynamicDrawUsage)
    mesh.push({position,dye,index})
   }
  },
  tick(r){
   if(!r?.belt)return
   let s=mod(r.me.s,r.map.L)
   const b=r.belt
   if(b===last&&(s<8142||s>10250||b.version===tick))return
   if(b!==last)seconds=-10
   tick=b.version;last=b
   chart.image.data=b.data
   chart.needsUpdate=true
   if(seconds===-10||b.caps.some(q=>r.t-q.at>=q.g.lapse-.32&&seconds-q.at<q.g.lapse+q.g.duration+1.59)){
    for(const {index,position,dye} of mesh){
     let change=false
     for(let k=0;k<index.length;k+=2){
      const i=index[k]
      const y=index[k+1]+shelf(b.data,dye.getX(i),dye.getZ(i))
      if(Math.abs(y-position.getY(i))>.00033){
       position.setY(i,y);change=true
      }
     }
     if(change)position.needsUpdate=true
    }
   }
   seconds=r.t
  },
  release(){chart.dispose();mesh.length=0;last=null}
 }
}
