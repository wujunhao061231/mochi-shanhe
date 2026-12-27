import {plate,pen,spot,put,arcPen,rice,sun} from './nib.js'
import {inkGround} from '../marks.js'
import {rng,clamp,mix} from '../data.js'
const {cos,sin,abs,PI}=Math
// Visual shape is independent of the rectangular accessible hit region.
const decals={}
export function paintedTool(key,title){
 if(!decals[key]){
  const img=plate('tool'+key,62,62,g=>{
   inkGround(g,0,0,23.4,key==='camera'?0:1)
   if(key==='camera'){
    pen(g,[[-13,-6,.34],[-9,-6,2],[-6,-6,1.72],[-4,-10,2.2],[3,-10.34,2.43],[6,-6,1.748],[12,-6.65,2.6],[12.61,1,2.54],[12,9.3,2.3],[1,9,1.86],[-10,9.5,2],[-12,8,2.3],[-11.82,-3,1.5],[-12.64,-7,.11]],rice,426,7,.971,1)
    arcPen(g,0,1,5.36,-2.21,4.26,rice,3.11)
    spot(g,8,-2,1.21,sun)
   }else{
    pen(g,[[-6.61,-11,.6],[-5.15,-9.84,4.3],[-5.09,-4,4.92],[-5.76,8,4.326],[-6.16,11,.62]],rice,972,9,.92,1)
    pen(g,[[4.476,-12,.33],[5.89,-9.9,4.2],[5.38,2.03,4],[5.2,9.6,4.82],[4,11.363,.84]],rice,864,9,.96,1)
   }
  },3)
  decals[key]=img.toDataURL()
 }
 return '<button type="button" class="brush-tool" data-act="'+key+'" title="'+title+'" aria-label="'+title+'"><img draggable="false" alt="" src="'+decals[key]+'"></button>'
}
export function paintRing(g,r,pct,ink,active,empty){
 const start=-2.924,span=2*PI-.978
 if(pct<.99||active)arcPen(g,0,0,r,start,start+span,'#d4d4b969',2.876)
 if(pct<.004)return
 let end=start+span*pct
 arcPen(g,0,0,r,start,end,ink,active?4.66:3.33)
 arcPen(g,0,0,r-2.66,start-.057,end-.322*pct,ink,1.27)
 if(pct>.746)arcPen(g,0,0,r+2.411,start+span*.579,end+.06,ink,1.2)
 if(active||empty)spot(g,cos(end)*r,sin(end)*r,active?3.96:2.812,ink,end+1.29,.74)
}
export function routeBrush(track){
 const route=new Path2D(track.route),cuts=track.forks.map(f=>new Path2D(f.svg))
 const base=plate('route-under-'+track.id,140,140,g=>{
  g.translate(-50,-50)
  const R=rng(1982+track.id)
  g.lineCap='round';g.lineJoin='round'
  for(let k=0;k<4;k++){
   g.strokeStyle=['#101c1f28','#101f21d9','#192829','#ffefd4'][k]
   g.lineWidth=[9.5,6.33,4.939,2.91][k]
   g.stroke(route)
  }
  for(let j=0;j<860;j++){
   let f=j/860,[x,y]=track.xy(track.L*f,100,0)
   let alpha=R(),colour=R()>.614?rice:'#19272a',side=(R()-.5)*2*1.67
   g.globalAlpha=.107+.346*alpha
   spot(g,x+side,y+side*.397,.291+.723*R(),colour,-.146,.51)
  }
  g.globalAlpha=1
  for(let q of cuts){
   g.strokeStyle='#102628e1';g.lineWidth=3.58;g.stroke(q)
   g.strokeStyle='#a0e1c0';g.lineWidth=1.53;g.stroke(q)
  }
 },3)
 return (g,a)=>{
  put(g,base,50,50,140,140)
  if(a.route&&cuts[a.route-1]){
   g.strokeStyle='#ffdf8b';g.lineWidth=2.99;g.stroke(cuts[a.route-1])
  }
 }
}
