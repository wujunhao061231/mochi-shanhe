// 只在进出赛场、切换画质和调整窗口时计算，不让画面在行车途中反复变清、变糊。
// 车库、观车、导航及 HUD 文字各自保留原分辨率。手动选「精细」可以解除场景上限。
export const racePixels=[1440000,2073600,Infinity]
export function displayRatio(quality,display){
 return Math.min(display,[1,1.6,2.25][quality])
}
export function racingRatio(w,h,quality,ratio,track){
 // 天门跃起后可以同时望见上下两重山道，留出六车同场画出技能和影子的余量。
 const ceiling=track===7&&quality===1?1658880:racePixels[quality]
 return Math.min(ratio,Math.sqrt(ceiling/Math.max(1,w*h)))
}
