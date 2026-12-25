import{r as u,j as o}from"./index-CH8-fcKj.js";import{W as b,S as w,P as z,a as j,M,T as P}from"./three.module-BSxqajow.js";const S=`varying vec3 n;varying vec3 p;varying vec2 st;
void main(){n=normalMatrix*normal;st=uv;p=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(p,1.);}`,F=`varying vec3 n;varying vec3 p;varying vec2 st;
uniform float count; uniform float tone;uniform float time;
float beam(float r,float w){return exp(-r*r/w);}
void main(){
 float a=st.y*count*6.283185;
 float ridge=pow(.5+.5*cos(a),18.);
 vec3 side=normalize(cross(normalize(n),normalize(dFdx(p)*dFdy(st.y)-dFdy(p)*dFdx(st.y))));
 vec3 norm=normalize(n+.105*sin(a)*side+.38*ridge*sin(a)*side);
 vec3 ref=reflect(normalize(p),norm);
 float t=ref.y+.4*ref.x+.2*sin(ref.z*6.+time);
 vec3 tint=mix(vec3(.65,.27,1.),vec3(.12,.54,1.),.5+.5*sin(ref.x*5.+tone+time));
 tint=mix(tint,tint.brg,clamp(tone/5.,0.,1.));
 float b=.08+beam(t-.55,.018)+beam(t+.95,.004)+.63*beam(t+.52,.09)+beam(t+.05,.0008)+.3*beam(ref.z-.15,.048);
 float f=pow(1.-abs(dot(normalize(p),norm)),3.);
 vec3 result=(mix(tint,vec3(.96,.98,1.),.48+.4*cos(t*4.))+vec3(.04))*b+f*.43+beam(ref.x-.64,.008)*tint*1.2;
 result*=1.-.84*ridge;result+=vec3(.47,.55,.7)*pow(.5+.5*cos(a-1.),25.);
 gl_FragColor=vec4(pow(result,vec3(.84)),1.);
}`;function C(){const d=u.useRef(null),v=u.useRef({speed:24,count:46,tone:0}),[x,h]=u.useState(!0);return u.useEffect(()=>{let e;try{e=new b({canvas:d.current,antialias:!0})}catch{h(!1);return}const s=new w,t=new z(33,1,.1,50);t.position.z=10,e.setClearColor(460556);const a={time:{value:0},count:{value:46},tone:{value:0}},c=new j({vertexShader:S,fragmentShader:F,uniforms:a}),n=new M(new P(1.61,.52,480,144,2,3),c);s.add(n),n.rotation.set(.26,.22,-.25);function p(){t.aspect=innerWidth/innerHeight,t.position.z=10/Math.min(1,t.aspect),t.updateProjectionMatrix(),e.setPixelRatio(Math.min(devicePixelRatio,1.6)),e.setSize(innerWidth,innerHeight,!1)}p(),addEventListener("resize",p);let l=!1,g=0,y=0;const m=d.current;return m.onpointerdown=r=>{m.setPointerCapture(r.pointerId),l=!0},m.onlostpointercapture=()=>l=!1,m.onpointermove=r=>{l&&(n.rotation.y+=r.movementX*.009,n.rotation.x+=r.movementY*.009)},e.setAnimationLoop(r=>{const f=Math.min(.06,(r-g)*.001);g=r;const i=v.current;l||(y+=f*i.speed/50,n.rotation.y+=f*i.speed/100,n.rotation.z+=f*i.speed/260),a.time.value=y,a.count.value=i.count,a.tone.value=i.tone,e.render(s,t)}),()=>{removeEventListener("resize",p),e.setAnimationLoop(null),n.geometry.dispose(),c.dispose(),e.dispose()}},[]),o.jsxs("div",{className:"gpu",style:x?{}:{backgroundImage:"url(./art/helix.webp)"},children:[o.jsx("canvas",{ref:d}),o.jsx("h3",{children:"Helix Form"}),x?o.jsxs("div",{className:"controls",children:["拖动旋转",[["speed","转速",0,100],["count","刻纹",8,80],["tone","色调",0,7]].map(([e,s,t,a])=>o.jsxs("label",{children:[s,o.jsx("input",{type:"range",min:t,max:a,defaultValue:v.current[e],onInput:c=>v.current[e]=+c.target.value})]},e))]}):o.jsx("div",{className:"notice",children:"当前浏览器无法启用 WebGL 2，正在展示作品海报。"})]})}export{C as default};
