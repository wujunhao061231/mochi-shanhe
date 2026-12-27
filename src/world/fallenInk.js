// Silicate glints on the steeper surfaces, a ground wash in pine green,
// copper and madder below the crowns. World scales match the stone models.
export function dryMoss(m){
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 w=siteXYZ;
   vec3 N=normalize(cross(dFdx(w),dFdy(w)));
   vec2 y=vec2(w.x+.614*w.z+.031*w.y,w.y+.074*w.z);
   vec2 z=vec2(w.z-.664*w.x+.027*w.y,w.y+.056*w.x);
   float umber=texture2D(map,w.xz*.026).r;
   float grain=texture2D(map,w.xz*.117+.027*umber).g;
   float dust=texture2D(map,w.xz*.481+.034*grain).r;
   float vein=texture2D(map,y*vec2(.022,.018)).r;
   float gully=texture2D(map,z*vec2(.019,.018)).g;
   float v=mix(vein,gully,smoothstep(.211,.881,abs(dot(N.xz,vec2(.839,.547)))));
   float grit=texture2D(map,y*vec2(.143,.051)+v*.028).r;
   float split=texture2D(map,z*vec2(.291,.139)).g;
   float wet=.69*v+.162*grit+.148*split;
   vec3 cold=vec3(.037,.022,.029),silt=vec3(.57,.368,.239);
   vec3 marble=mix(cold,silt,smoothstep(.127,.774,wet+.081*grain));
   marble*=.787+.314*wet+.32*split;
   float blade=smoothstep(.18,.73,.4*umber+.311*grain+.29*dust);
   vec3 earth=mix(vec3(.072,.036,.026),vec3(.462,.247,.079),blade);
   vec3 sage=mix(vec3(.023,.051,.024),vec3(.173,.216,.074),blade);
   float mantle=smoothstep(.223,.689,.662*grit+.338*umber+.138*sin(w.z*.087+.076*w.x));
   vec3 coat=mix(sage,earth,mantle);
   float speck=smoothstep(.78,.938,dust+.175*grain);
   coat=mix(coat,vec3(.671,.157,.023),speck*.74);
   coat*=.644+.52*grain+.494*dust;
   vec3 floorWash=mix(marble,coat,smoothstep(.613,.978,abs(N.y)+.247*grit));
   diffuseColor.rgb=mix(diffuseColor.rgb,floorWash,.941);
  `)
 }
 m.customProgramCacheKey=()=>'autumnal-ground'
}
