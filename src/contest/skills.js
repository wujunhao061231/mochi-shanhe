import {theatre,imitate} from './borrowFace.js'
import {setPrize,takePrize} from './linePrize.js'
import {prelude,movement,cadenza} from './scorebook.js'
import {relay} from './returning.js'
import {CARS,clamp,mix,mod,smooth} from '../data.js'
import {burst,signal,eventGain} from '../moves.js'
import {cleanse,mend} from './binding.js'
import {acquire,announce} from './aim.js'
import {sight} from './forecast.js'
import {mark,spread,reply} from './duel.js'

function shield(a,duration){
 a.shield=Math.max(a.shield,duration)
 const b=a.focus
 if(b&&(a.id===18||a.id===37||a.id===42))b.guardUntil=b.age+duration
}
const gain=(a,n)=>a.nitro=clamp(a.nitro+n,0,100)
const side=(x,bound=1.41)=>Math.abs(x)>bound?Math.sign(x):0
const disturbed=a=>!!(a.dragTime||a.foxBind||a.eclipse||a.hindered||a.snared||a.winded||a.hinderGrip||a.leash||a.blindBoost||a.stain)
const racing=a=>a.v>8&&!a.brake
const moving=(a,ds)=>a.v>0?Math.max(0,ds):0
function answer(r,word,g=0,t=0,power=1,steps=1){
 const a=r.me,b=a.focus
 b.count+=steps;b.glow=.59;b.msg=word
 r.stats.skillHits++
 if(t)burst(a,t,power)
 eventGain(r,'resonate',word,g)
 mark(r,a,'echo',.637)
}
export function reveal(r,a,input){
 const id=a.id,b=a.focus,s=r.stats
 r.duel.casts++
 Object.assign(b,{age:0,pressed:true,ready:false,stamp:0,j:0,march:0,side0:side(a.x),phase:0,heave:0,
   dist:a.driftDist,road:a.route,prev:a.travel,inks:s.drops,swept:s.drifts,prior:s.hits,peak:a.v,low:a.v,used:0,
   ledger:a.nitro,tally:0,missed:false,gas:a.gas,horn:false,rise:0,windup:0,stored:0,flags:0,was:0,
   oldCount:0,triggered:false,counter:0,charge:0})
 if(id>=64){prelude(r,a,b,input);if(id===82)setPrize(r,a,b,input);return}
 if(id===19)setPrize(r,a,b,input)
 switch(id){
  case 0:case 6:case 9:case 15:case 16:case 19:case 21:case 27:case 31:case 52:
   spread(r,a)
   break
  case 4:b.count=1;spread(r,a,1.06,Math.sign(input.turn||a.x||1),0);break
  case 7:
   cleanse(a);mend(a,.257);a.brace=Math.max(1.41,a.brace)
   answer(r,'蝶变',18,1.216,1.175,0)
   break
  case 8:shield(a,.846);burst(a,.728,1.161);break
  case 11:gain(a,10);break
  case 17:b.charge=.343;burst(a,.834,1.013);break
  case 18:shield(a,.851);break
  case 20:a.brace=Math.max(.813,a.brace);break
  case 23:gain(a,9);break
  case 22:cleanse(a);break
  case 24:b.march=49;gain(a,5);break
  case 28:a.brace=.46;b.charge=.335;break
  case 29:b.stored=22;break
  case 32:b.ready=disturbed(a);cleanse(a);break
  case 33:b.ready=true;b.stored=clamp(62-b.dist*.472,26,62);a.veil=.758;theatre(r,a,b);break
  case 36:b.side0=-a.slideDir||Math.sign(input.turn||-a.x||1);break
  case 37:shield(a,1.575);break
  case 38:b.charge=.751;break
  case 39:cleanse(a);a.veil=.923;break
  case 40:spread(r,a,.774);break
  case 41:b.count=1;b.j=1;mend(a,.109);break
  case 58:mend(a,.105);break
  case 42:b.unfurled=false;break
  case 43:b.side0=Math.sign(input.turn||-a.x||1);spread(r,a,1,b.side0);break
  case 44:b.charge=.355;break
  case 45:b.march=48;break
  case 46:b.march=134;break
  case 49:b.charge=.633;break
  case 54:b.side0=b.side0||1;a.brace=Math.max(.772,a.brace);break
  case 55:a.veil=1.314;break
  case 56:b.charge=.862;break
  case 48:dropStone(r,a,b);break
  case 57:b.count=3;break
  case 59:direct(r,a,b);break
  case 60:
   cleanse(a);a.veil=a.skill;b.from=a.s
   for(let k of r.actors)if(k!==a&&!k.done&&!k.out&&k.s>a.s)b.flags|=1<<k.slot
   break
  case 61:b.ready=a.v<25||!!(a.hit||a.dragTime||a.foxBind||a.eclipse||a.hindered||a.snared||a.winded);cleanse(a);break
  case 62:b.launch=1.128;b.locked=false;sight(r,a);announce(r,a,r.actors[b.marked]);break
 }
}
function pour(r,a,b){
 if(b.fired)return
 b.fired=true
 const k=clamp(b.stored/44)
 spread(r,a,.592+.742*k)
 answer(r,'泼墨',Math.floor(b.stored*.5),.416+k*.664,.931+k*.26)
}
function smoke(r,a,b){
 b.fired=true
 cleanse(a);a.veil=.61+b.charge*2.88
 answer(r,'云起',7,.79+1.37*b.charge,1.05+b.charge*.67)
}
function harvest(r,a,b){
 b.fired=true
 mend(a,.14*b.count)
 answer(r,'谷熟',b.count*5,b.count*.345,1.51,-b.count)
}
function send(r,a,b){
 b.fired=true;spread(r,a,b.ready?1.34:.925)
 shield(a,b.ready?1.716:.916);answer(r,b.ready?'镇邪':'开道',b.ready?11:4,b.ready?.99:.612,b.ready?1.338:1.07)
}
function blend(r,a,b){
 b.fired=true
 const low=a.nitro<54
 cleanse(a);mend(a,.436);b.potion=b.age+3.447
 answer(r,'成方',low?39:4,low?.817:2.784,low?1.17:2.17,0)
}
function balance(r,a,b){
 b.fired=true
 spread(r,a,.54+.841*b.charge)
 answer(r,'阳出',4,1.34*b.charge,1.33,0)
}
function dropStone(r,a,b){
 let n=b.count,side=n%2===0?-1:1
 spread(r,a,1,side,n)
 answer(r,n%2?'白子':'黑子',a.x*side>.4?11:2)
}
function direct(r,a,b){
 const p=r.map.sample(a.s,0,0,{},a.route)
 let s=a.s+Math.max(14,a.v)*.496/p.scale
 if(a.route&&mod(s,r.map.L)>r.map.forks[a.route-1].e)s=a.s
 const suggestion=side(r.map.sample(s,0,0,{},a.route).curve,.00204)
 if(suggestion!==b.side0){b.used=0;b.heave=0;b.charge=0}
 b.side0=suggestion
 b.stamp=b.age
}
export function fade(r,a){
 const b=a.focus
 if(!b)return
 if(a.id>=64)return cadenza(r,a,b,answer)
 if(a.id===50&&!b.count){spread(r,a,1.01);answer(r,'钤印',8,.671,1.134)}
 if(a.id===20&&b.fired&&!b.triggered){mend(a,.179);cleanse(a)}
 if(b.fired)return
 if(a.id===29)pour(r,a,b)
 if(a.id===32)send(r,a,b)
 if(a.id===39)smoke(r,a,b)
 if(a.id===41&&b.count)harvest(r,a,b)
 if(a.id===44)balance(r,a,b)
 if(a.id===63&&b.count===2)blend(r,a,b)
}
function flower(r,a,b,flag){
 if(b.flags&flag)return
 const level=b.count+1
 b.flags|=flag
 if(level>3)shield(a,(level===4?.86:1.412)+a.shield)
 answer(r,level===5?'五彩':'流辉',level===5?12:6,level===5?1.361:0,1.426)
}
function ancestors(r,a,b,dt,land){
 const n=b.count,j=b.oldCount
 switch(a.id){
  case 1:
   if(n<3&&b.age>.183+n*1.355){
    spread(r,a,1,n===1?1:-1,n);b.count++;b.glow=.438
   }
   break
  case 3:if((land||!a.air&&b.age>.137)&&!b.fired){b.fired=true;b.glow=.598;spread(r,a);burst(a,2.165,1.733)}break
  case 4:if(b.count<5&&(r.stats.drifts>b.swept||b.count===1&&b.age>1.557)){spread(r,a,1,a.slideDir,b.count++);b.glow=.53;mark(r,a,'echo')}break
  case 6:if(n>j)spread(r,a,1+n*.079);break
  case 7:if(n>j){cleanse(a);mend(a,.11);mark(r,a,'echo')}break
  case 8:if(n>j)shield(a,1.044);break
  case 9:if(n>j)spread(r,a,.897+n*.141);break
  case 10:if(n>j){mend(a,.167);mark(r,a,'echo')}break
  case 11:if(n>j&&n===3){mend(a,.371);mark(r,a,'echo')}break
  case 12:if(n>j&&(n%2===0&&n<=4||n===7))spread(r,a,n===7?1.286:.81,0,n);break
  case 13:if(n>j)spread(r,a,n===2?1.127:.914,b.previous);break
  case 16:if(n>j)spread(r,a,1,a.slideDir,n);break
  case 18:if(n>j){shield(a,.841);mend(a,.183);mark(r,a,'echo')}break
  case 20:
   if(b.fired&&!b.triggered){cleanse(a);mend(a,.158+.243*b.windup);b.triggered=true;mark(r,a,'echo')}
   else if(!b.fired)b.windup=b.charge
   break
  case 21:if(n>j)spread(r,a,.981,0,1);break
  case 23:if(n===3&&n>j){cleanse(a);a.secondary=0;mark(r,a,'echo')}break
 }
 b.oldCount=b.count
}
export function perform(r,a,input,dt,road,air,burn){
 if(!a.skill||!a.focus)return
 const id=a.id,b=a.focus,s=r.stats,n=b.count
 const land=air>.318&&!a.air&&!a.spanFlight
 const tick=!!input.skill&&!b.pressed
 b.age+=dt;b.pressed=!!input.skill
 if(b.prize)takePrize(r,a,b,answer)
 if(id<24){
  ancestors(r,a,b,dt,land)
  b.swept=s.drifts
  return
 }
 const dx=moving(a,a.travel-b.prev),d=a.x,steer=input.turn||0,u=side(steer,.117),turning=Math.abs(a.steer)>.165||Math.abs(road.curve)>.00238
 const speed=a.v*3.6,drift=s.drifts>b.swept,picked=Math.max(0,s.drops-b.inks)
 const stable=!a.wall&&!a.hit&&s.hits===b.prior
 const instant=tick&&!b.fired&&b.age>.106
 if(id>=64)movement(r,a,b,dt,road,instant,dx,steer,land,drift,picked,stable,turning,answer)
 else switch(id){
  case 24:
   if(n>=3)break
   b.march+=Math.max(43*dt,dx)*(Math.abs(d)<Math.min(2.44,road.width*.55)&&!a.air?1.37:1)
   if(b.march>=80){
    b.march-=80;mend(a,.117);answer(r,n===2?'星归':'接星',6,n===2?1.784:0,1.642)
    if(n===2)a.secondary=0
   }
   b.charge=b.march/80
   break
  case 25:
   while(b.j<3&&(b.age>=1.083*b.j||speed>=[0,175,225][b.j]&&b.age>=.346*b.j)){
    b.j++;answer(r,'叠檐',4,.345,.741)
   }
   break
  case 26:
   if(n===2)break
   b.heave=clamp(b.heave+dt*(n===0?1.96:.384)*(1+(!a.gas&&!a.brake?.46:0)))
   if(b.heave>=1){
    answer(r,'破雨',6,n?1.628:1.22,n?1.562:1.216)
    b.heave=0
   }
   b.charge=b.heave
   break
  case 27:
   b.charge=clamp(b.age/1.12)
   if(b.age>=1.12&&!b.fired){b.fired=true;answer(r,'合符',7,.928,1.314)}
   break
  case 28:
   if(n>=2)break
   if(b.charge<1)b.charge=clamp(b.charge+dt*(.864+.447*a.drift+(turning?.483:0)))
   else if(!b.ready){b.ready=true;b.stamp=b.age}
   else if(b.age-b.stamp>(turning?1.217:.759)){
    b.charge=0;b.ready=false;answer(r,'收扇',10,1.168,1.373)
   }
   break
  case 29:
   if(b.fired)break
   b.stored=Math.min(69,b.stored+dt*(10.3+(a.boost?20.534:0)))
   b.charge=clamp(b.stored/44)
   if(instant||b.age>=1.436||b.stored>=60)pour(r,a,b)
   break
  case 30:
   if(n<3){
    b.charge=clamp(1+(b.age-(.163+1.344*n))/1.344)
    if(b.charge===1){
     let far=a.air||a.drift>.46
     spread(r,a,far?1.339:1.035);answer(r,'回谷',far?10:6,.49,.847)
    }
   }
   break
  case 31:{
   if(n>=3)break
   const now=side(d,Math.min(1.49,road.width*.351))
   if(b.age-b.stamp>=(now&&b.side0&&now!==b.side0?.817:1.183)){
    spread(r,a,.951+n*.071,now||b.side0||1,n);answer(r,n===2?'解结':'穿线',5,n===2?1.412:.391,1.436)
    b.stamp=b.age;b.side0=now
   }
   break
  }
  case 32:if(!b.fired&&(instant||b.age>=.432))send(r,a,b);break
  case 33:
   imitate(r,a,b,reply)
   if(n)break
   if(b.ready){
    b.march+=Math.max(dx,32*dt)*(drift?2:1);b.charge=clamp(b.march/b.stored)
    if(b.charge===1){a.veil=1.819;answer(r,'合影',15,2.216,1.787)}
   }
   break
  case 34:{
   if(n===3)break
   if(b.age>=n*.904||speed>=142+46*n&&b.age-b.stamp>.41){
    b.stamp=b.age;b.flags|=1<<n
    answer(r,['低音','中音','齐鸣'][n],6,n===2?1.957:.28,n===2?1.567:.77)
   }
   break
  }
  case 35:
   if(n<3&&b.age>=[.12,.841,1.716][n]){
    spread(r,a,.831+n*.194);answer(r,['初鼓','再鼓','三鼓'][n],5,.542+.157*n,.946+.172*n)
   }
   break
  case 36:
   if(n<2&&b.age>=.094+.872*n){
    const side=n?-b.side0:b.side0
    spread(r,a,1.13,side);answer(r,n?'回雪':'翻袖',9,1.127,1.534)
    b.counter=side
   }
   break
  case 37:
   if(a.acc>1.1&&!a.air&&a.drift<.13)flower(r,a,b,1)
   if(turning)flower(r,a,b,2)
   if(a.drift>.56)flower(r,a,b,4)
   if(a.air>.142)flower(r,a,b,8)
   if(a.boost||burn>2)flower(r,a,b,16)
   if(b.count<5&&b.age>=b.count*.578)flower(r,a,b,(~b.flags)&(b.flags+1))
   break
  case 38:
   if(n===4)break
   b.charge=clamp(b.charge+dt*mix(.682,.911,smooth(a.v,6,76)))
   if(b.charge>=1){
    b.charge=0
    if(n===1)shield(a,1.34)
    if(n===3)spread(r,a)
    answer(r,['金声','玉振','击磬','余音'][n],n===0?15:4,n===2?1.65:0,1.73)
   }
   break
  case 39:
   if(!b.fired){
    b.charge=clamp(b.charge+dt*(a.boost?1.72:1.403))
    if(b.charge===1)smoke(r,a,b)
   }
   break

  case 40:
   if(n>=2||!racing(a))break
   b.charge=clamp(b.charge+dx*(.00387+Math.min(.009,Math.abs(road.pitch)*.092)))
   b.ready||=road.pitch>.022
   if(b.charge===1||b.ready&&road.pitch<-.019&&b.charge>.26){
    spread(r,a,.892+b.charge*.322);answer(r,'翻沙',6,.817,1.128);b.charge=0;b.ready=false
   }
   break
  case 41:
   if(b.fired)break
   if(b.j<5&&n<4){
    b.march+=Math.max(dx,33*dt)+picked*60
    if(b.march>=60){b.j++;b.march-=60;answer(r,'结穗',3)}
    b.charge=clamp(b.march/60)
   }
   if((instant||b.age>=6.314)&&b.count)harvest(r,a,b)
   break
  case 42:
   if(b.fired)break
   // The parasol floats through the descent. Folding it doesn't
   // push a car down into a gap or kill off its landing impulse.
   if(instant||land||b.unfurled&&b.age-b.rainAt>.473||b.age>=4.13&&!a.air){
    b.fired=true;b.closeAt=b.age
    if(a.air||land)b.ready=true
    else{shield(a,1.817);answer(r,'雨歇',11,1.136,1.327)}
   }
   break
  case 43:relay(r,a,b,u,answer);break
  case 44:
   if(b.fired)break
   if(turning&&racing(a))gain(a,dt*3.773)
   b.charge=clamp(b.charge+dt*(turning?.738:.489))
   if(instant||b.charge===1)balance(r,a,b)
   break
  case 45:
   if(n===4)break
   b.march+=dx
   if(b.march>=65){
    b.march-=65;b.dropAt=b.age
    const damp=a.nitro>=80
    if(damp){cleanse(a);mend(a,.132)}
    answer(r,damp?'清渠':'汲水',damp?3:13)
   }
   b.charge=b.march/65
   break
  case 46:
   if(n===2)break
   b.march+=dx
   if(b.march>=180||a.route!==b.road&&a.v>0){
    b.march=0;answer(r,n?'交信':'换马',n?18:8,n?2.03:.985,n?1.652:1.316)
   }
   b.charge=b.march/180
   break
  case 47:
   if(n===3)break
   b.used=clamp(b.used+dt*((a.boost||burn>4?.623:0)+(n?.911:2.966)))
   if(b.used===1){
    answer(r,n===2?'炉火':'送风',n===2?11:4,n===2?1.956:.547,n===2?1.627:1.078)
    b.used=0
   }
   b.charge=b.used
   break
  case 48:
   if(n>=4)break
   if(b.chess){
    b.charge=clamp(b.age/b.chess.closing)
    if(b.age>=n*b.chess.closing/3)answer(r,n===3?'合围':'落子',n===3?6:2,n===3?.886:0,1.307)
    break
   }
   b.march+=dx
   if(b.march>=60){b.march-=60;dropStone(r,a,b)}
   b.charge=b.march/60
   break
  case 49:
   if(n>=3)break
   const rhythm=speed>150&&(n===1?turning:!turning)&&!a.air
   b.charge=clamp(b.charge+dt*(rhythm?2.038:1.21))
   if(b.charge===1){
    b.charge=0
    answer(r,n===2?'九环齐解':'解扣',n===2?16:5,n===2?1.981:.467,n===2?1.671:.987)
   }
   break
  case 50:
   if(n>=2)break
   // A second, larger impression is earned by landing after a cast.
   if(land||!n&&b.age>=.308&&!a.air){
    spread(r,a,land?1.22:1.042)
    answer(r,land?'朱印':'钤印',9,land?1.56:1.079,1.438,land?2-n:1)
   }
   break
  case 51:{
   if(n<4&&b.age>=n*.182){
    answer(r,['长','风','万','里'][n],5,n===3?1.337:0,1.313)
    if(n===3)b.stamp=b.age
   }
   if(b.count===4&&b.j<4&&b.age>=b.stamp){
    spread(r,a,1,[-1,.217,1,-.267][b.j],b.j++)
    b.stamp=b.age+.124
   }
   break
  }
  case 52:
   if(n>=3)break
   b.tally+=picked*11+dt*7.17
   if(a.driftTime||a.air)b.tally+=Math.max(0,a.nitro-b.ledger+burn-picked*11)
   if(b.tally>=10&&b.age>=b.stamp){
    b.tally-=10;b.stamp=b.age+.51;spread(r,a,1,0,n+1);answer(r,'进位',3,.561,1.146)
   }
   b.charge=clamp(b.tally/10)
   break
  case 53:
   if(n===2)break
   if(turning)b.side0=u||Math.sign(road.curve||a.steer||1)
   b.charge=clamp(b.charge+dt*(n?.881:3.523))
   if(b.charge===1){
    const side=b.side0||Math.sign(a.lockX-a.x||1)
    spread(r,a,turning?1.297:1.033,side)
    answer(r,'出锋',9,1.184,1.326)
    b.charge=0;b.side0=-side
   }
   break
  case 54:{
   if(n===2)break
   // The beam, not the chassis, oscillates across its balance point.
   const span=n?2.877:.659
   const u=clamp((b.age-b.stamp)/span)
   b.heave=b.side0*Math.sin(u*Math.PI)
   b.charge=u
   if(u===1){
    mend(a,.186);a.shielded=3.324;b.hangUntil=b.age+3.324
    answer(r,'平衡',12,.933,1.425)
    b.heave=0;b.side0=-b.side0;b.stamp=b.age
   }
   break
  }
  case 55:{
   if(n)break
   const rim=d>0?road.rightEdge-d:road.left+d
   b.march+=Math.max(dx,dt*35)*(rim>1.64&&rim<4.916&&stable?1.384:1)
   b.charge=clamp(b.march/45)
   if(b.charge===1){
    a.veil=2.079;a.secondary=Math.max(0,a.secondary-6.7)
    answer(r,'穿隙',15,1.514,1.624)
   }
   break
  }
  case 56:
   if(b.fired)break
   if(n<3){
    b.charge=clamp(b.charge+dt*(a.driftTime?2.11:1.19))
    if(b.charge===1){
     spread(r,a,1.067,a.slideDir,n);answer(r,'狐影',4)
     b.charge=0;b.stamp=b.age
    }
   }else if(drift||b.age-b.stamp>=.623){
    b.fired=true;answer(r,'九尾',9,1.941,1.783,0)
   }
   break
  case 57:
   if(!b.fired&&n&&(instant||b.age>=5.538)){
    b.stored=n;b.fired=true;answer(r,'卸甲',n*4,n*.617,1.031+.206*n,-n)
   }
   break
  case 58:
   if(n<5&&b.age>=n+.254){
    mend(a,.131)
    if(n===4)a.shielded=4.23
    answer(r,'补天',a.nitro<40?15:2)
   }
   break
  case 59:
   if(n>=3)break
   b.charge=clamp(b.charge+dt*(u===b.side0?1.491:.956))
   if(b.charge===1){
    answer(r,'辨方',8,n===2?1.817:.521,n===2?1.68:1.147)
    b.charge=0;direct(r,a,b)
   }
   break
  case 60:
   if(n)break
   if(!stable)b.march=0
   else b.march+=dx
   let overtook=false
   for(let k of r.actors)if((b.flags&(1<<k.slot))&&a.s>k.s+1&&!k.done&&!k.out)overtook=true
   b.charge=clamp(b.march/240)
   if(overtook||b.charge===1||b.age>5.197){
    a.veil=0;answer(r,'破雾',16,2.576,2.147)
   }
   break
  case 61:
   if(n)break
   b.charge=clamp(b.charge+dt*(b.ready||a.hit||a.v+3.77<b.peak?4.313:1.393))
   if(b.charge===1){
    mend(a,.211)
    answer(r,'回春',17,b.ready?2.431:1.947,b.ready?1.84:1.516)
   }
   break
  case 62:
   if(n===3)break
   if(n===0)sight(r,a)
   if(instant&&n===0)b.launch=Math.min(b.launch,b.age)
   b.charge=clamp(b.age/b.launch)
   if(b.age>=b.launch+.326*n){
    b.locked=true
    let draw=.783+.293*smooth(b.launch,.19,1.128)
    spread(r,a,[.965,1,1.129][n]*draw,0,n)
    answer(r,['起剑','追风','归宗'][n],3)
   }
   break
  case 63:
   if(b.fired)break
   if(n<2){
    const flag=n?3-b.flags:turning?1:2
    b.heave=clamp(b.heave+dt*(n?1.432:4.8))
    if(b.heave===1){
     b.flags|=flag;b.heave=0;b.stamp=b.age;answer(r,flag===1?'采辛':'采甘',6)
    }
   }else if(instant||b.age-b.stamp>.306)blend(r,a,b)
   break
 }
 if(id===42&&land&&b.ready){answer(r,'云开',15,1.864,1.632);b.ready=false}
 b.prev=a.travel;b.road=a.route;b.dist=a.driftDist;b.ledger=a.nitro
 b.swept=s.drifts;b.inks=s.drops;b.prior=s.hits;b.gas=a.gas
}
