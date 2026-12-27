import {balance,wheels,courier,bellows} from './workshop.js'
import {caravans,harvest,parasol,silk} from './fields.js'
const suite=[caravans,harvest,parasol,silk,balance,wheels,courier,bellows]
export function tools(p,a,b,t,burst){
 suite[a.id-40](p,a,b,t,burst)
}
