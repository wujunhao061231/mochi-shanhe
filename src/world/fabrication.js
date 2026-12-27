import * as T from 'three'
import {Builder} from '../architecture.js'

// Non-repeating work such as a bank of curved flagstones still uses the
// same pigment atlas, fog, sun and culling as the repeated architecture.
export function piece({model,pack,at,P,wood},name,draw,mat=wood){
 const b=new Builder(P)
 draw(b)
 if(!b.v.length)return
 const geo=b.build(),uv=[]
 for(let i=0;i<b.v.length;i+=3)uv.push(.161*b.v[i]+.074*b.v[i+2],.196*b.v[i+2]-.057*b.v[i]+.243*b.v[i+1])
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 let item=model[name]=pack.asset(geo,mat)
 if(__DEV__)item.tag=name
 at(item,{x:0,y:0,z:0})
 return item
}
