import * as T from 'three'
import {vibration} from '../beatDeck.js'
import {tide,strength,pontoonStart,pontoonEnd} from '../jiangCurrent.js'
import {mod} from '../data.js'

// Deck, underside, curved handrails and the moving shadow pass share one
// position buffer. One displacement per surveyed row, not per vertex.
export function lashDeck(t,shimmer){
 const drum=t.id===2,start=drum?5550:pontoonStart,end=drum?5839:pontoonEnd
 const liftAt=drum?vibration:tide
 let groups=[],rows=[],width=[],first=Math.floor((start-5)/t.step)
 let n=Math.ceil((end+5)/t.step)-first+1
 let lift=new Float32Array(n),bank=new Float32Array(n),q={}
 let uniform=drum?{value:0}:shimmer.uniforms.tideTime={value:0}
 return {
  row(i,x){rows.push(i-first);width.push(x)},
  sew(mesh){
   const pos=mesh.geometry.getAttribute('position')
   if(rows.length!==pos.count)throw Error('Invalid bridge cross-section '+pos.count+' '+rows.length)
   let rest=Float32Array.from(rows,(_,i)=>pos.getY(i))
   groups.push({pos:pos.setUsage(T.DynamicDrawUsage),row:Int16Array.from(rows),x:Float32Array.from(width),rest})
   rows.length=width.length=0
  },
  tick(r){
   if(!r)return
   let s=mod(r.me.s,t.L)
   if(drum?s<4830||s>6460:s<6824||s>8437)return
   uniform.value=r.t
   for(let j=0;j<n;j++){
    liftAt((first+j)*t.step,r.t,q,r)
    lift[j]=q.y;bank[j]=q.bank
   }
   for(let {pos,row,x,rest} of groups){
    let vec=pos.array
    for(let j=0;j<pos.count;j++){
     let k=row[j]
     if(k>=0&&k<n)vec[3*j+1]=rest[j]+lift[k]+bank[k]*x[j]
    }
    pos.needsUpdate=true
   }
  }
 }
}

// Only these placements are parented to the rafts. A bridge overhead, a
// distant boat and an independent shoreline lamp must not follow the deck.
export function swingingPosts(drum=false){
 const liftAt=drum?vibration:tide
 let stops=[],tmp=new T.Object3D(),q={},l={},u={}
 return {
  tether(item,p){
   const {s,x}=p.moor
   let placed=item.data.at(-1),mat=placed.mat
   mat.decompose(tmp.position,tmp.quaternion,tmp.scale)
   tmp.rotation.setFromQuaternion(tmp.quaternion,'YXZ')
   stops.push({placed,s,x,y:p.y,angle:tmp.rotation.clone(),size:tmp.scale.clone(),pos:tmp.position.clone()})
   item.animated=true
  },
  swing(r){
   if(!r)return
   let d=mod(r.me.s,r.map.L)
   if(drum?d<4830||d>6460:d<6824||d>8437)return
   for(let {placed,s,x,y,angle,size,pos} of stops){
    liftAt(s,r.t,q,r);liftAt(s-1,r.t,l,r);liftAt(s+1,r.t,u,r)
    tmp.position.copy(pos);tmp.position.y=y+q.y+x*q.bank
    tmp.rotation.copy(angle)
    tmp.rotation.z+=q.bank
    tmp.rotation.x+=(u.y-l.y+x*(u.bank-l.bank))*.5
    tmp.scale.copy(size)
    tmp.updateMatrix()
    placed.mat.copy(tmp.matrix)
   }
  }
 }
}

export const breakingWater=`
if(d>7449. && d<7955.){
 float reach=smoothstep(7449.,7542.,d)*(1.-smoothstep(7863.,7955.,d));
 float u=(d-7487.)*.0222-.224*tideTime+.381;
 float off=across*10.72;
 float centre=5.238*sin(u);
 float lane=off-centre;
 float cut=texture2D(roadMarks,vec2((off+.4*sin(d*.261))*.152,d*.074-tideTime*.233)).g;
 float flash=pow(.5+.5*cos(d*.376-.441*lane*lane-4.772*tideTime+cut*.718),4.);
 float streak=texture2D(roadMarks,vec2(.4*lane+.013*d,d*.0241-tideTime*.093)).r;
 float curl=sin(1.139*d+.97*lane+streak*2.321-3.163*tideTime);
 float bow=abs(lane+.176*curl+.083*sin(lane*6.31));
 float strake=max(0.,1.-smoothstep(1.22,3.671,bow+.821*streak-.367*cut));
 float wash=reach*strake;
 float jets=(.5+.5*sin(d*1.37-2.153*lane*lane-5.87*tideTime+1.329*curl));
 float glints=smoothstep(.648,.971,cut*.439+.281*flash+.329*jets+.227*dry);
 float margin=1.-smoothstep(.061,.441,abs(bow-1.7-.211*cut));
 float fine=1.-smoothstep(.047,.157,abs(bow-2.166-.208*cut));
 float milk=(.173+.737*glints+.216*flash)*reach;
 float ripple=pow(.5+.5*sin(d*2.641-lane*lane-5.14*tideTime+cut*3.461),5.);
 vec3 foam=vec3(.638,.921,.775)*(.871+.57*stroke);
 vec3 skyInk=mix(vec3(.018,.143,.156),vec3(.092,.426,.431),.56*stroke+cut*.71);
 diffuseColor.rgb*=1.-reach*.22*(.16+pow(v,3.1));
 diffuseColor.rgb=mix(diffuseColor.rgb,skyInk,clamp(wash*(.68+.27*cut+.2*jets),0.,.84));
 diffuseColor.rgb+=foam*(glints+.377*flash+.232*ripple)*wash*(.233+.237*overhead);
 diffuseColor.rgb+=(foam*margin+vec3(.961,.619,.221)*fine)*milk*(.44+.368*overhead);
 wet+=reach*.061+wash*(.218+.047*jets);
}
`

