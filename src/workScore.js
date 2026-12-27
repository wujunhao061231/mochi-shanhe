const {min}=Math
export function notice(r,a,p,key,stage,x){
 const log=a.roadArt
 log.signal={key,stage,x,s:p,t:r.t}
 if(!a.bot)r.events.push({type:'turnWork',key,stage,x,s:p})
}
export function ink(a,n){a.nitro=min(100,a.nitro+n)}
export function crossOnce(log,i,p,s,q){
 const mask=1<<i
 if(p<s||q>=s||log.bits&mask)return false
 log.bits|=mask
 return true
}
