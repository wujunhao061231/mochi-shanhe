import * as T from 'three'
import {color} from '../../util.js'

// Colour is carried in the same lifted space as Quill. Leave the first
// study calibrated to its own mineral pigments. The other works carry
// their darkest ground, local dye, light edge and metal leaf with them.
export function paintBox(f){
 const tint=c=>{
  const p=color(c)
  return new T.Vector3(Math.sqrt(p.r),Math.sqrt(p.g),Math.sqrt(p.b))
 }
 const inks=f?[f.ink,f.mid,f.pure,f.white,f.light,f.gold].map(tint):[
  [.052,.103,.174],[.023,.201,.425],[.133,.487,.679],[.974,.959,.881],[.749,.955,.94],[.983,.723,.308]
 ].map(p=>new T.Vector3(...p))
 let axle=[]
 for(let j=0;j<4;j++)axle.push(new T.Vector4(...(f?.axes?.[j]||[0,0,0,0])))
 return {inks:{value:inks},axle:{value:axle},original:{value:f?0:1}}
}
// The groups 1--7 belong to the flexible strokes used by the dragon.
// Whole ornaments use a shared angle and anchor, including their inlay.
export const motion=`
  if(type==8.){
   float k=smoothstep(.031,1.,u)*w;
   float a=sin(1.847*clock+phase-u*3.847);
   float wind=.63*power+.52*call+.36*up;
   p.y+=k*(.051*a+.17*wind+.06*side*roll+.014*sin(7.*clock+phase));
   p.x+=k*(side*(.037*a+.049*wind)+.043*roll);
   p.z+=k*.073*wind;
  }
  if(type==9.){
   float k=w*smoothstep(.033,1.,u);
   p.y+=k*(.016*sin(t-2.51*u)+.066*water+.022*up);
   p.x+=k*(.011*sin(t+.682)+.016*roll);
  }
  if(type==10.){
   float breath=.033*sin(t)+.081*call+.047*power;
   p.y+=w*breath;
   p.x+=w*(.046*roll+.013*sin(t*.571));
  }
  if(type==11.||type==12.||type==13.){
   vec4 pivot=axle[int(phase+.01)];
   float a=pivot.w<0.?w*(sin(-pivot.w*clock+phase)*(.51+.28*call)+.48*roll+.46*up):w*(rotor*pivot.w+phase);
   float h=sin(a),j=cos(a);
   mat2 turn=mat2(j,h,-h,j);
   p-=pivot.xyz;
   if(type==11.){p.xy=turn*p.xy;n.xy=turn*n.xy;}
   if(type==12.){p.xz=turn*p.xz;n.xz=turn*n.xz;}
   if(type==13.){p.yz=turn*p.yz;n.yz=turn*n.yz;}
   p+=pivot.xyz;
  }
  if(type==14.){
   float lift=smoothstep(.03,1.,u)*w;
   p.y+=lift*(.037*sin(clock*4.7+phase-7.52*u)+.064*power+.047*up);
   p.z+=lift*.057*water;
   p.x+=lift*(.063*sin(clock*2.863-4.86*u+phase)+.058*roll);
  }
`

