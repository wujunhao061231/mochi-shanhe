// 《墨驰山河》驾驶调校。改这里后重新打包 HTML。
// 时间用秒，速度基准用 km/h，角度用度，推力用 m/s²，阻尼用 1/s。
// 每帧的车头、行进向量与视觉模型各自更新。
export const ROAD=Object.freeze({baseSpeed:1.285,output:1.24,extraSpeed:11.65,cornerRelief:.12}) // 原有车型差异上统一提高全车基础极速
// 所有转向倍率都作用于驾驶输入，不向赛道中心施力。角度用度、时间用秒。
// ROAD.baseSpeed 统一调整各车极速，ROAD.output 调整马力。
// 试车场仅对单车示范赛道生效。过弯期间投给前进方向的氮气推力
// 随后轮侧滑渐退，回正后立刻恢复。墨桥只消耗一部分横向抓地。
export const COURSE_TEST=Object.freeze({speed:1,slideThrust:.68,cutScrub:.64,rollIn:72,
 // 整圈长漂，只有保持同侧转向且未擦栏时才减轻滑动损失。
 spiralLoss:.64,spiralBank:.30})
export const STEER=Object.freeze({
 sensitivity:1, rampSlow:7.16,rampFast:17.097,recenter:28.72,
 reversalWindow:.54,settle:.397,opposition:9.49,slow:.865,fast:8.847,
 trim:.474,trimStart:-2.38,trimEnd:.81,extraDrag:2.887,
 response:17.6,yawResponse:15.5,limit:1.81,
 steerForce:101,steady:2.98,coast:4.65,brakeForce:26.2
})
export const DRIFT=Object.freeze({
 minKmh:44,turnThreshold:.095,counterThreshold:.29,
 entryTime:.19,entryDamping:19.2,holdDamping:12.1,
 releaseDamping:17.36,exitDamping:21.5,returnTime:.218,retakeAt:.105,retakeFull:.246,
 counterDamping:29.2,transferDelay:.157,bendTransfer:.118,
 maxSlipDeg:21.4,holdAngle:15.7,looseAngle:10.4,entryAngle:18.6,
 modelMinDeg:15,modelMaxDeg:26.2,modelRollDeg:1.46,modelDamping:13.61,
 // 进入圆弧时先切入，随后只改变航向。定圆不设置横坐标。
 yawLow:2.238,yawHigh:1.645,lowSpeed:26,highSpeed:72,arcDamping:17.5,
 opening:3.94,wideOpening:22,pointTime:.44,holdTime:1.256,
 trackRate:7.7,angleLag:3.68,freeRate:.258,freeDamping:3.412,
 angleLimit:52,entryLoss:6.24,holdLoss:8.12,angleLoss:3.4,longLoss:2.94,
 brakeOnly:5.624,brakeMemory:.251,brakeMax:.317,brakeCurve:1.38,brakeSpan:.536,
 brakeLoss:11.6,lineMinMs:61,lineMinDeg:5.2,
 floatMin:.039,floatMax:.229,floatDeg:24,floatMemory:.237,
 floatSlip:8.23,floatArc:.54,floatDrag:.374,powerGain:1.198,powerArc:.932,
 inkPerSecond:89.4,inkAngleDeg:10.8,bendLoad:8,bendBudget:100,resetArc:.28,
 // 短点转向换道不白送小喷，真正定圆后松开即可。反打超级小喷门槛严格大于 1.1 秒。
 exitMin:.25,exitAngleDeg:3.25,exitRate:1.32,exitWindow:.58,linkWindow:.52,
 exitSeconds:.6,exitMultiplier:1.063,exitAcceleration:13.2,
 superAfter:1.1,superSeconds:.94,superMultiplier:1.117,superAcceleration:19.7,
 superWindow:.95,landingSeconds:.58
})
// E、Z 与氮气读同一笔墨量。冷却、按键边沿与墨量均满足才扣一次。
export const INK=Object.freeze({primary:18,secondary:10,start:56})

// 护栏按撞向墙面的速度分级，与沿路速度、主动刹车和车车接触分开。
export const SCRAPE=Object.freeze({
 grace:.72,peak:1.55,drag:5.3,relief:1.32,release:.126,shoulder:.38,
 hardNormal:14,fullNormal:31,minLoss:.004,loss:.102,stun:.106,
 glideLoss:.013,glideHeadOn:.225,splitLoss:.026,pressStart:.055,pressFull:.59
})

// 弯心掠燕。第一笔之后可以直接松手借势，也可以继续走到第二笔回气。
export const SWIFT=Object.freeze({
 minSlide:.222,minSpeed:15,minSlip:.163,firstWidth:12.6,firstRadius:2.663,
 secondWidth:10.3,secondRadius:2.684,life:3.041,extra:16,
 exitSeconds:.823,exitForce:14.83
})

