// Coordinates in this file are metres. Locate the closest wheel after
// brush animation, heave and body pitch. The banked wheel centres live
// in a separate, rigid frame so neither a long bonnet nor a short deck
// can stretch the tyre envelope.
export const hubSpace=`
 uniform vec4 rimPair; // front and rear radii, depth, detached flag
 uniform vec4 rimSize; // chassis scale X, Z, track half-width, radius
 uniform vec4 suspension; // sin roll, cos roll, heave, axle midpoint
 uniform vec4 steering; // left and right cos/sin of steering angles
 uniform vec3 rocker; // sin pitch, cos pitch, wheelbase/2
 varying vec3 sprung;
 vec2 rackAt(vec3 q){
   return q.z>=suspension.w?vec2(1.,0.):q.x<0.?steering.xy:steering.zw;
 }
 float localRadius(vec3 q){return rimPair.w>.5?(q.z<suspension.w?rimPair.x:rimPair.y):rimSize.w;}
 vec3 toWheel(vec3 q,vec2 rack){
   float s=q.x<0.?-1.:1.;
   float h=dot(q.xy,suspension.xy)-localRadius(q);
   float x=(q.x-s*rimSize.z-h*suspension.x)/suspension.y;
   float z=q.z-suspension.w+(q.z<suspension.w?rocker.z:-rocker.z);
   return vec3(s*(rack.x*x+rack.y*z),h,rack.x*z-rack.y*x);
 }
`
export const fitBody=`
 vec3 loadFrame(vec3 p){
   return vec3(p.x*rimSize.x,p.y*rocker.y-p.z*rocker.x+suspension.z,
     rimSize.y*(p.y*rocker.x+p.z*rocker.y));
 }
 vec3 unloadFrame(vec3 p){
   p.y-=suspension.z;
   p.z/=rimSize.y;
   return vec3(p.x/rimSize.x,p.y*rocker.y+p.z*rocker.x,p.z*rocker.y-p.y*rocker.x);
 }
 // Ease the loose end of a brushstroke around the shoulder before it
 // reaches the wheel. The hidden return of each fender tucks inwards.
 void tailor(inout vec3 p, float piece){
   sprung=vec3(0.);
   if(piece<-.5)return;
   vec3 q=loadFrame(p);
   float h=dot(suspension.xy,q.xy);
   if(h<.142){
     float soft=1.-max(0.,h)/.142;
     q.y+=(max(0.,-h)+.038*soft*soft)/suspension.y;
   }
   if(h<1.112 && abs(q.x)>.38 && abs(q.z-suspension.w)>.54){
     vec2 rack=rackAt(q);
     vec3 v=toWheel(q,rack);
     float m=localRadius(q)/.377;
     float radius=length(v.yz);
     float radial=localRadius(q)+.041-radius;
     float side=v.x-.0125*m;
     float axial=.149*m+.021-abs(side);
     if(radial>0. && axial>0.){
       float s=q.x<0.?-1.:1.;
       // Keep a smooth field through the midplane. Choosing the nearer
       // side of the cylinder independently tore triangles across it.
       float fade=smoothstep(0.,.08,axial)*smoothstep(0.,.070,radial);
       float outW=side*inversesqrt(.0036+side*side);
       float a=smoothstep(.11,.337,radius);
       vec2 arc=v.yz*(fade*(.017+.031*a)*a/max(.038,radius));
       float dx=.038*outW*s*fade*(1.-.63*a);
       float x=dx*rack.x-arc.y*rack.y;
       q+=vec3(x*suspension.y+arc.x*suspension.x,
               arc.x*suspension.y-x*suspension.x,
               arc.y*rack.x+dx*rack.y);
     }
   }
   float y=dot(q.xy,suspension.xy);
   if(y<.024)q.y+=(.024-y)/suspension.y;
   p=unloadFrame(q);
   sprung=q;
 }
`
export const wellCut=`
 // A swept clearance for the portions of long triangles between the
 // fitted vertices. Keep the umber edge in the same pass as the body.
 float clearance(){
   if(abs(sprung.x)<.359||abs(sprung.z-suspension.w)<.458||sprung.y>1.253)return 1.;
   vec3 v=toWheel(sprung,rackAt(sprung));
   if(rimPair.w>.5){
     // Only the inner edge of a fender is pared back. The wheel's
     // eye stays empty even in a full lock, rolled and pitched turn.
     float radius=localRadius(sprung);
     return max(abs(v.x)-rimPair.z-.028,length(v.yz)-radius-.033);
   }
   float m=rimSize.w/.377;
   float side=abs(v.x-.0125*m)-.147*m-.007;
   float radial=length(v.yz)-rimSize.w-.011;
   return max(side,radial);
 }
`
