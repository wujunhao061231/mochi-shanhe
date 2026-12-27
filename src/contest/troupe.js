import {relics} from './relics.js'
import {showpiece} from './stagecraft.js'
import {well,censer} from './wet.js'

export function troupe(p,a,b,t,burst){
 if(a.id===29)return well(p,a,b,t)
 if(a.id===39)return censer(p,a,b,t)
 if(a.id>=32)return showpiece(p,a,b,t,burst)
 return relics(p,a,b,t,burst)
}
