import * as T from 'three'
import {TAU,PI,canvas,texture} from '../util.js'
import {rng} from '../data.js'
const {sin,cos}=Math
// Paint a cut hide, from its centre outward. Each band shares the
// pigment from the one before, so the worn gaps show a warm ground.
function paint(){
 const g=canvas(1536),R=rng(137118),gilt='#efbe67',gold='#fadd91',bone='#ffedc3',azure='#0b636c',blue='#187778',jade='#589888',ink='#472c28',dark='#69211c',red='#be381c',orange='#e86832'
 g.translate(768,768);g.scale(1.5,1.5)
 function line(r,col,w){
  g.beginPath();g.arc(0,0,r,0,TAU);g.lineWidth=w;g.strokeStyle=col;g.stroke()
 }
 function disc(r,c){
  g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle=c;g.fill()
 }
 function motif(d,k,c,w=1.1){
  const path=new Path2D(d)
  if(k){g.fillStyle=k;g.fill(path)}
  if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke(path)}
 }
 function loop(n,span,fn,off=0){
  for(let i=0;i<n;i++){
   g.save()
   g.rotate((i+off)/n*TAU)
   g.translate(0,-span)
   fn(i)
   g.restore()
  }
 }
 g.lineCap='round';g.lineJoin='round'
 let skin=g.createRadialGradient(0,0,5,0,0,564)
 for(let [d,c] of [[0,'#e89e54'],[.37,'#dfa254'],[.717,'#d3a565'],[.89,'#daaf76'],[1,'#a36438']])skin.addColorStop(d,c)
 g.fillStyle=skin;g.fillRect(-518,-518,1036,1036)
 for(let i=0;i<2730;i++){
  let x=R()*1042-521,y=R()*1042-521
  let a=R()**3
  g.fillStyle=R()<.5?'#703d1f0c':'#ffedba11'
  g.beginPath();g.ellipse(x,y,6+a*31,1.6+2.6*R(),-.831+R()*.61,0,TAU);g.fill()
 }
 line(497,dark,38);line(481,ink,5);line(478,gilt,2.5);line(469,ink,9)
 line(469,blue,6);line(461,red,3)
 loop(116,494,i=>{
  disc(6.7,ink);disc(5.4,i%2?gilt:gold);g.translate(-1,-1.2);disc(2.6,bone)
 })
 loop(36,429,i=>{
  const turn=i%2===0
  motif('M-36 1 Q-21 -4 -14 -16 Q-5 -23 0 -14 Q7 -24 14 -16 Q21 -4 36 1 Q19 4 15 15 Q7 23 0 16 Q-7 23 -15 15 Q-19 4 -36 1',turn?'#954328':'#416a64',dark)
  motif('M-34 1 Q0 -29 34 1 Q0 23 -34 1',turn?blue:orange,gilt,1.9)
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   motif('M1 0 Q11 -12 24 0 Q11 6 1 0',bone)
   g.restore()
  }
  disc(6.34,ink);disc(4,gold)
 })
 line(403,ink,4);line(396,red,5)
 loop(47,379,i=>{
  g.save();g.rotate(.074)
  motif('M-28 6 C-11 9 -19 -14 -1 -13 C14 -13 8 9 0 5 C-4 2 1 -2 3 0 M7 -8 Q19 -3 25 -9 M6 7 Q10 13 26 9',null,'#955328',2.413)
  g.restore()
 })
 // Gold knot at the braking band, paired ochre and kingfisher petals.
 line(352,ink,7);line(345,blue,6);line(329,'#883f24',21)
 line(327,gilt,12);line(326,gold,3)
 loop(72,327,i=>{g.rotate(PI/4);g.fillStyle=i%2?dark:blue;g.fillRect(-3,-3,6,6)})
 line(308,'#8e351e',3.9);line(296,'#62503c',2)
 loop(16,210,i=>{
  const c=i%2?blue:red,k=i%2?jade:orange
  motif('M0 92 Q-48 47 -43 1 C-43 -34 -15 -50 0 -81 C11 -55 45 -30 43 1 Q48 33 0 92','#943f28',ink,2.8)
  motif('M0 91 C-72 11 -32 -42 0 -80 C32 -42 72 11 0 91',c,gold,3)
  motif('M0 79 C-32 14 -26 -19 0 -52 C26 -19 32 14 0 79',k,ink,1.394)
  motif('M0 -54 Q23 -14 0 29 Q-21 -14 0 -54',gilt,gold,2)
  motif('M0 -28 C12 -16 8 -5 0 10 C-9 -9 -8 -17 0 -28',c,ink)
  for(let s of [-1,1]){
   g.save();g.scale(s,1)
   motif('M15 53 Q41 19 33 -17 Q26 18 15 53',gold)
   g.restore()
  }
 },.5)
 disc(154,dark);line(153,gilt,6);line(141,red,14);line(135,bone,3)
 disc(128,red);line(113,'#903927',5);line(106,gold,1.6)
 loop(9,72,i=>{
  motif('M0 48 C-7 42 -28 22 -16 -9 Q-8 -27 0 -28 Q10 -26 14 -12 C28 15 8 39 0 48',i%3?'#d95725':'#d65e28',gilt,1.79)
  motif('M0 41 Q-1 21 9 9 C19 -8 5 -21 -5 -15 C-15 -9 -5 4 1 -5',null,gold,2.432)
 })
 disc(38,ink);disc(34,gilt);disc(31,azure);disc(22,orange);disc(13,red);disc(7,bone)
 for(let i=0;i<9800;i++){
  g.globalAlpha=.026+R()*.234
  g.fillStyle=R()<.57?'#72351c':'#ffedd1'
  g.fillRect(R()*1030-515,R()*1030-515,.26+R()*1.9,1+R()**4*8)
 }
 return texture(g.canvas,false,8)
}

