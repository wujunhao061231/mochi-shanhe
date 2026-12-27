import * as T from 'three'
import {canvas,texture,basic,geom} from '../util.js'
import {rng} from '../data.js'
import {stamp} from '../seals.js'

// The lettering lives in coordinates on the fractured face. The displaced
// edge vertices use the same sample coordinates as the stone below them.
function daub(word,ink,seal,R,wick){
 let wide=336,h=448+95*(word.length-2),g=canvas(wide,h)
 g.fillStyle=wick;g.fillRect(0,0,wide,h)
 for(let j=0;j<360;j++){
  let x=R()*wide,y=R()*h,r=R()**3*122+1.16
  g.save();g.translate(x,y);g.rotate((R()-.88)*.68)
  g.scale(r*(.06+R()*.84),r)
  let b=g.createRadialGradient(0,0,0,0,0,1)
  b.addColorStop(0,R()>.62?'rgba(49,33,27,.24)':'rgba(246,217,163,.19)')
  b.addColorStop(1,'rgba(169,137,96,0)')
  g.fillStyle=b;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let j=0;j<700;j++){
  g.fillStyle=R()<.71?'rgba(52,36,19,.14)':'rgba(246,202,173,.257)'
  let x=R()*wide,y=R()*h,r=R()**4*23
  g.beginPath();g.moveTo(x,y);g.lineTo(x+r*(R()-.31),y-r);g.lineTo(x+2*R(),y+3)
  g.fill()
 }
 // Preserve an unstamped granite apron for the back and side facets.
 let skin=canvas(wide*2,h*2),pad=wide/2,rim=Math.round(h*.64)
 for(let v=0;v<2;v++)for(let u=0;u<2;u++)skin.drawImage(g.canvas,wide*u,h*v)
 let size=(h*.736)/word.length
 g.textBaseline='middle';g.textAlign='center'
 let a=.045+R()*.067
 for(let j=0;j<word.length;j++){
  let char=word[j]
  g.save();g.translate(wide*.523+(R()-.5)*16,h*.457+(j-(word.length-1)*.5)*size);g.rotate((j%2?.74:-.74)*a)
  g.scale(word.length>2?1.168:1.043,1)
  g.font=Math.round(size*1.096)+'px Brush,serif'
  g.lineWidth=3;g.strokeStyle='#4a362a';g.strokeText(char,1,-1.5)
  g.fillStyle='#dab57d';g.fillText(char,-1,2.4)
  g.fillStyle='#624134';g.fillText(char,0,-2)
  g.fillStyle=ink;g.fillText(char,0,1)
  g.restore()
 }
 stamp(g,wide*.278,h*.809,size*.254,seal)
 for(let j=0;j<8;j++){
  let x=R()*wide,y=R()*h,turn=(R()-.476)*2.1
  g.beginPath();g.moveTo(x,y)
  for(let a=0;a<23;a++){
   let l=R()*9+1
   x+=l*(turn+R()-.5);y+=l-.7
   g.lineTo(x,y)
   if(R()<.12)turn*=-.54
  }
  g.lineWidth=R()*2.6+.49;g.strokeStyle='rgba(49,32,27,.377)';g.stroke()
  g.translate(1,1);g.lineWidth=.981;g.strokeStyle='rgba(233,196,161,.266)';g.stroke()
  g.translate(-1,-1)
 }
 let bits=g.getImageData(0,0,wide,h)
 for(let j=0;j<bits.data.length;j+=4){
  let v=(R()+R()-.992)*61
  for(let c=0;c<3;c++)bits.data[j+c]+=v
 }
 g.putImageData(bits,0,0)
 skin.drawImage(g.canvas,pad,rim)
 return texture(skin.canvas,false,8)
}
export function inscription(o,p,word,k=1,w=4.5,h=7.63,ink='#f4c161',seal='山',angle=.748,wick='#957565'){
 let R=rng(178263+word.charCodeAt(1)+Math.round(p.x))
 const vs=[],ix=[],rgb=[],uv=[]
 const tri=(a,b,c)=>ix.push(a,b,c)
 const point=(x,y,z,u,v,s)=>{
  vs.push(x*w,y*h,z*w)
  rgb.push(s,s,s)
  uv.push((u+.5)*.5,(v+.36)*.5)
  return vs.length/3-1
 }
 // Section cut around the outline. A thin bevel, a dark split along one
 // edge, then five broad chipped facets that continue back into the cliff.
 const edge=[[-.61,-1.94],[.524,-1.94],[.545,-.23],[.566,-.13],[.478,.11],[.411,.414],[.486,.591],[.39,.829],[.376,.974],[.22,1.028],[-.14,1.075],[-.294,.969],[-.51,.826],[-.465,.627],[-.544,.217],[-.582,-.01]]
 let n=edge.length,prev=[],center=point(0,.54,.016,.5,.54,1.116)
 for(let i=0;i<=4;i++){
  let verts=[]
  for(let [x,y] of edge){
   const sx=x+[0,.073,.12,.05,-.24][i]*Math.sign(x)*(.543+R()*.613)
   const sy=y+(y>.811?1:.252)*[0,.018,.041,.117,-.064][i]*(1.26*R()+.347)
   let z=[0,-.057,-.235,-.661,-1.228][i]*(.835+.373*R())
   const v=point(sx,sy,z,x+.5+.117*i*Math.sign(x),y+.041*i,i===0?.93+.313*R():.475+.427*R())
   verts.push(v)
  }
  for(let a=0;a<n;a++){
   let b=(a+1)%n
   if(i){tri(prev[a],verts[a],verts[b]);tri(prev[a],verts[b],prev[b])}
   else tri(center,verts[a],verts[b])
  }
  prev=verts
 }
 center=point(0,.46,-1.149,-.047,.46,.642)
 for(let i=0;i<n;i++)tri(center,prev[(i+1)%n],prev[i])
 const m=o.light.receive(basic('#fff',{map:daub(word,ink,seal,R,wick),vertexColors:true,side:T.DoubleSide}))
 const e=o.pack.asset(geom(vs,ix,uv,rgb),m)
 if(__DEV__)e.tag='carvedStone'+word
 e.reach=199
 o.at(e,p,-p.heading-k*angle,1,1,1,k*(.018+R()*.046),-.052)
 o.reserved?.push({...p,radius:w*.764})
}
