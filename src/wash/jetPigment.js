// 两档只染当前车的推进笔迹，轮下的墨痕和原车彩纹保持独立。
// 颜色在现有尾流材质中混合，沿布纹纵向破笔，无额外全屏通道。
export const jetPigment=`
 void dyeJet(inout vec3 pigment,inout float opacity,float tier,vec2 uv,float tick,sampler2D paper){
  if(tier<.5)return;
  vec2 q=vec2(.379*uv.x-.783*tick,.493*uv.y);
  vec4 fibre=texture2D(paper,q+vec2(.13,.56));
  vec4 tooth=texture2D(paper,vec2(q.x*.77+fibre.x*.072,4.714*q.y+.127*fibre.y));
  float tone=dot(pigment,vec3(.28,.51,.21));
  float flow=uv.y+.213*(fibre.x-.45)+.046*(tooth.y-.56);
  float cut=smoothstep(.327,.678,.617*tooth.b+.383*fibre.a+.111*(.81-abs(flow)));
  float glint=1.-smoothstep(.023,.176,abs(flow+.16+.143*fibre.r));
  float white=smoothstep(.703,.979,tone+.085*tooth.r);
  if(tier<1.5){
   vec3 brush=mix(vec3(.117,.243,.279),vec3(.917,.983,.931),smoothstep(.111,.714,tone+.123*fibre.b));
   brush=mix(brush,vec3(1.,1.,.976),.53*glint+.37*white);
   pigment=mix(pigment,brush,.74);
   opacity*=.436+.484*cut+.049*glint;
  }else{
   vec3 red=mix(vec3(.347,.041,.067),vec3(.977,.252,.129),smoothstep(.099,.657,tone+.184*cut));
   red=mix(red,vec3(1.,.658,.318),.34*glint+.21*white);
   red=mix(red,vec3(1.,.971,.786),.713*white*cut);
   pigment=mix(pigment,red,.896);
   opacity*=.673+.341*cut;
  }
 }
`