export function skinUniforms(h){
 const tune={faceArt:{value:paint()},headOne:{value:new T.Vector4()},headTwo:{value:new T.Vector4()}}
 Object.assign(h.uniforms,tune)
 function fill(p,v,t){
  v.value.set(t-(p?.thump??-8),p?.rumble||0,p?.y||0,p?.up||0)
 }
 return {
  tick(r){
   const t=r?.t||0
   fill(r?.skins?.[0],tune.headOne,t)
   fill(r?.skins?.[1],tune.headTwo,t)
  },
  release(){tune.faceArt.value.dispose()}
 }
}
export const surfaceArt=`
uniform sampler2D faceArt;uniform vec4 headOne,headTwo;
vec3 drumColour(float index,vec2 mark,vec3 hide,float scale){
  vec4 phase= index<.5? headOne:headTwo;
  vec3 tint=texture2D(faceArt,.5+.5*mark).rgb;
  float radius=length(mark);
  float rub=smoothstep(.46,.959,radius);
  if(index>.5){
    vec3 swapped=vec3(.179*tint.g+.018,.095*tint.b+.383*tint.r,.477*tint.r+.281*tint.g);
    float side=smoothstep(.237,.386,radius);
    tint=mix(tint,swapped,.937*side*smoothstep(.02,.36,abs(tint.r-tint.b)));
  }
  float q=radius-.951*phase.x;
  float flare=exp(-41.*q*q)+.62*exp(-69.*(q+.22)*(q+.22));
  float a=.641+.354*sin(22.*q);
  float kick=(flare+.371*a)*phase.y*(1.-smoothstep(.65,1.7,phase.x));
  float dip=smoothstep(.26,1.28,-phase.z);
  float hot=1.-smoothstep(.255,.317,radius);
  float fur=1.-smoothstep(.03,.056,abs(radius-.64));
  vec3 lit=mix(tint*.537,tint*1.213,scale)+.036*hide;
  lit+=vec3(.913,.471,.084)*(.346*hot*dip+.151*fur+.392*kick*(.661+.416*scale));
  lit+=vec3(.087,.014,.038)*rub;
  return lit;
}
`
export const skinSheet=`
 if(d>5552.4&&d<5836.1){
   float j=step(5700.,d);
   vec2 pts=vec2(lat,d-mix(5602.,5784.5,j))/mix(49.5,51.5,j);
   float rise=1.-smoothstep(.971,1.002,length(pts));
   vec3 hide=drumColour(j,pts,diffuseColor.rgb,.774*dry+.34*shade);
   float grainVein=1.-.416*pow(1.-fleck,1.82)-.091*pow(1.-brushed,1.49);
   hide*=grainVein*(.88+.187*stroke+.101*dry);
   diffuseColor.rgb=mix(diffuseColor.rgb,hide,rise);
   wet*=1.-.59*rise;
 }
`