export const fibres=`
  if(type>=15){
   float u=uv.x,v=uv.y;
   float line=u+.071*(drag.a-.53);
   float dusk=1.-smoothstep(.16,.936,abs(2.*v-1.));
   if(type==15){
    // Barbs branch outwards from the shaft. The cut is a silhouette at
    // the vanishing end of the feather, not a decal over the varnish.
    float t=u-.123*abs(2.*v-1.)+.024*sin(12.*u)+.017*(wet.r-.5);
    float stroke=sin(349.7*t+memo.y+wash.r);
    float detail=1.-smoothstep(.001,.009,fwidth(t));
    source*=.781+.173*dusk+.163*wash.g+.137*stroke*detail;
    source+=gold*(.053+.133*lit)*detail*(.5+.5*stroke);
    source=mix(source,white,.083*ring(abs(v-.5)-.096,.056));
    if(abs(v-.5)>.348&&detail>.161&&stroke>.372&&drag.b+.384*paper.a<.521)discard;
   }else if(type==16){
    // Narrow incisions follow the curvature of hard lacquer.
    float e=abs(v-.5)*2.;
    source=mix(source,soot,.174*(1.-e));
    source+=gold*(.22+.342*lit)*ring(e-.842+.061*wet.r,.037);
    source+=white*(.065+.079*lit)*ring(e-.738,.092);
   }else if(type==17){
    float h=3.31*(dot(N,eye)+.337*paper.r+.461*wet.r+.13*sin(clock*.7));
    vec3 iridescence=.54+.46*cos(h+vec3(1.89,.47,4.41));
    source+=iridescence*(.093+.054*lit+.104*wash.b)+.069*white*ring(v-.091,.024);
   }else if(type==18){
    float thread=v+.061*sin(u*11.+memo.y)+.031*wash.r+.019*drag.b;
    float fibre=sin(227.6*thread+2.1*drag.g);
    source*=.897+.141*drag.r+.138*fibre*(1.-smoothstep(.004,.033,fwidth(thread)));
   }else if(type==19){
    float pi=6.283185;
    float segment=(u+.014*drag.r)*pi*5.;
    float seg=sin(segment+.33*wet.r);
    float leaf=ring(v-.471-.19*seg,.041);
    leaf+=.697*ring(v-.568-.196*seg,.027);
    source+=gold*(.147+.181*glow)*leaf*distance;
   }else if(type==20){
    source=mix(source,current,(.132+.086*lit)*wash.r);
    float rim=ring(abs(v-.5)-.434,.067);
    float dawn=smoothstep(.5,.855,.52*wet.r+.491*drag.b+.087*sin(22.7*u-.791*clock));
    source+=vec3(.073,.082,.091)*dawn+cyan*(.063+.211*lit)*rim;
   }else if(type==21){
    vec2 weave=(uv+.007*wet.r)*vec2(48.,16.);
    float stitch=sin(6.28*weave.x)*sin(6.28*weave.y);
    source*=.978+.117*stitch*(1.-smoothstep(.18,.78,length(fwidth(weave))));
    source+=gold*(.13+.24*lit)*ring(abs(fract(weave.x*.236)-.5)+abs(v-.5)-.373,.046)*distance;
   }else if(type==24||type==25){
    // The body and wheel use the same calligraphy atlas. Type matrices
    // use the two banks of seven characters along its bottom half.
    float ix=floor(memo.y+.1);
    vec2 cell=clamp(uv,.016,.984);
    vec2 loc=type==24?vec2((mod(ix,7.)+cell.x)/7.,(1.-floor(ix/7.)+cell.y)*.249):vec2(.241+.525*cell.x,.008+.484*cell.y);
    vec4 ink=texture2D(glyph,loc);
    source=mix(source,type==24?soot:white,.949*ink.a);
   }else if(type==23){
    vec2 st=clamp(vec2(u,1.-v)+vec2(.004,.017)*(drag.ba-.48)+vec2(.002,.008)*(paper.ag-.5),.001,.999);
    vec4 stamp=texture2D(glyph,st);
    source=mix(source,sqrt(max(vec3(0.),stamp.rgb)),stamp.a);
    float pulse=sin(17.*u-2.14*clock-5.*v+.79*wet.r);
    source+=gold*.147*lit*(1.+pulse)*stamp.a;
   }else if(type==22){
    float d=abs(v-.5)*2.;
    float fleck=drag.b*.291+wet.r*.42+wash.a*.29;
    source=mix(source,white,.181*ring(v-.214-.057*sin(u*31.),.056));
    source=mix(source,cyan,.429*lit+.194*glow);
    if(d>.674+fleck*.478)discard;
   }
  }
`
