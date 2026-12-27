import {shipyard} from './keel.js'
import {keelSigns} from './goldCarp.js'
import {hatchWater} from './hatchWater.js'
import {mod} from '../data.js'
export function underKeel(o){
 const town=shipyard(o),sign=keelSigns(o),water=hatchWater(o)
 return (r,eye,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,o.t.L),fx=prefs?.fx!==false
  town(r,s);sign(r,s,fx);water(r,s,fx)
 }
}
