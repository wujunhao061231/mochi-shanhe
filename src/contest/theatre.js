import {loom,sails,moon,dance,tea,kites,lotuses,tablets} from './riverArts.js'
import {stars,strings,scissors,jadeArc} from './ceremony.js'
import {bamboo,silverWings,gallop,rhythm,crane,lanterns} from './woodwinds.js'
import {river,vermilion,mask,deer,plum,crow} from './porcelain.js'
import {troupe} from './troupe.js'
import {tools} from './tools.js'
import {newSchool} from './newSchool.js'
import {myths} from './myths.js'
const opening=[river,vermilion,mask,deer,plum,crow,bamboo,silverWings,gallop,rhythm,crane,lanterns,
 strings,scissors,jadeArc,stars,loom,sails,moon,dance,tea,kites,lotuses,tablets]
export function speaker(p,a,b,t,burst){
 const i=a.id
 if(i>=64)return newSchool(p,a,b,t,burst)
 if(i>=48)return myths(p,a,b,t,burst)
 if(i>=40)return tools(p,a,b,t,burst)
 if(i>=24)return troupe(p,a,b,t,burst)
 return opening[i](p,a,b,t,burst)
}
