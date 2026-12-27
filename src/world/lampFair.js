import * as T from 'three'
import {basic} from '../util.js'
import {fireDust} from './steedDust.js'
import {sprint} from './paperSteed.js'
import {mod} from '../data.js'
import {inkRoad} from './bridle.js'
import {hill} from './lampHill.js'
export function horseFair(o){
 const mount=hill(o),hand=inkRoad(o)
 const mat=basic('#ffffff',{side:T.DoubleSide,vertexColors:true})
 const fxLayer=fireDust(o),horses=[]
 const steed=Array.from({length:6},()=>sprint(o,mat))
 return (r,eye,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,o.t.L),fx=prefs?.fx!==false
  mount(r,s,fx);hand(r,s,fx)
  for(let i=0;i<6;i++)horses[i]=steed[i](r,r.actors[i],prefs?.camera>=2)
  fxLayer(r,horses,fx,prefs?.camera>=2)
 }
}
