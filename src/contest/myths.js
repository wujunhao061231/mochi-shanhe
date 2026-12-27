import {fox,shell,repair,south,city,fungus,herbs} from './spirits.js'
import {go,links,seal,type,abacus,brush,steelyard,rock} from './scholar.js'
const school=[go,links,seal,type,abacus,brush,steelyard,rock,fox,shell,repair,south,city,fungus,null,herbs]
export function myths(p,a,b,t,burst){
 school[a.id-48](p,a,b,t,burst)
}
