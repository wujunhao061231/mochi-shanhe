// 经过建筑时只触发一次近处声音，六台车不重复播六次。d 为车轮实际走过的米数。
const passing=[null,null,null,null,[247,'rush'],[102,'hoof'],[137.25,'wheel'],[126,'porcelain'],[92,'breeze']]
export function hearRidge(r,a,prev){
 if(a.bot||a.s<=prev||a.s-prev>2.3||a.v<12.16||a.scatter||a.s<0||a.done)return
 let mark=passing[a.route]
 if(!mark)return
 const lap=Math.floor(a.s/r.map.L)
 if(a.alleySound===lap*16+a.route)return
 const f=r.map.forks[a.route-1],station=lap*r.map.L+f.s+mark[0]/f.scale
 if(prev>=station||a.s<station)return
 a.alleySound=lap*16+a.route
 r.events.push({type:'turnWork',key:'ridge',stage:mark[1],s:station,x:a.x})
}
