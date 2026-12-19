import{W as u,S as g,O as w,C as x,V as b,b as y,B as z,c as M,a as V,M as C}from"./three.module-BSxqajow.js";const S=[[-4.34,-.94,-.25],[-3.14,-1.34,1.05],[-.4,-.04,1.48],[2.8,1.01,1.08],[4.97,1.28,.36],[5.9,.15,-.82],[4.38,-1.25,-1.73],[1.38,-1.4,-1.81],[-1.2,-.42,-.95],[-2.12,1.22,.15],[-1.03,2.38,.68],[.63,1.93,.33],[1.79,.39,-.78],[1.99,-1.73,.25],[.81,-2.68,1.34],[-.92,-1.96,1.17],[-2.57,.24,-1.58],[-4.16,.27,-1.23]],k=`
attribute vec3 along;
varying vec3 normalV;
varying vec3 tangentV;
varying vec3 pos;
varying vec2 coords;
void main(){
 normalV=normalMatrix*normal;
 tangentV=normalMatrix*along;
 pos=(modelViewMatrix*vec4(position,1.)).xyz;
 coords=uv;
 gl_Position=projectionMatrix*vec4(pos,1.);
}`,A=`
varying vec3 normalV;
varying vec3 tangentV;
varying vec3 pos;
varying vec2 coords;
uniform float phase;
uniform vec2 tilt;
const float tau = 6.283185307;
float beam(float x,float w){float k=x/w;return exp(-k*k);}
void main(){
 vec3 normal=normalize(normalV);
 vec3 tangent=normalize(tangentV);
 vec3 side=normalize(cross(tangent,normal));
 float a=tau*(coords.y*42.+coords.x*3.)+.48*sin(phase+coords.x*tau);
 float d=sin(a);
 float lip=pow(.5+.5*cos(a),8.);
 float aa=1.-smoothstep(.7,2.85,fwidth(a));
 vec3 n=normalize(normal+side*(.06*d+.24*lip*d)*aa);
 vec3 eye=normalize(vec3(-.11*pos.x,-.11*pos.y,8.));
 vec3 r=reflect(-eye,n);
 float wave=sin(phase+1.55*r.x+1.1*coords.x*tau);
 float t=.85*r.y+.34*r.x+.27*r.z+.13*wave+.06*tilt.y;
 float h=.9*r.x-.35*r.y-.18*r.z+.21*sin(phase+coords.x*tau*2.)+.08*tilt.x;
 vec3 cold=vec3(.3,.67,1.22),violet=vec3(.79,.32,1.12),ice=vec3(.84,.87,1.);
 vec3 light=mix(cold,violet,.5+.5*sin(4.*h+.53+phase));
 float L=.29+beam(t-.63,.076)*1.35+beam(t-.44,.018)*1.05+beam(t+.39,.2)*.47+beam(t+.09,.032)*.84+beam(t+.76,.039);
 L*=.48+.32*sin(10.*t-1.5*h)+.36;
 vec3 c=ice*L*(.56+.26*cos(6.*h+phase))+.13*light;
 c+=light*(.55*beam(h+.53,.23)+1.04*beam(t-.27,.14)+.83*beam(h-.75,.13));
 c+=ice*(1.14*beam(h-.38,.06)+.49*beam(h+.62,.035)+1.26*beam(t+.53,.047));
 c*=.83+.17*cos(t*18.+h*4.);
 c+=light*beam(h-.94*sin(phase*2.+.2),.061)*.62;
 c*=mix(1.,.82+.18*sin(a)-.54*lip,aa);
 c+=aa*ice*(.355*pow(.5+.5*cos(a-1.25),32.)+.16*pow(.5+.5*cos(a+1.),35.));
 float rim=pow(1.-max(0.,dot(eye,normal)),3.);
 c+=ice*rim*.93;
 c*=.56+.57*smoothstep(-12.6,-9.3,pos.z);
 c=pow(max(c,vec3(.0)),vec3(1.1));
 gl_FragColor=vec4(c,1.);
}`;function P(p){const n=new u({canvas:p,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.setClearColor(197641);const l=new g,t=new w(-6.6,6.6,2,-2,.1,35);t.position.z=11;const h=new x(S.map(a=>new b(...a)),!0),r=new y(h,480,.956,100,!0),m=new Float32Array(r.attributes.position.count*3);r.tangents.forEach((a,o)=>{for(let e=0;e<=100;e++)a.toArray(m,(o*101+e)*3)}),r.setAttribute("along",new z(m,3));const c={phase:{value:0},tilt:{value:new M}},v=new V({vertexShader:k,fragmentShader:A,uniforms:c}),i=new C(r,v);l.add(i);function f(a,o){const e=a/o,s=e>=2.4?13.2:e>=1.8?12.6:8.7;t.left=-s/2,t.right=s/2,t.top=s/e/2,t.bottom=-t.top,i.position.x=e>=1.8?s*(e>=2.7?.246:.27):0,t.updateProjectionMatrix(),n.setSize(a,o,!1)}function d(a,o=0,e=0){c.phase.value=a,c.tilt.value.set(o,e),i.rotation.set(.07+.17*Math.sin(a)+e*.082,.035+.14*Math.cos(a)+o*.084,.028+.082*Math.sin(a-.76)+o*.034),i.position.y=.105*Math.cos(a)+e*.065,n.render(l,t)}return{resize:f,draw:d,dispose(){r.dispose(),v.dispose(),n.dispose()}}}export{P as makeScene};