// 采用固定两档，按下时扣掉整槽。之后积攒的氮气进下一槽。
// 一档持续时间 = 50 / normalBurn，二档 = 100 / fullBurn。
export const NITRO=Object.freeze({
 half:50,capacity:100,normalBurn:25,fullBurn:25,
 normalSpeed:1.143,          // 以该车基础极速为准
 fullOverNormal:1.12,        // 大满极速在小满基础上再提高 12%
 normalAcceleration:15.2,
 fullAcceleration:15.2,
 launchExtra:15.8,          // 大满初段另加的推力，按平滑曲线衰减
 launchTime:.35,
 splashSpeed:1.048,splashForce:8.12,splashKick:.58,
 dryCue:.21                  // 蓄气不足时表盘的回馈时长
})
export const LENS=Object.freeze({
 // 以 16:9 的视场为基准，宽窗口仍可以多看两侧，同时减轻边缘透视和车身缩小。
 wideStart:16/9,widePower:.54,wideMax:1.225,followLift:.228,
 speedFov:5.45,jetFov:4.35,jetTime:.168,
 miniFov:1.52,superFov:2.7,splashFov:2.12,miniAttack:.091,miniFade:.275,
 driftOrbit:4.16,driftSwing:.45,driftLag:.122,driftFollow:.63,
 slideFov:2.86,slideIn:.147,slideOut:.291,exitPush:1.614,wingPush:2.478,
 fullFov:1.63,               // 大满的额外视角增量，度
 fullAttack:.102,fullHold:.074,fullRelease:.302,
 // 横向缓跟只在车尾已侧滑时生效。机位和注视点平移相同距离，地平线不随方向键扭动。
 slideGap:.65,slideSpeed:9.65,followIn:.083,followOut:.141,
 cabinScale:.49,fullShake:.27,normalShake:.081,
 fullPush:3.32,normalPush:1.659,
 inkTime:.516,cinnabarTime:.588
})
export const PAD=Object.freeze({deadZone:.146,fullStick:.97,trigger:.143})
export const radians=degrees=>degrees*Math.PI/180

// 回锋 · 键盘和摇杆共用。速度 m/s、角度 °、时间 s、半径 m。
// fullRadius 只看速度与转向输入，不取赛道半径。开阔地也能转满整圆。
export const FREE=Object.freeze({
 // 普通转向按车速连续限幅。第一层是车轮显示和手刹，普通走线只经过一次角速度阻尼。
 wheelResponse:17.6,unwind:29,wallTurn:1.63,crawlRate:.94,gripRate:.672,steerRamp:.202,tipIn:.54,
 steerIn:20.5,steerOff:48,steerAcross:39,steerBrake:1.10,
 slideRate:.608,slideBlend:22,rollBlend:41,releaseFade:.16,relaxRate:16,transferTime:.066,
 fullRadius:61.6,baseSpeed:57,speedSlope:.28,radiusBand:7,outerSlope:.02,coastLock:.31,slip:66,loose:25,
 // 设定每调高一度，满舵漂移半径缩短 radiusPerDegree 米。回正、倒车、抓地转向不读此项。
 minSetting:55,maxSetting:78,radiusPerDegree:.25,maxSlip:81,entryTime:.258,
 // 起漂响应只增加第一次切入。低速掉头与反打换向沿用原来较慢的侧滑建立过程。
 lowSlip:47,transitionStart:18,transitionEnd:37,baseEntry:7.7,
 // 按实际转过的弧度逐步增加侧滑。只统计玩家打舵产生的角速度，碰撞、道路方向不计入。
 firstLoad:.72,arcStart:5,arcFull:38,retainSlip:.74,retakeResponse:32,
 // 摆尾独立积分。目标角由舵量决定，角速度有上限，保持手刹微调也要经过惯性过渡。
 // 各速度上限用度/秒，角度增益、角速度响应使用 1/秒。调整这些数值不改变普通方向盘。
 angleGain:10.9,slipResponse:12.1,
 tipDegPerSec:156,softTap:.06,swingTime:.20,
 slipDegPerSec:187,coastDegPerSec:196,releaseGain:17.5,releaseResponse:21,
 exitDegPerSec:222,counterDegPerSec:270,counterResponse:26,
 // 入漂的同向双点只生效一次。短暂增大实际路径曲率，放开打舵时卸力，不能叠加点刹。
 flickTap:.175,flickPause:.158,flickBegin:.025,flickHold:.40,flickGain:.41,flickAngle:6,
 // 满舵反打时，速度方向先换向，车尾随后连续过零。保留小角度修正的原有阻尼。
 switchRate:25,switchSpeed:312,highStart:62,highFull:86,highGrip:1.16,
 // 松开和反打都要先承接车尾惯性，回收阻尼在前几帧逐步建立。走线仍从输入当帧响应。
 releaseStart:7.65,releaseRamp:.097,
 driftStart:11.5,holdRate:13.4,reverseRate:19.4,lean:1.84,body:3.3,
 // turnAttack 是起漂曲率倍率。收油初段用 coastBite，持续收油后渐变到 coastGrip。
 // coastSlip 以度计，coastRise / coastFall 控制按下及松开收油键的响应。
 turnAttack:1.122,coastGrip:1.225,coastBite:1.56,coastSlip:6.4,coastRise:22,coastFall:10,
 coastTime:.38,coastRoll:.39,coastLoad:.53,coastEntry:18,trailRadius:2.5,
 // 前进制动漂移。小幅摇杆仍可轻修方向，入弯时前轴先吃力，再平稳衰减。
 // 深刹发卡。组合按键先建立载荷，再缩短半径。弯心松刹即可随时放开半径。
 pinDelay:.065,pinBuild:.215,pinRadius:13.55,pinRate:3.25,pinBite:21,pinFloor:38,
 pinRelease:1.47,pinMinBrake:6,pinMaxBrake:65,
 pinEase:.83,pinSettle:1.18,pinCarry:.49,
 brakeTurn:.32,brakeBite:1.36,brakeGrip:1.19,brakeShare:.68,
 brakingTuck:1.21,regrip:20,turnOut:21,apexLoss:.56,
 parkingLock:.51,handLock:.86,handMin:4.1,pivotSpeed:8.76,pivotFade:9.5,pivotMax:16.6,
 // 跟车预判只计算一次，单位秒。切换漂移侧时保留短时镜距，横移另行缓动。
 cameraLag:.077,driftLag:.139,preview:.124,previewLag:.061,swing:.224,
 cameraIn:.104,cameraOut:.176,cameraHold:.095,panLag:.129
})
