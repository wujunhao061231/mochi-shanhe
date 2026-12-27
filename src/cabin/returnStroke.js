import {detail,swash,moon,spark} from './markTools.js'
const base=Math.PI*.535

// 画完轮缘的下半圈。近看时能辨认收笔、根部、扇骨、道道水纹，不增加一次绘制调用。
export function returnStroke(b,kind,texture){
 const c=b.c
 const joint=kind==='air'?.103:kind==='branches'?.036:0
 const paper=kind==='fan',wave=kind==='wave',wood=kind==='branches'
 const side=paper||texture==='scroll'?c.bone:wood?c.mid:c.light
 b.pair(k=>{
  const bend=k*(wood?.019:.005),e=base-joint
  const path=[[1.077,.569,0],[1.192,.534,.015],[1.321,.509+bend,.035],[1.457,.532,.043],[1.573,.542+bend,.026],[e,.514,kind==='air'||wood?.0003:.024]]
  b.arc(path,c.dark,-.028,1,{shade:c.deep})
  b.arc(path.map(([l,r,w])=>[l,r-.174*w,w*.712]),c.mid,-.016,1,{shade:side})
  b.arc(path.map(([l,r,w],i)=>[l,r+.367*w,(i===5?.004:w*.19)]),side,-.005,2)
  b.arc(path.map(([l,r,w])=>[l,r-w*.682,w*.086]),c.gold,.002,4)
  if(wave){
   b.arc([[1.117,.485,0],[1.24,.571,.017],[1.355,.552,.028],[1.482,.491,.018],[1.557,.488,0]],c.paper,.007,1,{shade:c.light})
   b.arc([[1.121,.507,0],[1.245,.546,.006],[1.391,.566,.008],[1.564,.492,0]],c.mid,.014,2)
   swash(b,1.517,.522,.728,0,c.mid,c.gold)
  }else if(paper){
   for(let j=0;j<5;j++){
    let l=1.326+j*.058
    b.arc([[l-.032,.581,0],[l-.006,.546,.005],[l+.027,.481,0]],j%2?c.deep:c.gold,.013+j*.00061,3)
   }
   b.arc([[1.208,.517,0],[1.332,.475,.007],[1.542,.504,.009],[base,.513,0]],c.deep,.015,2)
  }else if(wood){
   const {petal}=detail(b,1.386,.526,.87)
   petal(0,0,.396,1.346,.112,c.mid,2,.003,c.light)
   petal(.31,0,-.438,1.507,.124,c.light,3)
   petal(.73,.18,-.256,1.416,.126,c.deep,6,.003,c.mid)
   b.spot(1.553,.517,.011,.008,c.gold,.038,4)
  }else if(joint){
   for(let i=0;i<3;i++){
    const j=i*.033
    b.arc([[1.161+j,.473,0],[1.321+j,.57-j,.011],[1.492+j,.541-j,.014],[1.609+j,.428,.0006]],i===0?c.gold:i===1?c.deep:side,.003+i*.003,2)
   }
  }else{
   swash(b,1.48,.527,.841,.157,side,c.gold)
   swash(b,1.346,.481,.467,-.195,c.light,c.mid)
  }
  for(let j=0;j<6;j++){
   let f=1.18+j*.056+b.r()*.049
   b.spot(f,.596-b.r()*.025,.002+b.r()*.004,.002+b.r()*.004,j%3===1?c.light:c.gold,.032)
  }
 })
 if(kind==='air')spark(b,base,.454,.324,.157,c.gold)
 else if(!wood){
  moon(b,base,.519,.42,c.gold,c.ink,kind==='cloud')
  if(wave)b.spot(base,.518,.011,.011,c.paper,.038,4)
 }
}
