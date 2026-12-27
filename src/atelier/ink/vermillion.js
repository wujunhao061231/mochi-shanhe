import {wheelwork} from './studio.js'
import {TAU,PI} from '../../util.js'
const {sin,cos}=Math

// Three curved quills from the vermilion bird's wing make up the
// contact mark. Each ends with a split flame and two cinders.
function fireWheel({front,vane,thread,scroll,droplet,less},p){
 let {ink:I,dark:D,mid:M,pure:C,light:L,white:W,gold:G,spot:A}=p
 const n=front?3:4
 for(let i=0;i<n;i++){
  let t=i/n*TAU+(front?.133:.617),step=TAU/n
  let path=(pts)=>pts.map(([a,...q])=>[a*step,...q])
  const shape=path([[0,.971,.009,.014],[.167,.904,.022,.086],[.399,.798,.028,.172],[.668,.773,.033,.179],[.934,.894,.014,.074],[1.18,.97,.002,.006]])
  vane(t,shape,I,i%2?C:M,{edge:G,depth:.039,mode:15})
  vane(t,path([[.035,.976,.031,.004],[.39,.908,.041,.054],[.87,.932,.064,.031],[1.237,.97,.042,.003]]),C,G,{depth:.026,mode:22})
  vane(t,path([[.041,.911,.046,.004],[.296,.802,.076,.093],[.587,.612,.071,.166],[.783,.514,.061,.074],[.967,.56,.061,.039],[1.129,.47,.076,.002]]),M,C,{depth:.037,mode:15,edge:G})
  scroll(t,38,path([[.013,.924,.047,.003],[.394,.731,.098,.026],[.661,.628,.111,.033],[.97,.761,.093,.011],[1.253,.871,.047,.002]]),G,{mode:5,shade:W})
  scroll(t,31,path([[.42,.692,.056,.009],[.743,.412,.023,.031],[.891,.431,.023,.054],[.937,.498,.054,.011]]),C,{shade:G})
  if(!less){
   for(let j=0;j<4;j++){
    let off=j*.052
    scroll(t,18,path([[.281+off,.77-off,.071,.009],[.437+off,.651-off*.51,.104,.011],[.694+off,.533-off*.42,.115,.003]]),j%2?L:G)
   }
  }
  droplet(t+.519*step,.774,.096,.028,L,.022)
  droplet(t+.951*step,.324,.044,.027,G)
  droplet(t+1.024*step,.29,.046,.011,A)
 }
}
export const phoenix=wheelwork('241523 521c29 9b1925 e52e24 ffa13a fff1ce ecc064 535361',fireWheel,{kind:'fire',x:.583,y:.696,z:2.168,size:.901},'wing',[0.999,1.052,1.051])
