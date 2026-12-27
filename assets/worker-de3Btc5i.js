(function(){"use strict";const ti=[30,100,250,500,1e3,1e3,2e3,4e3,8e3,15e3,3e4],ni=[250,500,1e3,2e3,4e3],ii=6;class si{constructor(){this.begunAt=null,this.row=0,this.times=0,this.lasted=[]}begin(e){this.begunAt=e}lose(e){const t=this.begunAt===null?0:e-this.begunAt;return this.begunAt=null,this.times+=1,this.lasted.push(Math.round(t)),this.lasted.length>ii&&this.lasted.shift(),t>=250&&(this.row=0),ti[this.row++]??null}get shaky(){return this.times>1}get story(){return`${this.times} times, lasting ${this.lasted.join(", ")} ms`}}const en=14;function Ae(i,e,t,n){const s=i.createProgram(),r=i.createShader(i.VERTEX_SHADER),o=i.createShader(i.FRAGMENT_SHADER);if(!r||!o)throw r&&i.deleteShader(r),o&&i.deleteShader(o),i.deleteProgram(s),new Error(`Could not create the ${e} shader`);return i.shaderSource(r,t),i.compileShader(r),i.shaderSource(o,n),i.compileShader(o),i.attachShader(s,r),i.attachShader(s,o),i.linkProgram(s),{name:e,program:s,vs:r,fs:o}}function Le(i,e){const{name:t,program:n,vs:s,fs:r}=e;if(!i.getProgramParameter(n,i.LINK_STATUS)&&!i.isContextLost()){const o=!i.getShaderParameter(s,i.COMPILE_STATUS),a=!i.getShaderParameter(r,i.COMPILE_STATUS),l=o?i.getShaderInfoLog(s)??"":"",c=a?i.getShaderInfoLog(r)??"":"",u=i.getProgramInfoLog(n)??"";throw i.deleteShader(s),i.deleteShader(r),i.deleteProgram(n),o?new Error(`The ${t} vertex shader did not compile: ${l}`):a?new Error(`The ${t} fragment shader did not compile: ${c}`):new Error(`The ${t} shader did not link: ${u}`)}return i.deleteShader(s),i.deleteShader(r),n}const ri=37297;function Me(i){const e=i.getExtension("KHR_parallel_shader_compile");return e?e.COMPLETION_STATUS_KHR??ri:null}function Ke(i,e,t){return t===null?!0:i.getProgramParameter(e.program,t)!==!1}function ce(i,e){e&&(i.deleteShader(e.vs),i.deleteShader(e.fs),i.deleteProgram(e.program))}function oi(i,e,t,n){return Le(i,Ae(i,e,t,n))}function Fe(i,e,t){const n={};for(const s of t)n[s]=i.getUniformLocation(e,s);return n}function oe(i,e,t){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,e,t),Tt(i,i.LINEAR);const s=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),i.disable(i.SCISSOR_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.bindFramebuffer(i.FRAMEBUFFER,null),{texture:n,framebuffer:s,width:e,height:t}}function q(i,e){e&&(i.deleteTexture(e.texture),i.deleteFramebuffer(e.framebuffer))}function Tt(i,e){i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}class Ye{constructor(e,t){this.gl=e,this.height=0,this.width=t,this.texture=e.createTexture()}upload(e,t){const n=this.gl,s=Math.max(1,Math.ceil(t/this.width));if(n.bindTexture(n.TEXTURE_2D,this.texture),s>this.height){let r=Math.max(1,this.height);for(;r<s;)r*=2;this.height=r,n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,this.width,r,0,n.RGBA,n.FLOAT,null),Tt(n,n.NEAREST)}if(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),s===1){const r=Math.min(this.width,Math.max(1,t)),o=r*4,a=e.length>=o?e:tn(e,o);n.texSubImage2D(n.TEXTURE_2D,0,0,0,r,1,n.RGBA,n.FLOAT,a,0)}else{const r=s*this.width*4,o=e.length>=r?e:tn(e,r);n.texSubImage2D(n.TEXTURE_2D,0,0,0,this.width,s,n.RGBA,n.FLOAT,o,0)}}dispose(){this.gl.deleteTexture(this.texture)}}let Be=new Float32Array(0);function tn(i,e){return Be.length<e&&(Be=new Float32Array(e)),Be.set(i),Be.fill(0,i.length,e),Be}const ai=`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,li=`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uOrigin;
out vec4 color;
void main() {
  vec4 c = texelFetch(uImage, ivec2(gl_FragCoord.xy - uOrigin), 0);
  color = vec4(c.rgb * c.a, c.a);
}`,Oe=[1024,2048],nn=18,Q=1;class ci{constructor(e){this.gl=e,this.entries=new Map,this.pages=[],this.holes=new Map,this.dead=0,this.generation=0,this.dropped=new Set,this.straightSnapshots=null,this.straightProbe=null,this.premultiplier=null,this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(Oe[1],this.maxSize),this.startStraightProbe()}get(e){return this.entries.get(e)?.placement??null}texture(e){return this.pages[e]?.texture??null}put(e,t,n=!1){const s=this.entries.get(e);if(s){const r=s.placement;if(s.image!==t&&s.image.close(),s.image=t,s.snapshot=n,r&&r.width===t.width&&r.height===t.height){this.upload(r,t,n);return}r&&this.free(r),s.placement=this.place(e,t,n);return}this.entries.set(e,{image:t,snapshot:n,placement:this.place(e,t,n)})}release(e){const t=this.entries.get(e);t&&(t.image.close(),t.placement&&this.free(t.placement),this.entries.delete(e),this.dropped.delete(e))}compact(){let e=0,t=1/0;for(const n of this.pages)!n||n.dedicated||(e+=n.width*n.height,t=Math.min(t,n.width*n.height));return e<=t||this.dead<e/2?!1:(this.repack(),!0)}reserve(){const e=this.pages.filter(o=>o&&!o.dedicated);if(e.length<2||e.length>=nn)return;let t=0;for(const[o,a]of this.holes){const[l,c]=o.split("x").map(Number);t+=a.length*l*c}const n=e.reduce((o,a)=>o+(a.height-a.top)*a.width,t),s=Math.min(Oe[1],this.pageSize);if(n>=s*s/2)return;const{gl:r}=this;this.addPage(s,s,!1),r.texSubImage2D(r.TEXTURE_2D,0,s-1,s-1,1,1,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array(4))}restore(e){this.straightProbe=null,this.gl=e,this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(Oe[1],this.maxSize),this.pages=[],this.holes.clear(),this.premultiplier=null,this.straightSnapshots===null&&this.startStraightProbe(),this.repack()}reset(){for(const e of this.pages)e&&this.gl.deleteTexture(e.texture);for(const e of this.entries.values())e.image.close();this.pages=[],this.holes.clear(),this.entries.clear(),this.dropped.clear(),this.dead=0,this.generation+=1}dispose(){this.dropStraightProbe();for(const e of this.pages)e&&this.gl.deleteTexture(e.texture);this.premultiplier&&(this.gl.deleteProgram(this.premultiplier.program),this.gl.deleteTexture(this.premultiplier.scratch),this.gl.deleteFramebuffer(this.premultiplier.framebuffer),this.premultiplier=null);for(const e of this.entries.values())e.image.close();this.pages=[],this.entries.clear()}place(e,t,n){const s=t.width,r=t.height;if(s===0||r===0)return null;let o=this.allocate(s,r);return!o&&this.dead>0&&(this.repack(e),o=this.allocate(s,r)),o?(this.upload(o,t,n),this.generation+=1,o):(this.dropped.add(e),null)}allocate(e,t){if(e>this.maxSize||t>this.maxSize)return null;if(e+Q>this.pageSize||t+Q>this.pageSize)return this.dedicate(e,t);const n=this.holes.get(`${e}x${t}`)?.pop();if(n)return this.dead-=(e+Q)*(t+Q),n;for(let u=0;u<this.pages.length;u+=1){const d=this.pages[u];if(!d||d.dedicated)continue;const f=sn(d,e+Q,t+Q);if(f)return{page:u,x:f[0],y:f[1],width:e,height:t,pageWidth:d.width,pageHeight:d.height}}const s=this.sharedPages();if(s>=nn)return null;const r=Oe[Math.min(s,Oe.length-1)]??this.pageSize;let o=Math.min(r,this.pageSize);for(;o<this.pageSize&&(e+Q>o||t+Q>o);)o*=2;o=Math.min(o,this.pageSize);const a=this.addPage(o,o,!1),l=this.pages[a],c=l?sn(l,e+Q,t+Q):null;return!l||!c?null:{page:a,x:c[0],y:c[1],width:e,height:t,pageWidth:l.width,pageHeight:l.height}}dedicate(e,t){return{page:this.addPage(e,t,!0),x:0,y:0,width:e,height:t,pageWidth:e,pageHeight:t}}sharedPages(){return this.pages.filter(e=>e&&!e.dedicated).length}addPage(e,t,n){const s=this.gl,r=s.createTexture();s.bindTexture(s.TEXTURE_2D,r),s.texStorage2D(s.TEXTURE_2D,1,s.RGBA8,e,t),Tt(s,s.LINEAR);const o={texture:r,width:e,height:t,shelves:[],top:0,dedicated:n},a=this.pages.indexOf(null);return a>=0?(this.pages[a]=o,a):(this.pages.push(o),this.pages.length-1)}free(e){const t=this.pages[e.page];if(!t)return;if(t.dedicated){this.gl.deleteTexture(t.texture),this.pages[e.page]=null;return}this.dead+=(e.width+Q)*(e.height+Q);const n=`${e.width}x${e.height}`,s=this.holes.get(n);s?s.push(e):this.holes.set(n,[e])}repack(e){const t=this.gl;for(const r of this.pages)r&&t.deleteTexture(r.texture);this.pages=[],this.holes.clear(),this.dead=0,this.generation+=1;const n=[...this.entries].filter(([r])=>r!==e).sort(([,r],[,o])=>o.image.height-r.image.height);for(const[r,o]of n){o.placement=null;const a=this.allocate(o.image.width,o.image.height);if(!a){this.dropped.add(r);continue}this.dropped.delete(r),o.placement=a,this.upload(a,o.image,o.snapshot)}const s=e===void 0?void 0:this.entries.get(e);s&&(s.placement=null)}upload(e,t,n){const s=this.gl,r=this.pages[e.page];if(r){if(n&&this.straight()){this.premultiplied(r.texture,e,t);return}s.bindTexture(s.TEXTURE_2D,r.texture),s.texSubImage2D(s.TEXTURE_2D,0,e.x,e.y,s.RGBA,s.UNSIGNED_BYTE,t)}}startStraightProbe(){if(this.straightSnapshots!==null||this.straightProbe||typeof OffscreenCanvas>"u")return;const e=this.gl;if(typeof e.getBufferSubData!="function"||typeof e.fenceSync!="function")return;const t=new OffscreenCanvas(1,1),n=t.getContext("2d");if(!n)return;n.fillStyle="rgba(255, 255, 255, 0.1)",n.fillRect(0,0,1,1);const s=t.transferToImageBitmap(),r=e.createTexture(),o=e.createFramebuffer(),a=e.createBuffer(),l=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,a),e.bufferData(e.PIXEL_PACK_BUFFER,4,e.STREAM_READ),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);const c=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),e.bindFramebuffer(e.FRAMEBUFFER,l),e.deleteFramebuffer(o),e.deleteTexture(r),s.close(),this.straightProbe={buffer:a,sync:c}}dropStraightProbe(){const e=this.straightProbe;e&&(this.straightProbe=null,e.sync&&this.gl.deleteSync(e.sync),this.gl.deleteBuffer(e.buffer))}straight(){if(this.straightSnapshots!==null)return this.straightSnapshots;const e=this.gl,t=this.straightProbe;if(t){this.straightProbe=null;const s=new Uint8Array(4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,s),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer),this.straightSnapshots=(s[0]??0)>128,this.straightSnapshots}let n=!1;if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(1,1),r=s.getContext("2d");if(r){r.fillStyle="rgba(255, 255, 255, 0.1)",r.fillRect(0,0,1,1);const o=s.transferToImageBitmap(),a=e.createTexture(),l=e.createFramebuffer(),c=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);const u=new Uint8Array(4);e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,u),n=(u[0]??0)>128,e.bindFramebuffer(e.FRAMEBUFFER,c),e.deleteFramebuffer(l),e.deleteTexture(a),o.close()}}return this.straightSnapshots=n,n}premultiplied(e,t,n){const s=this.gl;if(!this.premultiplier){const c=oi(s,"premultiply",ai,li),u=s.createTexture(),d=s.createFramebuffer();if(!u||!d)return;s.bindTexture(s.TEXTURE_2D,u),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.NEAREST);const f=s.getUniformLocation(c,"uImage");s.useProgram(c),s.uniform1i(f,0),this.premultiplier={program:c,origin:s.getUniformLocation(c,"uOrigin"),scratch:u,framebuffer:d}}const{program:r,origin:o,scratch:a,framebuffer:l}=this.premultiplier;s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,a),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,n),s.bindFramebuffer(s.FRAMEBUFFER,l),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0),s.viewport(t.x,t.y,t.width,t.height),s.disable(s.SCISSOR_TEST),s.disable(s.BLEND),s.useProgram(r),s.bindVertexArray(null),s.uniform2f(o,t.x,t.y),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null)}}function sn(i,e,t){let n=null;for(const r of i.shelves)r.height>=t&&r.height<=t*1.5+4&&r.x+e<=i.width&&(!n||r.height<n.height)&&(n=r);if(n){const r=[n.x,n.y];return n.x+=e,r}if(i.top+t>i.height||e>i.width)return null;const s={y:i.top,height:t,x:e};return i.shelves.push(s),i.top+=t,[0,s.y]}const Y=[0,0,0,0];function F(i){return i[2]<=i[0]||i[3]<=i[1]}function te(i,e){return F(i)?e:F(e)?i:[Math.min(i[0],e[0]),Math.min(i[1],e[1]),Math.max(i[2],e[2]),Math.max(i[3],e[3])]}function z(i,e){const t=[Math.max(i[0],e[0]),Math.max(i[1],e[1]),Math.min(i[2],e[2]),Math.min(i[3],e[3])];return F(t)?Y:t}function W(i,e){return!F(i)&&!F(e)&&i[0]<e[2]&&e[0]<i[2]&&i[1]<e[3]&&e[1]<i[3]}function Ne(i,e){return F(e)?!0:F(i)?!1:e[0]>=i[0]&&e[1]>=i[1]&&e[2]<=i[2]&&e[3]<=i[3]}function K(i,e){return F(i)?i:[i[0]-e,i[1]-e,i[2]+e,i[3]+e]}function At(i,e,t,n){return[i,e,i+t,e+n]}function ve(i,e,t,n){return F(i)?Y:z([Math.floor(i[0]*e),Math.floor(i[1]*e),Math.ceil(i[2]*e),Math.ceil(i[3]*e)],[0,0,t,n])}const je=i=>F(i)?0:(i[2]-i[0])*(i[3]-i[1]);function hi(i,e){if(F(e))return[...i];let t=e,n=[...i];for(let s=!0;s;){s=!1;const r=[];for(const o of n){const a=te(t,o);je(a)<=1.25*(je(t)+je(o))?(t=a,s=!0):r.push(o)}n=r}return[...n,t]}function rn(i,e){let t=Y,n=-1;for(const s of i){if(Ne(s,e))return s;const r=je(z(s,e));r>n&&(t=s,n=r)}return t}function on(i,e){return F(e)||i.some(t=>Ne(t,e))}const fi=32;function an(i,e){let t=i.filter(n=>!e.some(s=>Ne(s,n)));t.length+e.length>fi&&(t=[]);for(const n of e)F(n)||(t=ln(t,n));return t}function ln(i,e){let t=e,n=[...i];for(let s=!0;s;){s=!1;const r=[];for(const o of n){const a=ui(t,o);a?(t=a,s=!0):r.push(o)}n=r}return n.push(t),n}function ui(i,e){return i[1]===e[1]&&i[3]===e[3]&&(i[2]===e[0]||e[2]===i[0])?[Math.min(i[0],e[0]),i[1],Math.max(i[2],e[2]),i[3]]:i[0]===e[0]&&i[2]===e[2]&&(i[3]===e[1]||e[3]===i[1])?[i[0],Math.min(i[1],e[1]),i[2],Math.max(i[3],e[3])]:null}const cn=256,he=32,di=0,pi=1,gi=2,Lt=4;class mi{constructor(){this.items=new Map,this.clips=new Map,this.scrollers=new Map,this.backdrop=[0,0,0,0],this.clipVersion=0,this.pageVersion=0,this.damage=[],this.damageFloor=0,this.ownerVersions=new Map,this.anchors=new Map,this.waitingAnchor=new Set,this.bitmapOwners=new Map,this.instancesStale=!0,this.builtGeneration=-1,this.instanceBacking=new Float32Array(0),this.instanceData=new Float32Array(0),this.groups=new Map,this.itemSlots=new Map,this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,this.slots=new Map,this.clipIndex=new Map,this.clipTable=new Float32Array(0),this.clipsStale=!0,this.scrollerIndex=new Map,this.scrollerParent=[],this.scrollerDepth=[],this.scrollersStale=!0,this.ownOffsets=new Float32Array(0),this.resolved=new Uint8Array(0),this.offsets=new Float32Array(0),this.baseScroller=new Map,this.moving=new Map,this.movingStale=!0}apply(e,t){if(e.reset){for(const f of this.ownerVersions.keys())this.bump(f);for(const f of this.items.values())this.bump(f.owner);this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.anchors.clear(),this.waitingAnchor.clear()}for(const f of e.remove){const b=this.items.get(f);b&&(this.bump(b.owner,b),this.items.delete(f),this.anchors.delete(f),this.waitingAnchor.delete(f))}let n=!this.instancesStale&&!e.reset&&e.remove.length===0&&e.clips.length===0&&e.scrollers.length===0&&e.releaseBitmaps.length===0&&this.builtGeneration===t.generation;for(const f of e.upsert){const b=this.items.get(f.key);b&&this.bump(b.owner,b),this.bump(f.owner,f),this.items.set(f.key,f),this.anchors.delete(f.key),f.owner!==0?(this.waitingAnchor.add(f.key),n=!1):n&&!this.scrollerIndex.has(f.scroller)&&(n=!1)}if(e.clips.length||e.scrollers.length||e.reset){const f=new Set;for(const b of e.clips){const v=this.clips.get(b.id);(!v||!bi(v,b))&&f.add(b.id),this.clips.set(b.id,b)}for(const b of e.scrollers)this.scrollers.set(b.id,b);this.clipsStale=!0,this.scrollersStale=!0,this.clipVersion+=1,e.reset||e.scrollers.length?this.bumpAll():f.size&&this.bumpClipped(f)}const[s,r,o,a]=e.backdrop,[l,c,u,d]=this.backdrop;(s!==l||r!==c||o!==u||a!==d)&&(this.backdrop=e.backdrop,this.bump(0,null));for(const f of e.releaseBitmaps)t.release(f);for(const f of e.bitmaps){t.put(f.id,f.image,f.snapshot);const b=this.bitmapOwners.get(f.id);if(b){for(const v of b)v!==0&&this.bump(v);if(b.has(0))for(const v of this.items.values())v.owner===0&&v.kind==="bitmap"&&v.bitmap===f.id&&this.bump(0,v)}}if(e.upsert.length&&(this.movingStale=!0),n&&e.upsert.length>0&&this.builtGeneration===t.generation){let f=!0;for(const b of e.upsert)if(!this.patchItemInPlace(b,t)){f=!1;break}f||(this.instancesStale=!0,this.scrollersStale=!0)}else(e.upsert.length||e.remove.length||e.reset||e.clips.length||e.scrollers.length)&&(this.instancesStale=!0,(e.upsert.length||e.reset)&&(this.scrollersStale=!0))}reset(){this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.backdrop=[0,0,0,0],this.clipVersion+=1,this.pageVersion=0,this.damage=[],this.damageFloor=0,this.ownerVersions.clear(),this.anchors.clear(),this.waitingAnchor.clear(),this.bitmapOwners=new Map,this.instancesStale=!0,this.builtGeneration=-1,this.instanceData=this.instanceBacking.subarray(0,0),this.groups=new Map,this.itemSlots=new Map,this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,this.slots=new Map,this.clipIndex=new Map,this.clipTable=new Float32Array(0),this.clipsStale=!0,this.scrollerIndex=new Map,this.scrollerParent=[],this.scrollerDepth=[],this.scrollersStale=!0,this.baseScroller=new Map}patchItemInPlace(e,t){const n=this.itemSlots.get(e.key);if(!n||n.owner!==e.owner||n.order!==e.order||n.kind!==e.kind)return!1;const s=this.instanceData;if(e.kind==="bitmap"){const r=t.get(e.bitmap);if(!r||r.page!==n.page||n.count!==1)return!1;let o=this.bitmapOwners.get(e.bitmap);o||this.bitmapOwners.set(e.bitmap,o=new Set),o.add(e.owner),this.writeBitmap(s,n.start,e,r,n.sampler)}else{let r=0;for(let c=e.shadows.length-1;c>=0;c-=1){const u=e.shadows[c];u&&u.color[3]>0&&(r+=1)}const o=e.border.some(c=>c>0)&&e.borderColor[3]>0,a=e.fill[3]>0||o;if(a&&(r+=1),r!==n.count)return!1;let l=n.start;for(let c=e.shadows.length-1;c>=0;c-=1){const u=e.shadows[c];!u||u.color[3]<=0||(this.writeShadow(s,l,e,c),l+=1)}a&&this.writeBox(s,l,e)}return n.start<this.dirtyStart&&(this.dirtyStart=n.start),n.start+n.count>this.dirtyEnd&&(this.dirtyEnd=n.start+n.count),!0}invalidate(){this.instancesStale=!0}ownerVersion(e){return e===0?this.pageVersion:this.ownerVersions.get(e)??0}assignAnchors(e,t){if(!this.waitingAnchor.size)return;const n=new Map;for(const s of e)n.set(s.id,s);for(const s of this.waitingAnchor){const r=this.items.get(s);if(!r){this.waitingAnchor.delete(s);continue}const o=n.get(r.owner);if(!o)continue;const a=this.ownerBaseScroller(r.owner),l=t[a*4]??0,c=t[a*4+1]??0;this.anchors.set(s,[o.screen.x-l,o.screen.y-c,...Mt(o)]),this.waitingAnchor.delete(s),this.instancesStale=!0,this.bump(r.owner)}}instances(e){if(!this.instancesStale&&this.builtGeneration===e.generation){const t=this.dirtyEnd>this.dirtyStart?this.dirtyStart:0,n=this.dirtyEnd>this.dirtyStart?this.dirtyEnd:0;return this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!1,dirtyStart:t,dirtyEnd:n}}return this.ensureTables(),this.build(e),this.instancesStale=!1,this.builtGeneration=e.generation,this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!0,dirtyStart:0,dirtyEnd:0}}clipData(){return this.ensureTables(),{data:this.clipTable,count:this.clipIndex.size}}within(e,t,n=-1){this.ensureTables();const s=e.slice(),r=this.scrollerIndex.get(t);if(r===void 0)return s;const o=this.scrollerIndex.get(n)??-1,a=this.scrollerParent.length;for(let l=0;l<a;l+=1)for(let c=l,u=0;c>=0&&u<64&&c!==o;u+=1){if(c===r){s[l*4+2]=1;break}const d=this.scrollerParent[c]??-1;if(d===c)break;c=d}return s}scrollOffsets(e){this.ensureTables();const t=this.scrollerParent.length;this.offsets.length!==t*4?(this.ownOffsets=new Float32Array(t*2),this.resolved=new Uint8Array(t),this.offsets=new Float32Array(t*4)):(this.ownOffsets.fill(0),this.resolved.fill(0));const n=this.ownOffsets,s=this.offsets,r=this.resolved;for(let a=0;a+2<e.length;a+=3){const l=this.scrollerIndex.get(e[a]??-1);l!==void 0&&(n[l*2]=-(e[a+1]??0),n[l*2+1]=-(e[a+2]??0))}const o=(a,l)=>{if(r[a])return;const c=this.scrollerParent[a]??-1;let u=0,d=0;c>=0&&c!==a&&l<64&&(o(c,l+1),u=s[c*4]??0,d=s[c*4+1]??0),s[a*4]=(n[a*2]??0)+u,s[a*4+1]=(n[a*2+1]??0)+d,r[a]=1};for(let a=0;a<t;a+=1)o(a,0);return s}ownerBaseScroller(e){return this.ensureTables(),this.baseScroller.get(e)??0}ownerSlots(){return this.slots}bump(e,t=null){if(e!==0){this.ownerVersions.set(e,(this.ownerVersions.get(e)??0)+1);return}this.pageVersion+=1;const n=t?.scroller??0;let s=0,r=0,o=0,a=0;if(t){const l=t.rect,c=hn(t)+(t.kind==="box"?4:32);s=l.x-c,r=l.y-c,o=l.x+l.width+c,a=l.y+l.height+c}if(this.damage.push({version:this.pageVersion,scroller:n,scrollerIdx:this.scrollerIndex.get(n)??0,global:!t,x0:s,y0:r,x1:o,y1:a}),this.damage.length>cn){const l=this.damage.splice(0,cn/2);this.damageFloor=l[l.length-1]?.version??this.damageFloor}}pageStamp(e,t){if(!this.damage.length)return this.damageFloor;const n=!F(e),[s,r,o,a]=e;for(let l=this.damage.length-1;l>=0;l-=1){const c=this.damage[l];if(!c||c.version<=this.damageFloor)break;if(c.global)return c.version;if(!n)continue;const u=c.scrollerIdx,d=t[u*4]??0,f=t[u*4+1]??0,b=c.x0+d,v=c.y0+f,S=c.x1+d,x=c.y1+f;if(S>b&&x>v&&b<o&&s<S&&v<a&&r<x)return c.version}return this.damageFloor}scrollStamp(e,t,n,s,r=0,o=0){this.ensureTables();const a=n?-1:this.baseScroller.get(e)??0,l=a<0?r:t[a*4]??0,c=a<0?o:t[a*4+1]??0,u=this.moving.get(e)??[];for(let d=0;d<u.length;d+=1){const f=u[d],b=t[f.scroller*4]??0,v=t[f.scroller*4+1]??0;if(n){let S=Math.max(n[0]-32,f.x0+b),x=Math.max(n[1]-32,f.y0+v),g=Math.min(n[2]+32,f.x1+b),m=Math.min(n[3]+32,f.y1+v);for(const{scroller:E,rect:y}of f.clips){const T=t[E*4]??0,_=t[E*4+1]??0;S=Math.max(S,y.x+T-1),x=Math.max(x,y.y+_-1),g=Math.min(g,y.x+y.width+T+1),m=Math.min(m,y.y+y.height+_+1)}if(S>=g||x>=m)continue}s(f.clip),s(f.within),s(Math.round((b-l)*64)),s(Math.round((v-c)*64));for(const{scroller:S}of f.clips)s(Math.round(((t[S*4]??0)-l)*64)),s(Math.round(((t[S*4+1]??0)-c)*64))}}buildMoving(){this.movingStale=!1;const e=new Map,t=new Map;for(const n of this.items.values()){const s=`${n.owner}|${n.scroller}|${n.clip}`;let r=t.get(s);if(!r){const d=[];let f=this.clips.get(n.clip);for(let v=0;f&&f.id!==0&&v<64;v+=1)d.push({scroller:this.scrollerIndex.get(f.scroller)??0,rect:f.rect}),f=f.parent===f.id?void 0:this.clips.get(f.parent);r={clip:n.clip,within:n.scroller,scroller:this.scrollerIndex.get(n.scroller)??0,clips:d,x0:1/0,y0:1/0,x1:-1/0,y1:-1/0},t.set(s,r);const b=e.get(n.owner);b?b.push(r):e.set(n.owner,[r])}const{x:o,y:a,width:l,height:c}=n.rect,u=hn(n);r.x0=Math.min(r.x0,o-u),r.y0=Math.min(r.y0,a-u),r.x1=Math.max(r.x1,o+l+u),r.y1=Math.max(r.y1,a+c+u)}this.moving=e}bumpClipped(e){const t=new Map,n=s=>{if(s===0)return!1;const r=t.get(s);if(r!==void 0)return r;t.set(s,!1);const o=this.clips.get(s),a=e.has(s)||o!==void 0&&n(o.parent);return t.set(s,a),a};for(const s of this.items.values())n(s.clip)&&this.bump(s.owner,s)}bumpAll(){this.bump(0,null);for(const e of this.ownerVersions.keys())this.bump(e);for(const e of this.items.values())e.owner!==0&&!this.ownerVersions.has(e.owner)&&this.bump(e.owner)}ensureTables(){this.scrollersStale&&this.buildScrollers(),this.clipsStale&&this.buildClips(),this.movingStale&&this.buildMoving()}buildScrollers(){this.scrollersStale=!1,this.clipsStale=!0;const e=new Map([[0,0]]),t=[-1],n=(r,o)=>{e.has(r)||(e.set(r,t.length),t.push(o))};for(const r of this.scrollers.values())r.id!==0&&n(r.id,r.parent);for(const r of this.items.values())n(r.scroller,0);for(const r of this.clips.values())n(r.scroller,0);this.scrollerIndex=e;for(const r of this.damage)r.scrollerIdx=e.get(r.scroller)??0;this.scrollerParent=t.map((r,o)=>o===0?-1:e.get(r)??0),this.scrollerDepth=this.scrollerParent.map((r,o)=>{let a=0;for(let l=o;l>0&&a<64;a+=1)l=this.scrollerParent[l]??0;return a});const s=new Map;for(const r of this.items.values()){if(r.owner===0)continue;const o=e.get(r.scroller)??0,a=s.get(r.owner);(a===void 0||(this.scrollerDepth[o]??0)<(this.scrollerDepth[a]??0))&&s.set(r.owner,o)}this.baseScroller=s,this.movingStale=!0}buildClips(){this.clipsStale=!1;const e=new Map;for(const n of this.clips.values())n.id!==0&&e.set(n.id,e.size);const t=new Float32Array(Math.max(1,e.size)*12);for(const n of this.clips.values()){const s=e.get(n.id);if(s===void 0)continue;const r=s*12;t[r]=n.rect.x,t[r+1]=n.rect.y,t[r+2]=n.rect.width,t[r+3]=n.rect.height,$e(t,r+4,n.radii),t[r+8]=this.scrollerIndex.get(n.scroller)??0,t[r+9]=n.parent===n.id?-1:e.get(n.parent)??-1}this.clipIndex=e,this.clipTable=t}build(e){const t=new Map;for(const u of this.items.values()){let d=t.get(u.owner);d||t.set(u.owner,d=[]),d.push(u)}let n=0;for(const u of t.values()){u.sort((d,f)=>d.order-f.order);for(const d of u)n+=d.kind==="box"?1+d.shadows.length:1}const s=n*he;this.instanceBacking.length<s&&(this.instanceBacking=new Float32Array(Math.max(s,this.instanceBacking.length*2)));const r=this.instanceBacking;r.fill(0,0,s),this.slots=new Map([[0,0]]);for(const u of t.keys())this.slots.has(u)||this.slots.set(u,this.slots.size);const o=new Map,a=new Map,l=new Map;let c=0;for(const[u,d]of t){const f=[];let b=c,v=[];const S=c;for(const x of d){if(x.kind==="bitmap"){let E=a.get(x.bitmap);E||a.set(x.bitmap,E=new Set),E.add(u);const y=e.get(x.bitmap);if(!y)continue;let T=v.indexOf(y.page);T<0&&(v.length===Lt&&(f.push({start:b,count:c-b,pages:v}),b=c,v=[]),T=v.push(y.page)-1),l.set(x.key,{start:c,count:1,owner:u,order:x.order,kind:"bitmap",page:y.page,sampler:T}),this.writeBitmap(r,c,x,y,T),c+=1;continue}const g=c;for(let E=x.shadows.length-1;E>=0;E-=1){const y=x.shadows[E];!y||y.color[3]<=0||(this.writeShadow(r,c,x,E),c+=1)}const m=x.border.some(E=>E>0)&&x.borderColor[3]>0;(x.fill[3]>0||m)&&(this.writeBox(r,c,x),c+=1),l.set(x.key,{start:g,count:c-g,owner:u,order:x.order,kind:"box",page:-1,sampler:0})}c>b&&f.push({start:b,count:c-b,pages:v}),o.set(u,{owner:u,runs:f,count:c-S})}this.instanceData=r.subarray(0,c*he),this.groups=o,this.bitmapOwners=a,this.itemSlots=l}writeCommon(e,t,n,s){const r=t*he;e[r]=n.rect.x,e[r+1]=n.rect.y,e[r+2]=n.rect.width,e[r+3]=n.rect.height,$e(e,r+4,n.radii),e[r+20]=s,e[r+21]=n.clip===0?-1:this.clipIndex.get(n.clip)??-1,e[r+22]=this.scrollerIndex.get(n.scroller)??0,e[r+23]=n.opacity;const o=this.anchors.get(n.key);return n.owner!==0&&o?$e(e,r+24,o):(e[r+24]=0,e[r+25]=0,e[r+26]=1,e[r+27]=1),e[r+28]=n.owner!==0&&o?this.slots.get(n.owner)??0:0,r}writeBox(e,t,n){const s=this.writeCommon(e,t,n,di);Rt(e,s+8,n.fill),$e(e,s+12,n.border),Rt(e,s+16,n.borderColor)}writeShadow(e,t,n,s){const r=n.shadows[s];if(!r)return;const o=this.writeCommon(e,t,n,gi);e[o+8]=0,e[o+9]=0,e[o+10]=0,e[o+11]=0,e[o+12]=r.blur/2,e[o+13]=r.spread,e[o+14]=r.x,e[o+15]=r.y,Rt(e,o+16,r.color)}writeBitmap(e,t,n,{x:s,y:r,pageWidth:o,pageHeight:a},l){const c=this.writeCommon(e,t,n,pi);e[c+29]=l;const u=n.source;e[c+8]=(s+u.x)/o,e[c+9]=(r+u.y)/a,e[c+10]=(s+u.x+u.width)/o,e[c+11]=(r+u.y+u.height)/a,e[c+12]=1/o,e[c+13]=1/a,e[c+14]=0,e[c+15]=0,e[c+16]=0,e[c+17]=0,e[c+18]=0,e[c+19]=0}}function Mt(i){const e=i.size.width>0?i.screen.width/i.size.width:1,t=i.size.height>0?i.screen.height/i.size.height:1;return[e||1,t||1]}function $e(i,e,t){i[e]=t[0]??0,i[e+1]=t[1]??0,i[e+2]=t[2]??0,i[e+3]=t[3]??0}function Rt(i,e,t){const n=t[3];i[e]=t[0]*n,i[e+1]=t[1]*n,i[e+2]=t[2]*n,i[e+3]=n}function bi(i,e){return i.parent===e.parent&&i.scroller===e.scroller&&i.rect.x===e.rect.x&&i.rect.y===e.rect.y&&i.rect.width===e.rect.width&&i.rect.height===e.rect.height&&i.radii.every((t,n)=>t===e.radii[n])}function hn(i){let e=0;if(i.kind==="box")for(const t of i.shadows)e=Math.max(e,Math.max(Math.abs(t.x),Math.abs(t.y))+t.blur+Math.max(0,t.spread));return e}var vi=`#version 300 es
// Frost, steps 2 and 3: one axis of a separable Gaussian over the cells.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform ivec2 uAxis;
uniform int uTaps;
// exp(-0.5 tap^2 / sigma^2) for taps 1..16, computed once per frost on the CPU
uniform float uWeights[16];

out vec4 outColor;

void main() {
  ivec2 size = textureSize(uSource, 0);
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 sum = texelFetch(uSource, at, 0);
  float total = 1.0;
  for (int tap = 1; tap <= 16; tap += 1) {
    if (tap > uTaps) break;
    float weight = uWeights[tap - 1];
    ivec2 ahead = clamp(at + uAxis * tap, ivec2(0), size - 1);
    ivec2 behind = clamp(at - uAxis * tap, ivec2(0), size - 1);
    sum += (texelFetch(uSource, ahead, 0) + texelFetch(uSource, behind, 0)) * weight;
    total += 2.0 * weight;
  }
  outColor = sum / total;
}
`,xi=`#version 300 es
// Frost, step 1: average the backdrop over one cell (a few CSS px) per texel.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uSourceSize;
// source texels per cell
uniform float uCell;
// samples per axis
uniform int uTaps;

out vec4 outColor;

// Glass mixes colors in Display P3 (see glass.frag.glsl), so its frost is blurred there.
const mat3 TO_P3 = mat3(0.8224621, 0.0331941, 0.0170827, 0.1775380, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
vec3 toP3(vec3 v) {
  vec3 linear = TO_P3 * mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(0.04045, v));
  return mix(linear * 12.92, 1.055 * pow(linear, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, linear));
}

void main() {
  vec2 origin = (gl_FragCoord.xy - 0.5) * uCell;
  // The samples lie on a grid: each column's u and each row's v, worked out once.
  float columns[8];
  float rows[8];
  for (int i = 0; i < 8; i += 1) {
    if (i >= uTaps) break;
    vec2 uv = (origin + (vec2(float(i)) + 0.5) / float(uTaps) * uCell) / uSourceSize;
    columns[i] = uv.x;
    rows[i] = uv.y;
  }
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 8; y += 1) {
    if (y >= uTaps) break;
    for (int x = 0; x < 8; x += 1) {
      if (x >= uTaps) break;
      vec4 texel = texture(uSource, vec2(columns[x], rows[y]));
      sum += texel.rgb;
    }
  }
  // Glass reads only the frost's color, so its alpha stays opaque.
  outColor = vec4(toP3(sum / float(uTaps * uTaps)), 1.0);
}
`,Qe=`#version 300 es
// One triangle covering the viewport; passes restrict themselves with the scissor.
void main() {
  vec2 corner = vec2(float((gl_VertexID & 1) * 4 - 1), float((gl_VertexID >> 1) * 4 - 1));
  gl_Position = vec4(corner, 0.0, 1.0);
}
`;const wi=64,yi=4,Si=1.5,Ze=16;function _t(i){const e=Math.min(yi,Math.max(1,i/Si));return Math.max(e,2.5*i/Ze)}function fn(i){return Math.min(Ze,Math.ceil(2.5*i/_t(i)))}function Ei(i){if(i<=0)return 0;const e=_t(i);return(fn(i)+2)*e+2}const Ti=12;class Je{constructor(e,t){this.gl=e,this.entries=new Map,this.scratch=new Map,this.frame=0;const n=t??Je.begin(e);this.down=Le(e,n.down),this.blur=Le(e,n.blur),this.uDown=Fe(e,this.down,["uSource","uSourceSize","uCell","uTaps"]),this.uBlur=Fe(e,this.blur,["uSource","uAxis","uTaps","uWeights"]),e.useProgram(this.down),e.uniform1i(this.uDown.uSource,0),e.useProgram(this.blur),e.uniform1i(this.uBlur.uSource,0)}static begin(e){return{down:Ae(e,"frost downsample",Qe,xi),blur:Ae(e,"frost blur",Qe,vi)}}beginFrame(){this.frame+=1}ensure(e,t,n,s,r,o){const a=this.gl,l=_t(n),c=Math.max(1,Math.ceil(o.width/l)),u=Math.max(1,Math.ceil(o.height/l)),d=`${e}|${n}|${s}`;let f=this.entries.get(d);if(f&&(f.width!==c||f.height!==u)&&(this.free(d,f),f=void 0),!f){const b=oe(a,c,u),v=n/l,S=fn(n);f={cell:l,sigma:v,taps:S,weights:Ai(v),gamma:s,width:c,height:u,blurred:b,frost:{texture:b.texture,uvScale:[1/(l*c),1/(l*u)],gamma:s},signature:"",valid:[],usedAt:this.frame},this.entries.set(d,f)}f.usedAt=this.frame,f.signature!==t.signature&&(f.valid=[]),f.signature=t.signature;for(const b of r){if(F(b))continue;const v=kt(b,l,f);F(v)||un(f.valid,v).length===0||this.fill(f,t,b,o)}return f.frost}sweep(){for(const[e,t]of this.entries)this.frame-t.usedAt>120&&this.free(e,t)}reset(){for(const[e,t]of this.entries)this.free(e,t);this.frame=0}dispose(){for(const[e,t]of this.entries)this.free(e,t);this.gl.deleteProgram(this.down),this.gl.deleteProgram(this.blur)}fill(e,t,n,s){const r=z(K(n,wi),[0,0,s.width,s.height]);if(F(r))return;const o=z(kt(r,e.cell,e),Li(e,t,n,s));if(F(o))return;let a=un(e.valid,o);if(a.length){e.valid.length+a.length>Ti&&(e.valid=[],a=[o]);for(const l of a)this.compute(e,t,l,s),e.valid=ln(e.valid,l)}}compute(e,t,n,s){const r=this.gl,o=this.scratchFor(e.width,e.height),a=e.cell,l=[0,0,e.width,e.height],c=e.taps,u=z([n[0]-c,n[1]-c,n[2]+c,n[3]+c],l),d=z([n[0],n[1]-c,n[2],n[3]+c],l);r.disable(r.BLEND),r.enable(r.SCISSOR_TEST),r.viewport(0,0,e.width,e.height),r.useProgram(this.down),r.bindFramebuffer(r.FRAMEBUFFER,o.down.framebuffer),Pt(r,u),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.target.texture),r.uniform2f(this.uDown.uSourceSize,t.target.width,t.target.height);const f=a*t.target.width/s.width;r.uniform1f(this.uDown.uCell,f),r.uniform1i(this.uDown.uTaps,Math.min(8,Math.max(1,Math.ceil(f/2)))),r.drawArrays(r.TRIANGLES,0,3),r.useProgram(this.blur),r.uniform1i(this.uBlur.uTaps,e.taps),r.uniform1fv(this.uBlur.uWeights,e.weights),r.bindFramebuffer(r.FRAMEBUFFER,o.across.framebuffer),Pt(r,d),r.bindTexture(r.TEXTURE_2D,o.down.texture),r.uniform2i(this.uBlur.uAxis,1,0),r.drawArrays(r.TRIANGLES,0,3),r.bindFramebuffer(r.FRAMEBUFFER,e.blurred.framebuffer),Pt(r,n),r.bindTexture(r.TEXTURE_2D,o.across.texture),r.uniform2i(this.uBlur.uAxis,0,1),r.drawArrays(r.TRIANGLES,0,3)}scratchFor(e,t){const n=`${e}x${t}`;let s=this.scratch.get(n);return s||(s={down:oe(this.gl,e,t),across:oe(this.gl,e,t)},this.scratch.set(n,s)),s}free(e,t){q(this.gl,t.blurred),this.entries.delete(e);for(const r of this.entries.values())if(r.width===t.width&&r.height===t.height)return;const n=`${t.width}x${t.height}`,s=this.scratch.get(n);s&&(q(this.gl,s.down),q(this.gl,s.across),this.scratch.delete(n))}}function Ai(i){const e=new Float32Array(Ze),t=Math.fround(Math.max(i,.01)),n=Math.fround(t*t);for(let s=1;s<=Ze;s+=1){const r=Math.fround(Math.fround(-.5*s*s)/n);e[s-1]=Math.exp(r)}return e}function Li(i,e,t,n){const s=i.cell,r=i.taps,o=kt(t,s,i),a=z([(o[0]-r)*s,(o[1]-r)*s,(o[2]+r)*s,(o[3]+r)*s],[0,0,n.width,n.height]),l=rn(e.valid,a);return F(l)?[0,0,0,0]:[l[0]>0?Math.ceil(l[0]/s)+r:0,l[1]>0?Math.ceil(l[1]/s)+r:0,l[2]<n.width?Math.floor(l[2]/s)-r:i.width,l[3]<n.height?Math.floor(l[3]/s)-r:i.height]}function kt(i,e,t){return z([Math.floor(i[0]/e),Math.floor(i[1]/e),Math.ceil(i[2]/e),Math.ceil(i[3]/e)],[0,0,t.width,t.height])}function un(i,e){let t=[e];for(const n of i){if(!t.length)break;const s=[];for(const r of t)Mi(r,n,s);t=s}return t}function Mi(i,e,t){if(!W(i,e)){t.push(i);return}const[n,s,r,o]=i,a=Math.max(s,e[1]),l=Math.min(o,e[3]);e[1]>s&&t.push([n,s,r,e[1]]),e[3]<o&&t.push([n,e[3],r,o]),e[0]>n&&t.push([n,a,e[0],l]),e[2]<r&&t.push([e[2],a,r,l])}function Pt(i,e){i.scissor(e[0],e[1],Math.max(0,e[2]-e[0]),Math.max(0,e[3]-e[1]))}const Ri=40;function _i(i,e=!0){const t=i.rect,n=Math.max(i.magnify,.05),s=n<1?(1/n-1)*Math.max(t.width,t.height)*.5:0,r=Math.min(t.width,t.height),o=i.expansion??i.lift;let a=0;return i.role==="body"&&(a=Math.max(e?Ri:0,.25*r)),i.role==="thumb"&&(a=Math.abs(50-41*o)*i.lift),i.role==="lens"&&(a=i.selectionLens?(9*Math.abs(o)+r/19)*i.lift:(.055+.046)*r*i.lift),4+s+a}const Ce=1e20;function dn(i,e,t,n,s,r,o){for(let l=0;l<n;l+=1)s[l]=i[e+l*t];let a=0;r[0]=0,o[0]=-Ce,o[1]=Ce;for(let l=1;l<n;l+=1){let c;do{const u=r[a];c=(s[l]-s[u]+l*l-u*u)/(l-u)/2}while(c<=o[a]&&--a>-1);a+=1,r[a]=l,o[a]=c,o[a+1]=Ce}a=0;for(let l=0;l<n;l+=1){for(;o[a+1]<l;)a+=1;const c=r[a];i[e+l*t]=s[c]+(l-c)*(l-c)}}function ki({rect:i,columns:e,rows:t,alpha:n}){const s=e*t,r=new Float32Array(s),o=new Float32Array(s);let a=0,l=0;for(let g=0;g<s;g+=1){const m=n[g]/255;a+=m;const E=(g+1)%e?n[g+1]/255:m,y=g+e<s?n[g+e]/255:m;l+=Math.hypot(E-m,y-m),r[g]=m>=1?0:m<=0?Ce:Math.max(0,.5-m)**2,o[g]=m<=0?0:m>=1?Ce:Math.max(0,m-.5)**2}const c=Math.max(e,t),u=new Float64Array(c),d=new Int32Array(c),f=new Float64Array(c+1);for(const g of[r,o]){for(let m=0;m<e;m+=1)dn(g,m,e,t,u,d,f);for(let m=0;m<t;m+=1)dn(g,m*e,1,e,u,d,f)}const b=i.width/e,v=r;for(let g=0;g<s;g+=1)v[g]=Math.sqrt(r[g])-Math.sqrt(o[g]);const S=new Float32Array(s*4),x=(g,m)=>v[Math.min(t-1,Math.max(0,m))*e+Math.min(e-1,Math.max(0,g))];for(let g=0;g<t;g+=1)for(let m=0;m<e;m+=1){const E=g*e+m,y=2*(x(m+2,g)-x(m-2,g))+x(m+2,g-2)-x(m-2,g-2)+x(m+2,g+2)-x(m-2,g+2),T=2*(x(m,g+2)-x(m,g-2))+x(m-2,g+2)-x(m-2,g-2)+x(m+2,g+2)-x(m+2,g-2);S[E*4]=v[E]*b,S[E*4+1]=y/16,S[E*4+2]=T/16}return{texels:S,stem:l?a/l*b:0}}var Pi=`// Continuous corners: a squircle at smoothing 0.72, on macOS and iOS 27.3 alike. A corner of radius r keeps a circular arc around its middle
// and eases into each edge over a transition that reaches (1 + s) r from the corner along that
// edge. A side that is too short for its full reach gives up smoothing on that side only, so a
// capsule's ends stay a half circle while its long sides still ease in (its shoulders).
//
// The curve is drawn in polar form around the arc's centre C (r in from both edges): rho = r on
// the arc, and over a transition a cubic Hermite from the arc to the edge's tangent line, plus
// two terms fitted to the Bezier transition (within 0.03% of r for any smoothing up to 0.8125).
const float SQUIRCLE = 0.72;
const float HALF_PI = 1.5707963;
// The transition's terms below at s = SQUIRCLE, the smoothing of nearly every corner.
const float SQUIRCLE_PA = 1.005309649;
const float SQUIRCLE_INV_SPAN = 0.840682488;
const float SQUIRCLE_ROOT = 1.23223374;
const float SQUIRCLE_M1 = 1.0553429;
const float SQUIRCLE_K1 = -0.10354961;
const float SQUIRCLE_K2 = 0.370867846;

// A transition of smoothing s, at polar angle psi from the edge's own axis: rho / r and its
// derivative with psi. psi runs from the arc's end (pi/2 - pi/4 s) to the edge (pi/2 + atan s).
vec2 transition(float s, float psi) {
  bool squircle = abs(s - SQUIRCLE) < 1e-6;
  float pa = squircle ? SQUIRCLE_PA : HALF_PI - 0.7853982 * s;
  vec2 result = vec2(1.0, 0.0);
  if (s >= 1e-3 && psi > pa) {
    float invSpan, root, m1, k1, k2;
    if (squircle) {
      invSpan = SQUIRCLE_INV_SPAN;
      root = SQUIRCLE_ROOT;
      m1 = SQUIRCLE_M1;
      k1 = SQUIRCLE_K1;
      k2 = SQUIRCLE_K2;
    } else {
      float span = HALF_PI + atan(s) - pa;
      invSpan = 1.0 / span;
      root = sqrt(1.0 + s * s);
      m1 = s * root * span;
      float s2 = s * s;
      k1 = s2 * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
      k2 = s2 * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
    }
    float u = clamp((psi - pa) * invSpan, 0.0, 1.0);
    float u2 = u * u;
    float v = 1.0 - u;
    float rootMinus1 = root - 1.0;
    float hermite = 1.0 + u2 * ((3.0 - 2.0 * u) * rootMinus1 + (u - 1.0) * m1);
    float dHermite = u * (6.0 * v * rootMinus1 + (3.0 * u - 2.0) * m1);
    float bump = u2 * v * v;
    float dBump = 2.0 * u * v * v - 2.0 * u2 * v;
    float value = hermite + k1 * bump + k2 * bump * u;
    float slope = dHermite + k1 * dBump + k2 * (dBump * u + bump);
    result = vec2(value, slope * invSpan);
  }
  return result;
}

// Where a point lies against a shape: in the frame of the corner that owns it (q: the point
// measured from that corner's arc centre, r in from both edges), with the corner's smoothing
// along each of its edges.
struct Corner {
  vec2 q;
  vec2 side;
  float r;
  float sTop;
  float sSide;
  float edge;
  float span;
  // Field.r: the radius of the corner on the point's side of the centre
  float quadrant;
};

Corner cornerOf(vec2 p, vec4 box, vec4 radii, vec4 splits, float smoothing) {
  vec2 rel = p - box.xy;
  vec2 h = box.zw;
  // Each corner owns the part of the shape nearest it. Splits are precomputed per shape on the
  // CPU (0 on all sides for equal nonzero radii, proportional otherwise).
  float splitY = rel.x < 0.0 ? splits.x : splits.y;
  bool top = rel.y < splitY;
  float splitX = top ? splits.z : splits.w;
  bool left = rel.x < splitX;
  float r = left ? (top ? radii.x : radii.w) : (top ? radii.y : radii.z);
  float shareY = top ? splitY + h.y : h.y - splitY;
  float shareX = left ? splitX + h.x : h.x - splitX;
  Corner c;
  c.r = min(r, min(shareX, shareY));
  float qr = rel.x < 0.0 ? (rel.y < 0.0 ? radii.x : radii.w) : (rel.y < 0.0 ? radii.y : radii.z);
  c.quadrant = min(qr, min(h.x, h.y));
  float most = SQUIRCLE * clamp(smoothing, 0.0, 1.0);
  // Smoothing along the horizontal edge (it eases into the top or bottom) and the vertical one.
  c.sTop = c.r > 1e-3 ? clamp(shareX / c.r - 1.0, 0.0, most) : 0.0;
  c.sSide = c.r > 1e-3 ? clamp(shareY / c.r - 1.0, 0.0, most) : 0.0;
  // Measured from the owning corner, not mirrored about the middle: a corner's region can
  // reach past the middle when it is the larger of the two on its side.
  c.side = vec2(left ? -1.0 : 1.0, top ? -1.0 : 1.0);
  c.q = rel * c.side - (h - c.r);
  c.edge = max(c.q.x, c.q.y) - c.r;
  c.span = length(c.q);
  return c;
}

// The corner lies between the rays (1, -sSide) and (-sTop, 1).
bool inCurve(Corner c) {
  return c.r > 1e-3 && c.span > 1e-4 && c.q.y >= -c.sSide * c.q.x && c.q.x >= -c.sTop * c.q.y;
}

// Circular on both sides, the curve is the arc itself: rho = r, no slope.
bool circular(Corner c) {
  return c.sTop < 1e-3 && c.sSide < 1e-3;
}

// The curve in polar form around the arc's centre, at the point: rho and its slope relative to rho.
vec2 curveAt(Corner c) {
  float phi = atan(c.q.y, c.q.x);
  // The top's transition is measured from the x axis, the side's (mirrored) from the y axis.
  bool useTop = phi > 0.7853982;
  vec2 shape = transition(useTop ? c.sTop : c.sSide, useTop ? phi : HALF_PI - phi);
  return vec2(c.r * shape.x, (useTop ? shape.y : -shape.y) / shape.x);
}

// Signed distance and outward normal. Exact along the straight edges; in a corner, the distance to the
// curve along its normal, to first order, and never deeper than the nearest edge's line.
float cornerDistance(Corner c, float bezel, out vec2 normal) {
  normal = vec2(0.0, -1.0);
  float d = c.edge;
  if (inCurve(c)) {
    vec2 u = c.q / c.span;
    if (circular(c)) {
      normal = u * c.side;
      d = max(c.span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      float invStretch = inversesqrt(1.0 + curve.y * curve.y);
      normal = (u - curve.y * vec2(-u.y, u.x)) * invStretch * c.side;
      d = max((c.span - curve.x) * invStretch, c.edge);
    }
  } else if (max(c.q.x, c.q.y) > 0.0) {
    // Beside one straight edge.
    normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
  } else {
    // Along the straight edges, lean towards every edge that is nearly as close, so the bend
    // turns smoothly around tight corners instead of folding along the diagonal.
    vec2 w = exp((c.q - max(c.q.x, c.q.y)) / max(bezel * 0.35, 1.0));
    normal = normalize(w * c.side);
  }
  return d;
}

float coverage(float d) {
  // One pixel's footprint in local units, as crisp as Apple's own edge.
  return 1.0 - smoothstep(-0.55 * uPixel, 0.55 * uPixel, d);
}

// Coverage of a thin stroke that fades from the boundary toward positive d. Average
// three nested strokes to approximate a smoothstep falloff across its width. Subtract
// the same silhouette each time so the stroke never overlaps the opposite side.
float rimCoverage(float d, float width) {
  float stroke = 0.0;
  if (d > -0.8 * uPixel && d < width + 0.8 * uPixel) {
    float inner = coverage(d - width * 0.173);
    float middle = coverage(d - width * 0.5);
    float outer = coverage(d - width * 0.827);
    stroke = max((7.0 * (inner + outer) + 16.0 * middle) / 30.0 - coverage(d), 0.0);
  }
  return stroke;
}
`,Ii=`#version 300 es
// The base image of one glass surface. Lifted tabs disperse this image in a second pass.
//
// Coordinates: "local" is the surface's own untransformed CSS px (0, 0 at the border box's top
// left, y down), where shapes live. The backdrop is a viewport-sized texture in screen CSS px;
// local maps to screen by the surface's current transform (a scale and an offset).
//
// Shapes come in three groups, in this order in the arrays:
//   body   [0, uBodyEnd)          glass melted together with smooth-min: bodies and buttons
//   lenses [uBodyEnd, uLensEnd)   glass above the bodies that refracts them (tab lens, thumbs)
//   pills  [uLensEnd, uPillEnd)   flat ink laid on the body under its labels (selection pill)
//
// Variants compiled from this source via #define (selected per surface by shape composition):
//   GLASS_SINGLE   1 body, 0 lenses, 0 pills (surfaces, buttons, dialogs, settled menus/selects)
//   GLASS_PILLS    1 body, 0 lenses, >=1 pills (resting tab bar / segmented)
//   GLASS_SLIDER   0 bodies, 1 slider thumb, 0 pills
//   GLASS_SWITCH   0 bodies, 1 switch toggle thumb, 0 pills
//   GLASS_BAR      1 body, 1 non-thumb lens, >=0 pills (lifted tab bar / segmented)
//   GLASS_MULTI    0 or >1 bodies, 0 lenses, 0 pills (groups, split toolbars, morphing menus)
//   GLASS_EXTENDED general fallback
//   GLASS_OUTLINE  1 body in any outline (letters), read from a distance field in uLabels
//
// Functions keep a single return and set every out parameter up front. With early returns in
// \`cornerDistance\`, D3D11's compiler (FXC) emits bytecode its own validator rejects (X8000), and
// ANGLE then compiles the variant up to three times and keeps an unoptimized one. Textures have
// no mips, so textureLod reads what texture would, without gradients inside the branches.
//
// Output is premultiplied. Inside glass it is opaque; outside, shadows and the outline are
// black with the alpha that darkens whatever is behind by the right amount, so the canvas can
// sit over the live page.
precision highp float;
precision highp int;

#ifdef GLASS_OUTLINE
#define GLASS_SINGLE
#endif
#ifdef GLASS_COMPACT_BAR
#define GLASS_PILLS
float lensSelection = 0.0;
vec2 lensLabelAt;
#endif

out vec4 outColor;

uniform vec4 uFragToLocal;
// local to the backdrop's uv and to the frost's uv: uv = local * xy + zw
uniform vec4 uLocalToBackdrop;
uniform vec4 uLocalToFrost;
// local CSS px per output pixel, the width of the anti-aliasing ramp
uniform float uPixel;

uniform sampler2D uBackdrop;
uniform sampler2D uFrost;
uniform int uFrosted;
// 1 / the gamma the frost was averaged in

uniform sampler2D uLabels;
uniform int uLabeled; // 0 none, 1 native colors, 2 moving selection accent, -1 selection without labels
uniform vec4 uSelectionColor;
uniform vec4 uLabelMap;

const int MAX_SHAPES = 8;
uniform int uBodyEnd;
uniform int uLensEnd;
uniform int uLensKind; // 0 other lens, 1 slider, 2 switch, 3 tab
uniform float uLensExpansion;
uniform int uPillEnd;
// center, half size
uniform vec4 uBox[MAX_SHAPES];
// clockwise from the top left
uniform vec4 uRadii[MAX_SHAPES];
// precomputed axis split coordinates per shape: (splitLeft, splitRight, splitTop, splitBottom)
uniform vec4 uSplits[MAX_SHAPES];
// lift, magnify, alpha, merge radius with the shapes before it in its group
uniform vec4 uShape[MAX_SHAPES];
// straight RGBA, alpha 0 for none
uniform vec4 uShapeTint[MAX_SHAPES];
uniform float uShapeLight[MAX_SHAPES];
// Light around a mouse press: where, and how strong
uniform vec3 uShapeGlow[MAX_SHAPES];
// 0 for circular corners, 1 for continuous ones
uniform float uSmoothing[MAX_SHAPES];

// 1 for dark glass, then the rim's bend: depth it runs (CSS px), inward pull at the edge as a
// share of the corner radius, and the falloff's power
uniform vec4 uOptics;
// 1 for iPhone glass, which takes tints in its own way
uniform float uTouch;
// The color spilling onto the rim from outside, the dimming layer between the backdrop and the glass (0..1, clear
// glass over bright content), and the shadow's alpha
uniform vec4 uParams;
// The face's tone on luma: lift, gain, highlight compression, saturation
uniform vec4 uFace;
// Edge light: added, multiplied; the outer line: strength, cosine where it ends
uniform vec4 uLighting;
// The refracted image's sharp share, then the unrefracted veil over it: lighten (above 0) or
// darken (below 0), and cover, then how far apart the veil reads the frost
uniform vec4 uSharp;
// The light: its axis on screen (y down) and the strength of specular glass's highlight (0: none)
uniform vec2 uLight;
uniform vec4 uTint;
// How far a sheet has turned from glass into a solid page: white, or near black on dark glass
uniform float uSolid;
// x, y, sigma, spread
uniform vec4 uShadow;
uniform float uOpacity;

struct Field {
  float d;
  vec2 n;
  vec2 c;
  vec2 h;
  // the corner radius where the point is
  float r;
  float alpha;
  float lift;
  float magnify;
  float light;
  float glow;
  vec4 tint;
  // how far from the point it looks through the glass
  vec2 look;
};

#include "corners.glsl"

Corner shapeCorner(int i, vec2 p) {
  return cornerOf(p, uBox[i], uRadii[i], uSplits[i], uSmoothing[i]);
}

// The tip of an iPhone's popover: a square standing on its corner, rounded by the negative of its
// radii. Its box is as wide and tall as the square before rounding.
bool pointed(int i) {
  return uRadii[i].x < 0.0;
}
float tipDistance(int i, vec2 p, out vec2 n) {
  vec2 q = p - uBox[i].xy;
  vec2 way = vec2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);
  q = abs(q);
  float r = -uRadii[i].x;
  float a = max(uBox[i].z - r * 1.41421356, 1e-3);
  float t = clamp((q.y - q.x + a) / (2.0 * a), 0.0, 1.0);
  vec2 off = q - vec2(a * (1.0 - t), a * t);
  float past = q.x + q.y - a;
  float far = length(off);
  n = way * (far > 1e-3 && past > 0.0 ? off / far : vec2(0.70710678));
  // Its sides are lit and outlined as if they stood steeper than they do.
  n = normalize(n * vec2(2.0, 1.0));
  return (past > 0.0 ? far : -far) - r;
}

#ifdef GLASS_OUTLINE
vec3 outlineAt(vec2 p) {
  return textureLod(uLabels, 0.5 + 0.5 * (p - uBox[0].xy) / uBox[0].zw, 0.0).xyz;
}
#endif

// The same distance as cornerDistance, without the normal.
float shapeDistanceOnly(int i, vec2 p) {
#ifdef GLASS_OUTLINE
  return outlineAt(p).x;
#else
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  vec2 n;
  if (pointed(i)) return tipDistance(i, p, n);
#endif
  Corner c = shapeCorner(i, p);
  float d = c.edge;
  if (inCurve(c)) {
    if (circular(c)) {
      d = max(c.span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      d = max((c.span - curve.x) * inversesqrt(1.0 + curve.y * curve.y), c.edge);
    }
  }
  return d;
#endif
}

float glowAt(int i, vec2 p) {
  vec3 glow = uShapeGlow[i];
  if (glow.z <= 0.0) return 0.0;
  vec2 from = (p - glow.xy) / 40.0;
  return glow.z * exp(-0.5 * dot(from, from));
}

Field shapeField(int i, vec2 p) {
  Field f;
  f.look = vec2(0.0);
#ifdef GLASS_OUTLINE
  vec3 edge = outlineAt(p);
  f.d = edge.x;
  f.n = edge.yz;
  f.r = uRadii[0].x;
#else
  Corner c = shapeCorner(i, p);
  f.d = cornerDistance(c, uOptics.y, f.n);
  f.r = c.quadrant;
#endif
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (pointed(i)) {
    // One outline with the panel: inside, the nearest edge is a side of the tip or the corner where
    // that side leaves the panel, so nothing shows where the two pieces meet.
    vec2 rel = uBox[i].xy - uBox[0].xy;
    bool upright = abs(rel.y) - uBox[0].w > abs(rel.x) - uBox[0].z;
    vec2 q = p - uBox[i].xy;
    float way = sign(upright ? rel.y : rel.x);
    float along = upright ? q.x : q.y;
    float side = along < 0.0 ? -1.0 : 1.0;
    vec2 at = vec2(abs(along), (upright ? q.y : q.x) * way);
    float rim = upright ? uBox[0].w - abs(rel.y) : uBox[0].z - abs(rel.x);
    vec2 corner = at - vec2(max(uBox[i].z - abs(rim), 0.0), rim);
    float middle = upright ? uBox[0].w : uBox[0].z;
    f.d = tipDistance(i, p, f.n);
    vec2 n = upright ? f.n : f.n.yx;
    if (at.y < rim - middle) {
      // Past the panel's middle its other edge is nearer, and past that nothing is glass.
    } else if (corner.y < 0.0 && corner.x > 0.0) {
      f.d = max(f.d, corner.x);
    } else if (corner.x <= 0.0 && corner.y < corner.x) {
      f.d = -min(length(corner), middle);
      n = f.d < -1e-3 ? corner / f.d * vec2(side, way) : vec2(0.0, way);
    } else if (at.y < 0.0) {
      // Its square's other half lies inside the panel: only the two outer sides are edges.
      f.d = (at.x + at.y - uBox[i].z) * 0.70710678;
      n = normalize(vec2(2.0 * side, way));
    }
    // Deeper in, its two halves look the same way as the panel's edge does.
    n = normalize(vec2(n.x * (1.0 - smoothstep(1.0, 7.0, -f.d)), n.y));
    f.n = upright ? n : n.yx;
    f.r = shapeCorner(0, p).quadrant;
  }
#endif
#ifdef GLASS_OUTLINE
  // A stroke is as deep as it is wide, wherever it runs.
  f.c = p;
  f.h = vec2(f.r);
#else
  int own = i;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (pointed(i)) own = 0;
#endif
  f.c = uBox[own].xy;
  f.h = uBox[own].zw;
#endif
  f.lift = uShape[i].x;
  f.magnify = uShape[i].y;
  f.alpha = uShape[i].z;
  f.light = uShapeLight[i];
  f.glow = glowAt(i, p);
  f.tint = uShapeTint[i];
  return f;
}

#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Polynomial smooth-min. Every attribute blends with the same share, so the refraction of
// the melted shape stays continuous where two shapes meet.
float shareOf(float a, float b, float k) {
  return k > 1e-3 ? clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0) : (a <= b ? 1.0 : 0.0);
}

// A group is never empty (to > from). Keeping a single shapeField call site avoids duplicating
// the corner SDF twice in HLSL/FXC, which halves shader compile time.
Field groupField(int from, int to, vec2 p) {
  Field a;
  a.d = 1e6;
  a.n = vec2(0.0, -1.0);
  a.c = vec2(0.0);
  a.h = vec2(1.0);
  a.r = 0.0;
  a.alpha = 0.0;
  a.lift = 0.0;
  a.magnify = 1.0;
  a.light = 0.0;
  a.glow = 0.0;
  a.tint = vec4(0.0);
  a.look = vec2(0.0);
  for (int i = from; i < to; i += 1) {
    Field b = shapeField(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a.d, b.d, k);
      a.d = mix(b.d, a.d, s) - k * s * (1.0 - s);
      a.n = mix(b.n, a.n, s);
      a.c = mix(b.c, a.c, s);
      a.h = mix(b.h, a.h, s);
      a.r = mix(b.r, a.r, s);
      a.alpha = mix(b.alpha, a.alpha, s);
      a.lift = mix(b.lift, a.lift, s);
      a.magnify = mix(b.magnify, a.magnify, s);
      a.light = mix(b.light, a.light, s);
      a.glow = mix(b.glow, a.glow, s);
      a.tint = mix(b.tint, a.tint, s);
      a.look = mix(b.look, a.look, s);
    }
  }
  float length2 = dot(a.n, a.n);
  a.n = length2 > 1e-8 ? a.n * inversesqrt(length2) : vec2(0.0, -1.0);
  return a;
}

float groupDistance(int from, int to, vec2 p) {
  float a = 1e6;
  for (int i = from; i < to; i += 1) {
    float b = shapeDistanceOnly(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a, b, k);
      a = mix(b, a, s) - k * s * (1.0 - s);
    }
  }
  return a;
}
#endif

float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float e = 1.0 - 1.0 / (t * t * t * t);
  return 0.5 * (1.0 + sign(x) * e);
}

#include "lighting.glsl"

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// Apple mixes the glass in Display P3, so a pure sRGB color keeps some of its other channels:
// green glass over (0, 255, 63) reads (73, 255, 87). Grays are the same in both.
const mat3 TO_P3 = mat3(0.8224621, 0.0331941, 0.0170827, 0.1775380, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
const mat3 FROM_P3 = mat3(1.2249401, -0.0420569, -0.0196376, -0.2249404, 1.0420571, -0.0786361, 0.0, 0.0, 1.0982735);
const vec3 LUMA_P3 = vec3(0.2290, 0.6917, 0.0793);
vec3 linearOf(vec3 v) {
  return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(0.04045, v));
}
vec3 gammaOf(vec3 v) {
  return mix(v * 12.92, 1.055 * pow(v, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, v));
}

vec3 toP3(vec3 v) {
  return gammaOf(clamp(TO_P3 * linearOf(clamp(v, 0.0, 1.0)), 0.0, 1.0));
}
// Pure colors land below zero in sRGB. Light laid on them has to start from there.
vec3 pastSrgb(vec3 v) {
  vec3 c = FROM_P3 * linearOf(max(v, 0.0));
  return sign(c) * gammaOf(abs(c));
}
vec3 fromP3(vec3 v) {
  return gammaOf(clamp(FROM_P3 * linearOf(max(v, 0.0)), 0.0, 1.0));
}

// The frost is kept in P3: colors have to be mixed there too, or orange blurred into teal loses
// its red. (Measured over stripes at five positions of the system's slider.)
vec3 frostAt(vec2 local) {
  return textureLod(uFrost, local * uLocalToFrost.xy + uLocalToFrost.zw, 0.0).rgb;
}

// The backdrop with the slight softness sharp glass has: half a point.
vec3 softAt(vec2 local) {
  // An edge fades over two pixels of a Retina display, a quarter and then three. (Measured on macOS 27.3.)
  return 0.25 * (sharpAt(local + vec2(0.25, 0.25)) + sharpAt(local + vec2(-0.25, 0.25))
               + sharpAt(local + vec2(-0.25, -0.25)) + sharpAt(local + vec2(0.25, -0.25)));
}

vec3 behindAt(vec2 local) {
  if (uFrosted == 1) return fromP3(frostAt(local));
  return softAt(local);
}

// A haze too narrow for the frost's cells: a Gaussian of 2.25 px, from samples along a spiral. Too few
// of them show as separate copies of the text behind: 16 did, under a tab bar's selection.
vec3 hazeAt(vec2 local, float r, int count) {
  vec3 sum = vec3(0.0);
  vec2 way = vec2(1.0, 0.0);
  for (int i = 0; i < 64; i += 1) {
    if (i >= count) break;
    float far = 2.25 * r * sqrt(-2.0 * log(1.0 - 0.97 * (float(i) + 0.5) / float(count)));
    sum += sharpAt(local + way * far);
    way = vec2(-0.737369 * way.x - 0.675490 * way.y, 0.675490 * way.x - 0.737369 * way.y);
  }
  return sum / float(count);
}

// The veil's wider frost: four reads of the one frost, which spread it from 5 to about 11.
vec3 veilAt(vec2 local) {
  float r = uSharp.w;
  return 0.25 * (frostAt(local + vec2(r, 0.0)) + frostAt(local - vec2(r, 0.0))
               + frostAt(local + vec2(0.0, r)) + frostAt(local - vec2(0.0, r)));
}

// The direction the rim bends light in. Corners turn it earlier than the outline itself does,
// as a circle about half as large again would (measured on nine shapes). Capsules and circles already are that circle.
vec2 bendNormal(vec2 p, Field f) {
#ifdef GLASS_OUTLINE
  return f.n;
#endif
  float R = min(1.55 * f.r, min(f.h.x, f.h.y));
  vec2 rel = p - f.c;
  vec2 q = abs(rel) - f.h + R;
  if (min(q.x, q.y) <= 0.0) return f.n;
  return normalize(q) * vec2(rel.x < 0.0 ? -1.0 : 1.0, rel.y < 0.0 ? -1.0 : 1.0);
}

// How far the selected tab's pill covers this point: it hazes what the bar shows sharply.
float pillHaze = 0.0;

// What the glass transmits, in P3: the image bent to \`at\`, under a veil of unbent frost at \`p\`.
// Every step has one call site: shaders are inlined whole, and drivers take hundreds of
// milliseconds to build one that repeats its samples in every branch.
// \`deep\` is how far in \`at\` lies: 0 at the edge, 1 in the middle.
vec3 transmitted(vec2 at, vec2 p, float detail, float deep) {
  float share = max(uSharp.x, detail);
  // From sharp through haze to frost as glass grows. \`haze\` is its share of the sharp image.
  float haze = uSharp.z;
  float width = 1.0;
  float frost = 0.0;
  if (uFrosted == 1) {
    haze = share >= 1.0 ? pillHaze : clamp(2.0 - 2.0 * share, 0.0, 1.0);
    if (share >= 1.0) width = 0.92;
    frost = share > 0.5 ? 0.0 : share > 1e-3 ? 1.0 - 2.0 * share : 1.0;
  }
  // Clear glass is haziest in its middle. (Measured on five shapes on macOS 27.3.)
  // An iPhone's is evenly hazy, more so but over a narrower width.
  bool even = uTouch > 0.5 && uFrosted == 0;
  if (even) {
    haze = min(1.242 * haze, 1.0);
    width = 0.6475;
  } else if (uSharp.y == 0.0) {
    haze *= 0.573 + 0.427 * deep;
  }
  vec3 seen = vec3(0.0);
  if (frost < 1.0) {
    if (haze < 1.0) seen = softAt(at) * (1.0 - haze);
    // The selection's haze is all there is over sharp glass, so it is the smoothest.
    if (haze > 0.0) seen += hazeAt(at, width, uFrosted == 1 && share >= 1.0 ? 64 : 32) * haze;
    seen = toP3(seen);
  }
  if (uFrosted == 0) return seen;
  if (frost > 0.0) seen = mix(seen, frostAt(at), frost);
  vec3 veil = veilAt(p);
  vec3 kept = uSharp.y > 0.0 ? max(seen, veil) : min(seen, veil);
  return mix(mix(seen, kept, abs(uSharp.y)), veil, uSharp.z);
}

// The face's tone, from P3 to sRGB. Dark glass first holds bright content down, keeping its color.
vec3 face(vec3 seen) {
  float l = dot(seen, LUMA_P3);
  float gray = l;
  if (uFace.z > 0.0) {
    float c = clamp(1.0 - l * uFace.z, 0.0, 1.0);
    l *= c;
    // A light sidebar holds its brightness down but not its colors.
    if (uOptics.x > 0.5) {
      seen = c * mix(vec3(gray), seen, 1.0 + 0.3 * (1.0 - c));
      gray = l;
    }
  }
  seen = clamp(vec3(uFace.x + uFace.y * l) + (seen - gray) * uFace.w, 0.0, 1.0);
  // A Mac's large light glass stops just short of white.
  if (uSharp.y > 0.0 && uTouch < 0.5) seen = min(seen, vec3(1.0 - 0.01 * uParams.x));
  return fromP3(seen);
}

// Tinted glass is a richer version of the tint, in P3. Light glass darkens it by what is behind,
// dark glass lifts it. Fitted to ten tints of NSButton's glass over black, gray and white.
const mat3 TINT_LIGHT = mat3(1.363, -0.137, -0.085, -0.343, 1.149, -0.065, -0.029, -0.041, 1.143);
const mat3 TINT_DARK = mat3(1.277, -0.038, -0.008, -0.194, 1.12, -0.072, 0.018, 0.038, 1.198);
// The iPhone's, measured on ten tints of UIButton's glass on iOS 27.3: over white, light glass is the
// tint itself, and dark glass is over black.
vec3 touchTint(vec3 tint, float behind) {
  float hi = max(tint.r, max(tint.g, tint.b));
  float lo = min(tint.r, min(tint.g, tint.b));
  float luma = dot(tint, vec3(0.2126, 0.7152, 0.0722));
  if (uOptics.x > 0.5) {
    return tint * (1.0377 - 0.2535 * behind)
      + dot(vec4(luma, hi, lo, 1.0), vec4(-0.0118, -0.026, -0.0545, 0.0056) + vec4(-0.0009, 0.2406, 0.2589, -0.0339) * behind);
  }
  // Light glass darkens as what is behind it does. Reds and purples keep their richness as they darken, and
  // grays stay lighter than they were asked to be.
  float deep = (0.992 - behind) / 0.47;
  vec3 color = tint * (1.0 - 0.2085 * deep);
  float middle = 0.5 * (hi + lo) * (1.0 - 0.2085 * deep);
  color += deep * max(tint.r - tint.g, 0.0) * (0.2345 + 0.6257 * tint.b) * (color - middle);
  float gray = max(0.0, 1.0 - (hi - lo) / 0.3);
  return mix(color, vec3(luma + (1.0 - deep) * (1.0 - luma) * (0.06 + 0.47 * luma)), gray);
}
vec3 tintedP3(vec3 seen, vec4 tint) {
  float behind = dot(seen, LUMA_P3);
  if (uTouch > 0.5) return mix(seen, toP3(clamp(touchTint(tint.rgb, behind), 0.0, 1.0)), tint.a);
  vec3 base = toP3(tint.rgb);
  if (uOptics.x > 0.5) {
    base = TINT_DARK * base - 0.087;
    base += (1.0 - base) * 0.179 * behind;
  } else {
    base = TINT_LIGHT * base * (0.688 + 0.243 * behind) - 0.103 + 0.137 * behind;
  }
  // Pure tints run below zero, and the rim light starts from there, or it would gray them.
  return mix(seen, min(base, vec3(1.0)), tint.a);
}
vec3 tinted(vec3 seen, vec4 tint) {
  return fromP3(tintedP3(toP3(seen), tint));
}
#endif

// Circular cross section shared by the glass material and displacement maps.
float lensProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}

// A lifted slider thumb bends its rim inward like other clear glass. A switch's does the
// opposite: it shows everything a little smaller, and folds back over the last few points.
vec2 thumbRefraction(vec2 normal, float within, float size, float lift, bool toggle) {
  if (toggle) {
    float outward = 0.346 * max(0.5 * size - within, 0.0);
    return normal * lift * max(outward - 0.11 * size * lensProfile(within, 0.096 * size), -0.03 * size);
  }
  return normal * (-min(60.0, 0.3 * size) * lift * lensProfile(within, min(20.0, 0.18 * size) * lift));
}

// How far the rim pulls a point inward, at \`within\` px inside an edge of corner radius \`radius\`.
float rimPull(float within, float radius) {
  float band = clamp(uOptics.y, 1.0, radius);
  float depth = clamp(within / band, 0.0, 1.0);
  if (uOptics.w == 0.0) return radius * uOptics.z * lensProfile(within, band);
  // Past the band the pull is pow(0, falloff) = 0 (falloff >= 0.5): the whole interior.
  return depth < 1.0 ? radius * uOptics.z * pow(1.0 - depth, uOptics.w) : 0.0;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
bool selectionBar() {
  return uLabeled == 2 || uLabeled == -1;
}

// Keep fine strokes visible as they pass from the track into the lens.
float detailShare(float light, float tabLift) {
  float detail = 0.08 * tabLift;
  if (selectionBar()) detail = max(detail, light * (0.10 + 0.02 * tabLift));
  return detail;
}

vec3 pressLight(vec3 faceColor, float light, float tabLift) {
  // SwiftUI regular glass, mouse down. Constant sRGB offset in both appearances.
  if (light < 0.0) {
    float offset = (uOptics.x > 0.5 ? 20.0 : -20.0) / 255.0;
    return clamp(faceColor - light * offset, 0.0, 1.0);
  }
  float dark = selectionBar() ? mix(0.14, 0.22, tabLift) : 0.18;
  return faceColor + (1.0 - faceColor) * light * (uOptics.x > 0.5 ? dark : 0.3);
}

// A finger on an iPhone's glass makes its color richer and lights it around the finger. \`light\` is
// how far the press is, \`near\` the share of it left here.
vec3 touchGlow(vec3 faceColor, float light, float near) {
  if (light <= 0.0) return faceColor;
  vec3 rich = mix(vec3(dot(faceColor, vec3(0.2126, 0.7152, 0.0722))), faceColor, 1.0 + 0.26 * light) + 0.041 * light;
  rich = clamp(rich, 0.0, 1.0);
  return rich + (1.0 - rich) * near * 0.375;
}

// The light around a mouse press, filmed on macOS 27.3 over grays from 30 to 225: the face
// (with its shade, if held) times a gain plus an offset, the same on regular and clear glass.
// Over color it also takes the color further from gray.
vec3 mouseGlow(vec3 faceColor, float glow) {
  if (glow <= 0.0) return faceColor;
  faceColor = mix(vec3(dot(faceColor, vec3(0.2126, 0.7152, 0.0722))), faceColor, 1.0 + 0.25 * glow);
  return uOptics.x > 0.5 ? faceColor * (1.0 + 0.288 * glow) + 0.041 * glow
                         : faceColor * (1.0 + 0.067 * glow) + 0.0325 * glow;
}

// Color beside a large panel tints it faintly, to about 30 px away and nearly as deep. (Measured on
// macOS 27.3 beside a blue block 4, 12, 24 and 40 px off, over white, gray and black.)
const float HAZE_DEPTH = 24.0;
vec3 colorHaze(vec3 lit, vec2 p, vec2 n, float within) {
  vec2 from = p + n * 0.5 * within;
  vec3 beside = fromP3(0.3 * frostAt(from + n * 12.0) + 0.7 * frostAt(from + n * 26.0));
  vec3 color = beside - min(beside.r, min(beside.g, beside.b));
  color -= 0.4 * dot(color, vec3(1.0 / 3.0));
  return clamp(lit + 0.07 * uParams.x * (1.0 - within / HAZE_DEPTH) * color, 0.0, 1.0);
}

vec3 solidified(vec3 color) {
  return mix(color, uOptics.x > 0.5 ? vec3(0.110, 0.110, 0.118) : vec3(1.0), uSolid);
}

// Regular glass is faintly shaded inside its edge, most under the top one: the soft outline of its
// own shape, moved down like its shadow. (Measured on macOS and iOS 27.3 over white, grays and black.)
float innerShade(vec2 p, Field f) {
#ifdef GLASS_OUTLINE
  return 0.0;
#endif
  vec2 q = abs(p - f.c - vec2(0.0, 7.0)) - f.h + f.r;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - f.r;
  return 0.02 * gaussianEdge((d + 8.5) * 0.25);
}

vec3 bodyColor(vec2 p, Field f, float tabLift) {
  float within = max(-f.d, 0.0);
  float halfMin = min(f.h.x, f.h.y);
  float radius = max(uOptics.w == 0.0 ? halfMin : min(f.r, halfMin), 1.0);
  float pull = rimPull(within, radius);
  vec2 at = f.c + (p - f.c) / max(f.magnify, 1e-3);
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  at += f.look;
#endif
  vec3 seen = transmitted(pull > 0.0 ? at - bendNormal(p, f) * pull : at, at, detailShare(f.light, tabLift), min((within + pull) / max(halfMin, 1.0), 1.0));
  // The outermost point of regular glass also shows what lies just outside it.
  if (uFrosted == 1 && within < 1.0) {
    float outer = max(16.0, halfMin * 0.5) * lensProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, frostAt(at + f.n * outer), 0.6 * (1.0 - within));
  }
  seen = face(seen * (1.0 - uParams.y));
  vec3 lit;
  if (max(uTint.a, f.tint.a) > 0.0) {
    // The light is added before the color is clipped, or it would gray the edge of a strong tint.
    seen = toP3(seen);
    if (uTint.a > 0.0) seen = tintedP3(seen, uTint);
    if (f.tint.a > 0.0) seen = tintedP3(seen, f.tint);
    if (uTouch < 0.5) seen = mouseGlow(pressLight(seen, f.light, tabLift), f.glow);
    // An iPhone's deepens the glass's own color, unless that is clear; a Mac's is whiter.
    bool touch = uTouch > 0.5;
    vec2 light = touch && uLighting.w < 0.0 ? (uOptics.x > 0.5 ? vec2(0.04, 0.232) : vec2(0.094, 0.226))
      : uLighting.w < 0.0 ? vec2(mix(0.132, 0.155, uOptics.x), 0.0) : uLighting.xy;
    lit = max(edgeLight(pastSrgb(seen), f.n, f.d, touch ? 1.0 : (uOptics.x > 0.5 ? 1.06 : 1.45), light, touch && uLighting.w < 0.0 ? 1.0 : uParams.w), 0.0);
    seen = fromP3(seen);
    if (touch) {
      vec3 held = touchGlow(seen, f.light, f.glow);
      lit += held - seen;
      seen = held;
    }
  } else {
    seen = uTouch > 0.5 ? touchGlow(seen, f.light, f.glow) : mouseGlow(pressLight(seen, f.light, tabLift), f.glow);
    if (uLighting.w < 0.0) seen *= 1.0 - innerShade(p, f);
    lit = edgeLight(seen, f.n, f.d, 1.0, uLighting.xy, uParams.w);
  }
  if (uSolid > 0.0) {
    seen = solidified(seen);
    lit = solidified(lit);
  }
  if (uParams.x > 0.0 && uFrosted == 1 && within < HAZE_DEPTH) lit = colorHaze(lit, p, f.n, within);
  // The lens compresses the bar's hairline into a much smaller footprint.
  return mix(lit, seen, 0.22 * tabLift);
}

#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
// The selected tab's pill deepens the bar under it, richer in color. Measured from UITabBar over
// eight flat colors: 1.13x - 0.195 on light glass, 0.87x - 0.069 on dark.
vec3 settledTab(vec3 body) {
  vec3 seen = toP3(body);
  float l = dot(seen, LUMA_P3);
  vec3 k = uOptics.x > 0.5 ? vec3(-0.069, 0.868, 1.33) : vec3(-0.195, 1.13, 1.151);
  return fromP3(clamp(k.x + k.y * l + (seen - l) * k.z, 0.0, 1.0));
}

vec4 pillsAt(vec2 p, out float selected, out float settled) {
  selected = 0.0;
  settled = 0.0;
  vec4 sum = vec4(0.0);
#if defined(GLASS_PILLS) && !defined(GLASS_COMPACT_BAR)
  const int firstPill = 1;
#else
  int firstPill = uLensEnd;
#endif
  for (int i = firstPill; i < uPillEnd; i += 1) {
    float mask = coverage(shapeDistanceOnly(i, p));
    float c = mask * uShape[i].z;
    if (c <= 0.0) continue;
    // A hover pill, when present, precedes the selection. Only the selection
    // changes the ink. Its mask remains solid during the glass handoff.
    if (i == uPillEnd - 1) selected = mask;
    vec4 tint = uShapeTint[i].a > 0.0 ? uShapeTint[i] : (uOptics.x > 0.5 ? vec4(1.0, 1.0, 1.0, 0.12) : vec4(0.0, 0.0, 0.0, 0.075));
    // The same whether the bar's labels are in the glass or on the page, which can change hands.
    if (i == uPillEnd - 1 && selectionBar() && uShapeTint[i].a == 0.0) {
      settled = c;
      continue;
    }
    // On light glass the pill is a touch lighter at the top, like a lit groove.
    float lift = uOptics.x > 0.5 ? 1.0 : 1.0 + 0.17 * clamp(-(p.y - uBox[i].y) / max(uBox[i].w, 1.0), -1.0, 1.0);
    vec4 ink = vec4(clamp(tint.rgb * lift, 0.0, 1.0) * tint.a, tint.a) * c;
    sum = ink + sum * (1.0 - ink.a);
  }
  return sum;
}
#endif

vec3 labelOver(vec3 body, vec4 label, float selected) {
  if (uLabeled == 2) {
    vec3 ink = uSelectionColor.rgb;
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    label.rgb = mix(label.rgb, ink * label.a, selected * uSelectionColor.a);
  }
  return label.rgb + body * (1.0 - label.a);
}

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_COMPACT_BAR)
// The glass and the selected content each sample a different pair of
// nested displacement maps. The 36pt backdrop is fixed to the page.
vec2 tabRay(vec2 p, vec2 n, float within, float size, float lift, out float spread) {
  float curve = lensProfile(within, min(0.1 * size, 20.0) * lift);
  float inner = min(60.0, 0.15 * size) * lift * curve;
  float below = 9.0 * uLensExpansion * lensProfile(within + inner, 36.0);
  spread = 0.05 + (0.15 + 0.75 * uPixel) * curve;
  return p + n * (below * lift - inner);
}

vec2 tabContent(vec2 p, vec2 n, float within, float size, float lift, vec2 center, float magnify) {
  float material = 0.2 * size * lift * lensProfile(within, 0.16 * size);
  float content = 17.5 * lift * lensProfile(within + material, 11.2);
  return center + (p - n * (material + content) - center) / max(magnify, 1e-3);
}

// Where the lens clears the track, the far edge catches a soft reflection
// opposite the light. Leave the track and the label out of this reflection.
vec3 lensBackdrop(vec2 p, vec2 n, float tabLift) {
  float light = mix(0.064, 0.054, uOptics.x) * tabLift * max(-dot(n, uLight), 0.0);
  return mix(sharpAt(p), vec3(1.0), light);
}
#endif

vec4 groundAt(vec2 p, bool includeLabels, float spread, float tabLift) {
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (uBodyEnd <= 0) return vec4(0.0);
#endif
  vec3 body = vec3(0.0);
  float cover = 0.0;
  float dark = 0.0;
  float selected = 0.0;
  float settled = 0.0;
  vec4 ink = vec4(0.0);
  Field f = Field(1e6, vec2(0.0, -1.0), vec2(0.0), vec2(1.0), 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, vec4(0.0), vec2(0.0));
  // A lone body's distance is never less than how far the point is outside its box.
  vec2 outBox = abs(p - uBox[0].xy) - uBox[0].zw;
#if (defined(GLASS_SINGLE) || defined(GLASS_PILLS)) && !defined(GLASS_OUTLINE)
  // Deep inside an opaque lone body (clear of all corner transitions, rim pull, shade depth, and
  // AA ramp): distance is strictly <= -safeD, so cover = 1, hairline = 0, shadow is occluded,
  // rimPull = 0, and finish is identity. Skip SDF, normal, hairline, shadow and finish.
  vec2 inBox = -outBox;
  float safeD = max(max(uParams.x > 0.0 ? HAZE_DEPTH : EDGE_DEPTH, uOptics.y), 0.8 * uPixel) + 0.0625;
  if (uShape[0].z >= 1.0 && min(inBox.x, inBox.y) > safeD) {
    float rMax = max(max(uRadii[0].x, uRadii[0].y), max(uRadii[0].z, uRadii[0].w));
    float reach = rMax * (1.0 + SQUIRCLE);
    if ((inBox.x > rMax && inBox.y > rMax) || inBox.x > reach || inBox.y > reach) {
      f.c = uBox[0].xy;
      f.h = uBox[0].zw;
      f.r = rMax;
      f.d = -min(inBox.x, inBox.y);
      f.alpha = 1.0;
      f.magnify = uShape[0].y;
      f.light = uShapeLight[0];
      f.glow = glowAt(0, p);
      f.tint = uShapeTint[0];
      cover = 1.0;
    }
  }
#endif
  if (cover <= 0.0) {
    // Beyond the hairline and the refracted footprint only the shadow remains.
    float reach = (uParams.w > 1.5 ? 1.5 : HAIRLINE_WIDTH) + 2.0 * uPixel + spread + 0.0625;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
    bool outsideLone = max(outBox.x, outBox.y) > reach;
#else
    bool outsideLone = uBodyEnd == 1 && max(outBox.x, outBox.y) > reach;
#endif
    if (outsideLone) {
      f.alpha = uShape[0].z;
    } else {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      f = shapeField(0, p);
#else
      f = groupField(0, uBodyEnd, p);
#endif
      // A refracted ray covers a wider footprint on the underlying bar. Fade
      // its silhouette across that footprint to avoid a hard RGB contour.
      float footprint = 0.55 * uPixel + spread;
      cover = (1.0 - smoothstep(-footprint, footprint, f.d)) * f.alpha;
    }
    float shade = 0.0;
    if (uParams.z > 0.0 && cover < 1.0) {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      float castDistance = shapeDistanceOnly(0, p - uShadow.xy) - uShadow.w;
#else
      float castDistance = groupDistance(0, uBodyEnd, p - uShadow.xy) - uShadow.w;
#endif
      shade = uParams.z * (uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance));
    }
    if (!outsideLone) {
      dark = edgeLine(p, f.n, f.d, uParams.w, (1.0 - uParams.y) * (1.0 - shade)) * f.alpha * (uPixel / (uPixel + spread));
      dark *= 1.0 - 0.8 * tabLift;
    }
    // The shadow fills the remaining area outside both the face and the hairline.
    dark += (1.0 - cover - dark) * shade * f.alpha;
  }
  // Light tinted glass ends in a darker line of its own color, all the way round.
  float tint = uOptics.x > 0.5 ? 0.0 : max(uTint.a, f.tint.a);
  float line = 0.0;
  if (tint > 0.0 && spread == 0.0) {
    // On an iPhone a slanted line is spread over more pixels, as they are wider across (see \`edgeLine\`).
    float outer = uTouch > 0.5 ? (f.d - 0.54) / (abs(f.n.x) + abs(f.n.y)) : f.d - 0.5;
    line = tint * (coverage(outer) - coverage(f.d)) * f.alpha;
  }
  if (max(cover, line) > 0.0) {
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    if (cover > 0.0) {
      ink = pillsAt(p, selected, settled);
      pillHaze = settled;
    }
#endif
    vec3 rim = vec3(0.0);
    // The line's color first, then the face: one call site for both.
    for (int part = line > 0.0 ? 0 : 1; part < (cover > 0.0 ? 2 : 1); part += 1) {
      Field g = f;
      if (part == 0) g.d = -EDGE_DEPTH;
      body = bodyColor(p, g, tabLift);
      if (part == 0 && uTouch > 0.5) {
        // Over black it is the same all the way round, over white it nearly goes at the top and bottom.
        float under = dot(sharpAt(p), LUMA);
        float dim = 0.118 + under * mix(0.091 - 0.142 * under, -0.044 - 0.056 * under, abs(f.n.y));
        vec3 take = vec3(dim);
        // On light glass colored blue, green or yellow it takes most from the strongest part of
        // the color, or a blue button gets a bluer line. (Five tints of UIButton's glass.)
        if (uTint.a > 0.0 && uOptics.x < 0.5)
          take *= 1.0 + 1.35 * smoothstep(0.25, 0.45, body.g) * (body - 0.5);
        rim = max(body - take, 0.0);
      } else if (part == 0) rim = (0.79 + 0.07 * abs(f.n.y)) * body;
    }
    if (line > 0.0) {
      if (cover <= 0.0) body = vec3(0.0);
      body = (body * cover + rim * line) / (cover + line);
      cover += line;
      dark *= 1.0 - tint;
    }
  }
  if (cover > 0.0) {
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    if (settled > 0.0) body = mix(body, settledTab(body), settled);
    body = ink.rgb + body * (1.0 - ink.a);
#ifdef GLASS_COMPACT_BAR
    selected = max(selected, lensSelection);
#endif
#endif
    if (includeLabels && uLabeled > 0) {
#ifdef GLASS_COMPACT_BAR
      vec2 labelAt = lensLabelAt;
#else
      vec2 labelAt = p;
#endif
      vec4 label = textureLod(uLabels, labelAt * uLabelMap.xy + uLabelMap.zw, 0.0);
      body = labelOver(body, label, selected);
    }
  }
  return vec4(body * cover, cover + dark);
}
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
vec4 composeThumb(vec2 p) {
#ifdef GLASS_SWITCH
  const bool toggle = true;
#else
  const bool toggle = false;
#endif
  // An iPhone's segmented control lifts into a lens as clear as a switch's.
  bool clear = toggle || uLensKind == 4;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.glow = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  bool skipLoneResting = false;
  if (uShape[0].x <= 0.0) {
    vec2 outLens = abs(p - uBox[0].xy) - uBox[0].zw;
    skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
  }
  if (!skipLoneResting) {
    f = shapeField(0, p);
    // The hairline sits within the measured diameter.
    f.d += 0.5;
    cover = coverage(f.d) * f.alpha;
    halfMin = max(min(f.h.x, f.h.y), 1.0);
    lift = clamp(f.lift, 0.0, 1.0);
  }

  float ring = 0.0;
  if (lift > 0.0) {
    float sigma = mix(1.0, 3.0, lift);
    float drop = shapeDistanceOnly(0, p - vec2(0.0, 8.0));
    // The shadow is a ring, and the clear thumb shows the part of it that lies underneath.
    ring = thumbShadow(drop, sigma, clear) * lift * (clear && !toggle ? 0.3 : 1.0);
    shade = clamp(ring * f.alpha * (1.0 - cover), 0.0, 1.0);
    shade += thumbOutline(p, f.n, f.d) * lift * f.alpha * (1.0 - shade) * (clear && !toggle ? 0.6 : 1.0);
  }

  vec4 result = vec4(0.0, 0.0, 0.0, shade);
  if (cover <= 0.0) return result;

  float within = max(-f.d, 0.0);
  float size = 2.0 * halfMin;
  vec3 seen = vec3(0.0);
  if (f.tint.a < 1.0) {
    vec2 shift = thumbRefraction(f.n, within, size, lift, toggle);
    vec2 image = f.c + (p - f.c) / max(f.magnify, 1e-3);
    vec2 at = image + shift;
    seen = sharpAt(at);
    // Seven images side by side along the rim, red to blue, fading out over its outer third.
    float split = clear ? clamp(1.07 - within / (0.398 * halfMin), 0.0, 1.0) * lift : 0.0;
    if (split > 0.0) {
      vec2 stepAt = mat2(0.312, -0.523, -1.053, -0.158) * f.n * (size * lift / 39.0);
      vec3 sum = vec3(0.0, seen.g * 3.0, 0.0);
      for (int i = 1; i <= 3; ++i) {
        float k = float(i);
        // An image taken from past the rim is dimmer. That leaves the rim brown where blue is
        // lost and cyan where red is, by turns around the four corners.
        float past = 0.6 * k * dot(stepAt, f.n);
        vec3 warm = sharpAt(at + k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, past - within));
        vec3 cool = sharpAt(at - k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, -past - within));
        sum += vec3(k * warm.r, (3.0 - k) * (warm.g + cool.g), k * cool.b);
      }
      seen = mix(seen, sum / vec3(6.0, 9.0, 6.0), split);
    }
    seen = thumbGlass(seen, clear) * (1.0 - ring);
  }
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  seen = thumbLight(seen, f.n, within, lift, toggle);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED)
// The label sits above the bar. Integrate overlapping wavelength bands along
// the refracted footprint, carrying each sample's coverage with its color.
vec3 lensLabels(vec3 body, vec2 at, vec2 spread) {
  vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
  vec3 center = labelOver(body, textureLod(uLabels, uv, 0.0), 1.0);
  if (dot(spread, spread) < 0.01 * uPixel * uPixel) return center;
  // Sample a finite aperture across the spectrum. Stagger the pairs so
  // strokes perpendicular to the dispersion soften at the rim too.
  vec2 stepUV = spread * uLabelMap.xy / 3.0;
  vec2 crossUV = vec2(-spread.y, spread.x) * uLabelMap.xy * 0.19;
  vec3 lo = labelOver(body, textureLod(uLabels, uv - stepUV - crossUV, 0.0), 1.0);
  vec3 hi = labelOver(body, textureLod(uLabels, uv + stepUV + crossUV, 0.0), 1.0);
  vec3 amber = labelOver(body, textureLod(uLabels, uv - 2.0 * stepUV + crossUV, 0.0), 1.0);
  vec3 cyan = labelOver(body, textureLod(uLabels, uv + 2.0 * stepUV - crossUV, 0.0), 1.0);
  vec3 red = labelOver(body, textureLod(uLabels, uv - 3.0 * stepUV, 0.0), 1.0);
  vec3 blue = labelOver(body, textureLod(uLabels, uv + 3.0 * stepUV, 0.0), 1.0);
  // Average light in approximate linear space. Each channel sums to one.
  vec3 energy = red * red * vec3(0.18, 0.0, 0.0) + amber * amber * vec3(0.36, 0.06, 0.0)
              + lo * lo * vec3(0.32, 0.25, 0.01) + center * center * vec3(0.13, 0.38, 0.09)
              + hi * hi * vec3(0.01, 0.25, 0.27) + cyan * cyan * vec3(0.0, 0.06, 0.39)
              + blue * blue * vec3(0.0, 0.0, 0.24);
  return sqrt(energy);
}

// Evaluates both the underlying ground and any lens above it using a single groundAt() call site
// so HLSL/FXC compiles one copy of groundAt instead of four, while skipping the unrefracted
// ground evaluation whenever a lens covers the pixel completely and skipping refracted ground
// taps whenever an opaque thumb tint covers them completely.
vec4 composeWithLens(vec2 p) {
#ifdef GLASS_BAR
  const bool hasLens = true;
  const bool thumb = false;
  const bool toggle = false;
#else
  bool hasLens = uLensEnd > uBodyEnd;
  bool thumb = uLensKind == 1 || uLensKind == 2;
  bool toggle = uLensKind == 2;
#endif
  bool tab = uLensKind == 3;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.glow = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  if (hasLens) {
    bool skipLoneResting = false;
#ifdef GLASS_BAR
    if (uShape[1].x <= 0.0) {
      vec2 outLens = abs(p - uBox[1].xy) - uBox[1].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#else
    if (uLensEnd - uBodyEnd == 1 && uShape[uBodyEnd].x <= 0.0) {
      vec2 outLens = abs(p - uBox[uBodyEnd].xy) - uBox[uBodyEnd].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#endif
    if (!skipLoneResting) {
#ifdef GLASS_BAR
      f = shapeField(1, p);
#else
      f = groupField(uBodyEnd, uLensEnd, p);
      // The hairline sits within the measured diameter.
      if (thumb) f.d += 0.5;
#endif
      cover = coverage(f.d) * f.alpha;
      halfMin = max(min(f.h.x, f.h.y), 1.0);
      lift = clamp(f.lift, 0.0, 1.0);
    }
  }

  // A lifted lens casts a soft ring of shadow just past its edge, and a hairline around it so
  // it floats clear of the bar on light and dark backdrops alike. At rest (no lift) or fully
  // covered, both weigh 0.
  float ring = 0.0;
  if (hasLens && lift > 0.0 && (thumb || cover < 1.0)) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 shadowPos = p - vec2(0.0, 8.0);
#ifdef GLASS_BAR
    float drop = shapeDistanceOnly(1, shadowPos);
#else
    float drop = groupDistance(uBodyEnd, uLensEnd, shadowPos);
#endif
    if (thumb) ring = thumbShadow(drop, sigma, toggle) * lift;
    float thrown = thumb ? ring : 0.1 * lift * (gaussianEdge((drop + 4.0) / sigma) - gaussianEdge(drop / sigma));
    shade = clamp(thrown * f.alpha * (1.0 - cover), 0.0, 1.0);
    // The dispersion pass adds its own outer lip after sampling this hairline.
    float line = thumb ? thumbOutline(p, f.n, f.d) * lift
                       : min((tab ? (uTouch > 0.5 ? 0.18 : 0.3) : 1.35) * lift * hairline(p, f.n, f.d), 0.6);
    shade += line * f.alpha * (1.0 - shade);
  }

  float within = 0.0;
  float size = 2.0 * halfMin;
  vec2 image = p;
  vec2 at = p;
  float split = 0.0;
  float barEdge = 0.0;
  vec2 labelSpread = vec2(0.0);
  vec2 splitAxis = f.n;
  int taps = 0;
  if (cover > 0.0) {
    within = max(-f.d, 0.0);
    if (f.tint.a < 1.0) {
      vec2 lensShift = vec2(0.0);
      float dispersion = 0.0;
      if (!thumb && !tab) {
        // The image rolls over at the curved ends, but the flat top and
        // bottom need a shallower bend to avoid reflecting the text twice.
        float turn = smoothstep(0.0, 0.65, abs(f.n.x));
        float band = mix(0.19, 0.27, turn);
        float shoulder = max(1.0 - within / (size * band), 0.0);
        float roll = shoulder * shoulder;
        // The outermost rays curve back toward the optical centre instead
        // of continuing in a straight line along the capsule normal.
        vec2 radial = (p - f.c) / max(length(p - f.c), 1.0);
        vec2 ray = mix(f.n, radial, 0.54 * roll);
        lensShift = -ray * size * mix(0.061, 0.134, turn) * roll;
        // Fan out along the arc as well as across it. A stroke running
        // straight into the edge still splits as it wraps around the lens.
        vec2 tangent = vec2(f.n.y, -f.n.x);
        vec2 axis = tangent * (1.0 - 2.0 * smoothstep(0.1, 0.68, abs(f.n.y))) + 0.55 * f.n;
        float spread = mix(0.022, 0.044, turn) * shoulder * (0.25 + 0.75 * shoulder);
        labelSpread = axis * (size * spread * lift);
        barEdge = 1.0 - smoothstep(0.0, 0.235 * size, within);
        splitAxis = mix(f.n, tangent + f.n * dot(f.n, uLight), lift);
        dispersion = size * barEdge * (0.004 + mix(0.022, 0.032, uOptics.x) * turn);
      }
      vec2 shift = thumb ? thumbRefraction(f.n, within, size, lift, toggle) : lensShift * lift;
      split = dispersion * lift;
      image = f.c + (p - f.c) / max(f.magnify, 1e-3);
      at = image + shift;
      taps = !tab && !thumb && abs(split) > 0.10 * uPixel ? 3 : 1;
    }
  }

  // At the shoulder the background passes around the lens while the nearer
  // label curls inward.
  vec2 groundPos = at;
  float groundSpread = 0.0;
  if (tab && taps > 0) {
    at = tabContent(p, f.n, within, size, lift, f.c, f.magnify);
    groundPos = tabRay(p, f.n, within, size, lift, groundSpread);
    groundSpread *= lift;
  } else if (!thumb && taps > 0) {
    float bend = barEdge * (0.055 - 0.061 * barEdge);
    groundPos = mix(at, mix(image, p, barEdge) + f.n * (bend * size), lift);
    groundSpread = barEdge * size * 0.039 * lift;
  }
  vec4 under = vec4(0.0);
  vec3 seen = vec3(0.0);
  int firstStep = cover < 1.0 ? -1 : 0;
  for (int ch = firstStep; ch < taps; ch += 1) {
    float fringe = taps == 3 ? float(ch - 1) * split : 0.0;
    vec2 base = ch < 0 ? p : groundPos + splitAxis * fringe;
    vec4 ground = groundAt(base, ch < 0 || thumb, ch < 0 ? 0.0 : groundSpread, tab && ch >= 0 ? lift : 0.0);
    if (ch < 0) {
      under = ground;
    } else {
      vec3 g = ground.rgb;
      if (ground.a < 1.0) g += lensBackdrop(base, f.n, tab ? lift : 0.0) * (1.0 - ground.a);
      if (taps == 1) seen = g;
      else if (!thumb) {
        // Overlap the three existing rays so a bright detail beyond the
        // bar cannot break up into isolated red, green and blue pixels.
        vec3 weight = ch == 0 ? vec3(0.64, 0.18, 0.04)
                    : ch == 1 ? vec3(0.32, 0.64, 0.32) : vec3(0.04, 0.18, 0.64);
        seen += g * weight;
      } else if (ch == 0) seen.r = g.r;
      else if (ch == 1) seen.g = g.g;
      else seen.b = g.b;
    }
  }

  vec4 result = vec4(under.rgb * (1.0 - shade), under.a + shade * (1.0 - under.a));
  if (cover <= 0.0) return result;

  if (!thumb && uLabeled > 0 && taps > 0) seen = lensLabels(seen, at, labelSpread);

  if (thumb) seen = thumbGlass(seen, toggle) * (1.0 - ring);
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  if (tab) return vec4(seen * cover, cover) + result * (1.0 - cover);
#ifndef GLASS_BAR
  if (thumb) return vec4(thumbLight(seen, f.n, within, lift, toggle) * cover, cover) + result * (1.0 - cover);
#endif
  seen = finish(seen, f.n, f.d);
  // Shade the curved shoulder, leaving the flat centre and its labels clear.
  float rim = rimCoverage(-f.d, uPixel * 0.9) / max(coverage(f.d), 1e-4);
  seen *= 1.0 - barEdge * lift * mix(0.05, 0.075, uOptics.x);
  float shown = smoothstep(0.0, 0.35, lift);
  float catchLight = 0.55 + 0.45 * abs(dot(f.n, uLight.xy));
  float glint = clamp(rim * catchLight * shown, 0.0, 1.0);
  seen += (1.0 - seen) * glint * (uOptics.x > 0.5 ? 0.22 : 0.45);
  float inner = rimCoverage(-f.d - uPixel, uPixel * 0.9) / max(coverage(f.d), 1e-4);
  seen *= 1.0 - inner * shown * (uOptics.x > 0.5 ? 0.23 : 0.15);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

void main() {
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
#if defined(GLASS_COMPACT_BAR)
  // Keep a single ground evaluation and label read, even at the tab bevel.
  vec2 sampleAt = p;
  lensLabelAt = p;
  float spread = 0.0;
  float tabLift = 0.0;
  float cover = 0.0;
  float shade = 0.0;
  vec2 n = vec2(0.0, -1.0);
  float d = 1e6;
  if (uLensEnd == 2) {
    vec2 h = uBox[1].zw;
    float radius = min(h.x, h.y);
    d = cornerDistance(shapeCorner(1, p), uOptics.y, n);
    cover = coverage(d) * uShape[1].z;
    lensSelection = cover;
    float lift = uShape[1].x;
    float band = max(1.0, uBox[1].w * 0.45);
    float shoulder = 1.0 - smoothstep(0.0, band, -d);
    vec2 center = uBox[1].xy;
    vec2 image = center + (p - center) / max(uShape[1].y, 1e-3);
    sampleAt = mix(p, image - n * (shoulder * lift * band * 0.24), cover);
    lensLabelAt = sampleAt;
    if (uLensKind == 3 && cover > 0.0) {
      float size = max(2.0 * radius, 1.0);
      float within = max(-d, 0.0);
      vec2 ray = tabRay(p, n, within, size, lift, spread);
      lensLabelAt = mix(p, tabContent(p, n, within, size, lift, center, uShape[1].y), cover);
      tabLift = lift * cover;
      sampleAt = mix(p, ray, cover);
      spread *= tabLift;
    }
    shade = (1.0 - cover) * lift * uShape[1].z * 0.14 * (1.0 - smoothstep(0.0, band, d));
  }
  vec4 color = groundAt(sampleAt, true, spread, tabLift);
  color = vec4(color.rgb * (1.0 - shade), color.a + (1.0 - color.a) * shade);
  if (cover > 0.0) {
    vec3 seen = color.rgb;
    if (color.a < 1.0) seen += lensBackdrop(sampleAt, n, tabLift) * (1.0 - color.a);
    if (uLensKind != 3) {
      seen = finish(seen, n, d);
      seen += (1.0 - seen) * rimCoverage(-d, uPixel) * 0.36;
    }
    color = mix(color, vec4(seen, 1.0), cover);
  }
#elif defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
  vec4 color = composeThumb(p);
#elif defined(GLASS_BAR) || defined(GLASS_EXTENDED)
  vec4 color = composeWithLens(p);
#else
  vec4 color = groundAt(p, true, 0.0, 0.0);
#endif
  outColor = color * uOpacity;
}
`,Fi=`const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

vec3 sharpAt(vec2 local) {
  return textureLod(uBackdrop, local * uLocalToBackdrop.xy + uLocalToBackdrop.zw, 0.0).rgb;
}

// The light comes from straight above (y is down); specular glass turns the same highlights to
// \`uLight\`, so they slide around the rim toward the pointer and stay exactly as subtle.
const vec2 LIGHT_AXIS = vec2(0.0, -1.0);
const float BEVEL = 1.2;
const float SHADE_DEPTH = 18.0;
const float SHEEN_DEPTH = 6.0;
const float SHADE = 0.019;
const float HAIRLINE_WIDTH = 0.85;

const float EDGE_DEPTH = 12.0;

// Light from straight above and below, fixed to the screen: a sharp edge one point deep and a
// soft glow that fades over ten. The glow keeps to edges that face the light more squarely.
// Both are fitted to a circle of Apple's glass on black, by depth and by angle.
// \`crisp\` is the strength of its sharp part; from 2 on the glass has a popover's rim.
vec3 edgeLight(vec3 seen, vec2 n, float d, float gain, vec2 light, float crisp) {
  float within = max(-d, 0.0);
  if (within >= 8.0) return seen;
  float facing = abs(dot(n, uLight.xy));
  float narrow = clamp((facing - 0.37) / 0.63, 0.0, 1.0);
  float fade = 1.0 - within / 10.35;
  float edge = 0.84 * clamp(1.2 - within, 0.0, 1.0) * clamp((facing - 0.06) / 0.94, 0.0, 1.0);
  // It is strongest where the edge lies flat, and weakens as soon as it turns.
  edge *= 0.7 + 0.3 * smoothstep(0.92, 1.0, facing);
  edge *= min(crisp, 1.0);
  float glow = 0.227 * fade * fade * fade * narrow * narrow * narrow;
  vec3 soft = vec3(glow);
  // On an iPhone's clear glass the glow can only take up what is left to white: it fades out over bright glass.
  if (uTouch > 0.5 && uLighting.w >= 0.0) soft *= min(vec3(1.0), (1.0 - seen) / 0.39);
  vec3 lit = seen + gain * (edge + soft) * (light.x + light.y * seen);
  if (crisp > 1.5) lit += clamp(1.5 - within, 0.0, 1.0) * max(0.105 - 0.107 * seen, 0.0);
  return min(lit, vec3(1.0));
}

// The dark line in the half point outside the edge, strongest on the flanks. It darkens what is
// there in proportion, so it never turns solid over black.
// \`lit\` is what the dimming and the glass's own shadow leave of the page's light there.
float edgeLine(vec2 p, vec2 n, float d, float crisp, float lit) {
  // A pixel is wider across its corners, so a slanted line is spread over more of them.
  float soft = 1.0 / (abs(n.x) + abs(n.y));
  float band = coverage((d - 0.5) * soft) - coverage(d * soft);
  // A popover's runs all the way round, with a softer one outside it.
  if (crisp > 1.5) {
    float next = coverage((d - 1.0) * soft) - coverage((d - 0.5) * soft);
    float last = coverage((d - 1.5) * soft) - coverage((d - 1.0) * soft);
    return uOptics.x > 0.5 ? 0.82 * band + 0.17 * next + 0.03 * last : 0.27 * band + 0.12 * next + 0.04 * last;
  }
  if (band <= 0.0) return 0.0;
  float lobe;
  float luma = dot(sharpAt(p), LUMA);
  float strength = min(uLighting.z * (3.0 - 2.0 * luma), 0.58);
  // Dark glass on a Mac: its line takes more from bright pages, and more on panels than on controls.
  if (uLighting.w < 0.0 && uLighting.w > -5.0) strength = 0.45 + uLighting.z * (luma - 0.23);
  if (uTouch > 0.5) {
    // An iPhone draws it darker, and further around the corners. (Measured on iOS 27.3.)
    bool dark = uLighting.w < 0.0 && uLighting.w > -5.0;
    // It goes by the light that is really there. On dark panels it is darker still.
    luma *= lit;
    float panel = clamp((uLighting.z - 0.11) / 0.215, 0.0, 1.0);
    strength = dark ? mix(0.605, 0.67 + 0.35 * abs(luma - 0.47), panel) : 0.305 * (3.0 - 2.0 * luma);
  }
  if (uLighting.w < 0.0 && uTouch > 0.5) {
    lobe = mix(uLighting.w > -5.0 ? 0.0 : 0.31, 1.0, pow(abs(n.x), 2.5));
  } else if (uLighting.w < 0.0) {
    // Regular glass: faint around the curve, deepening only where the edge stands upright. Light
    // glass (-8) keeps a third of its line at the top, dark glass (-3) none.
    lobe = mix(0.064 * clamp(-uLighting.w - 3.0, 0.0, 5.0), 1.0, pow(abs(n.x), mix(2.3, 3.5, clamp((-uLighting.w - 3.0) * 0.2, 0.0, 1.0))));
  } else {
    lobe = clamp((abs(n.x) - uLighting.w) / (1.0 - uLighting.w), 0.0, 1.0);
    lobe /= 1.0 + 0.5 * (1.0 - lobe);
  }
  return band * lobe * strength;
}

// The lighting on a thumb: a faint shade inside the lit edge and along the flanks, a sheen
// screen-blended just inside the top and bottom, and two thin specular rims on the bevel.
vec3 finish(vec3 seen, vec2 n, float d) {
  if (d > -SHADE_DEPTH) {
    float within = max(-d, 0.0);
    float facing = dot(n, uLight.xy);
    float alignment = abs(facing);
    // Only one of the opposing lights contributes at a time.
    float shine = alignment * alignment * alignment;
    float flank = 1.0 - alignment;
    float bump = smoothstep(0.0, 7.0, within) * (1.0 - smoothstep(7.0, SHADE_DEPTH, within));
    float flankBand = 1.0 - smoothstep(5.0, 17.0, within);
    seen *= 1.0 - (SHADE * max(facing, 0.0) * bump + SHADE * flank * flankBand);
    // The caller multiplies by face coverage. Keep the highlight's weight relative to
    // the covered part of the pixel. 0.85 gives the same area as the old cos^3 bevel.
    float bevel = rimCoverage(-d, 0.85 * BEVEL) / max(coverage(d), 1e-4);
    float gleam = mix(0.198, 0.275, uOptics.x) * shine * bevel;
    float carried = 1.0 - clamp(within / SHEEN_DEPTH, 0.0, 1.0);
    float sheen = mix(0.099, 0.0825, uOptics.x) * shine * carried;
    seen += (1.0 - seen) * sheen;
    seen = min(seen + gleam, vec3(1.0));
  }
  return seen;
}

// Darken only the part of the pixel occupied by the outer hairline. Bound the opacity
// before weighting it, so shades near black cannot turn a sliver into a solid dot.
float hairline(vec2 p, vec2 n, float d) {
  float band = rimCoverage(d, HAIRLINE_WIDTH);
  float dark = 0.0;
  if (band > 0.0) {
    float flank = 1.0 - abs(dot(n, LIGHT_AXIS));
    float strength = mix(0.38, 0.46, uOptics.x) * mix(mix(0.3, 0.0, uOptics.x), 1.0, flank);
    float luma = dot(sharpAt(p), LUMA);
    dark = band * min(strength / max(luma, 0.35), 0.9);
  }
  return dark;
}

float thumbHairline(vec2 p, vec2 n, float d) {
  return min((1.45 + 0.6 * abs(n.y)) * hairline(p, n, d), 0.95);
}

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH) || defined(GLASS_EXTENDED) || defined(GLASS_BAR)
// The lifted thumbs of sliders and switches, as AppKit draws them held.

// \`drop\` is the distance to the thumb's outline moved 8 px down.
float thumbShadow(float drop, float sigma, bool toggle) {
  float ring = gaussianEdge((drop + 4.0) / sigma) - gaussianEdge(drop / sigma);
  return ring * (toggle ? 0.105 : mix(0.15, 0.4, uOptics.x));
}

// A dark line one point wide just outside the edge. It takes the same amount of light away
// whatever is behind it, so it reads on white and on color alike.
float thumbOutline(vec2 p, vec2 n, float d) {
  float band = coverage(d - 1.0) - coverage(d);
  if (band <= 0.0) return 0.0;
  float strength = mix(0.31, 0.2, abs(n.y));
  vec3 under = sharpAt(p);
  float bright = 0.5 * (dot(under, LUMA) + max(under.r, max(under.g, under.b)));
  return band * min(strength / max(bright, 0.25), 0.9);
}

// A slider's thumb is faintly milky, a switch's is perfectly clear.
vec3 thumbGlass(vec3 seen, bool toggle) {
  return toggle ? seen : mix(seen, vec3(1.0), 0.1);
}

// Light caught along the top and bottom edges.
vec3 thumbLight(vec3 seen, vec2 n, float within, float lift, bool toggle) {
  float facing = n.y * n.y;
  float edge = clamp(1.2 - within, 0.0, 1.0);
  float glow = exp(-within / 1.1);
  vec3 light = toggle ? vec3(0.055 * edge + 0.06 * glow) : edge * (0.045 + 0.1 * seen) + 0.02 * glow;
  return min(seen + light * facing * lift, vec3(1.0));
}
#endif

#if defined(GLASS_TAB_DISPERSION)
// On a thumb the whole face catches light. Keep saturated fills vivid through
// the glass, with a soft band of shade under the lit shoulder and at the ends.
vec3 thumbFace(vec3 seen, vec2 n, float depth, bool toggle) {
  float facing = dot(n, uLight);
  float flank = 1.0 - abs(facing);
  float shoulder = smoothstep(0.0, 0.5, depth) * (1.0 - smoothstep(0.5, 0.94, depth));
  float shade = max(facing, 0.0) * shoulder;
  float ends = flank * (1.0 - smoothstep(0.16, 0.56, depth));
  vec3 chroma = seen - dot(seen, LUMA);
  seen = mix(seen, vec3(1.0), 0.1) + 0.1 * chroma;
  float shoulderShade = toggle ? 0.16 : 0.05;
  if (toggle) {
    // Let dark backdrops keep their reflected light between the rail and rim.
    shade *= smoothstep(0.08, 0.26, dot(seen, LUMA));
    ends *= 1.35;
  }
  seen = min(seen, vec3(1.0)) * (1.0 - shoulderShade * shade - mix(0.07, 0.145, uOptics.x) * ends);
  return max(seen - 0.032 * shade, vec3(0.0));
}

vec3 finishThumb(vec3 seen, vec2 n, float d, bool toggle) {
  seen = finish(seen, n, d);
  float rim = rimCoverage(-d, uPixel * 0.9) / max(coverage(d), 1e-4);
  return seen * (1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(n.y)), uOptics.x));
}

#endif
`,Bi=`#version 300 es
precision highp float;

// The input is the premultiplied bar seen through a lifted tab or segment.
// Only the transmitted image disperses. Reflections sit on the glass surface.
uniform sampler2D uBar;
uniform sampler2D uBackdrop;
uniform vec4 uFragToLocal;
uniform vec4 uLocalToBackdrop;
uniform vec2 uOrigin;
uniform vec4 uBox; // centre, half extents in local points
uniform vec4 uRadii;
uniform vec4 uSplits;
uniform float uSmoothing;
uniform vec2 uLight;
uniform vec4 uLighting;
uniform float uTouch;
uniform vec4 uOptics;
uniform bool uSegment;
uniform float uLift;
uniform float uOpacity;
uniform float uPixel;
out vec4 outColor;

#include "corners.glsl"
#include "lighting.glsl"

vec3 readLayer(vec2 uv, vec2 background) {
  vec4 glass = textureLod(uBar, uv, 0.0);
  // A ray leaving the bar lands on the page, including any text outside it.
  if (glass.a < 1.0) glass.rgb += (1.0 - glass.a) * textureLod(uBackdrop, background, 0.0).rgb;
  return glass.rgb;
}

void main() {
  vec2 texel = gl_FragCoord.xy - uOrigin;
  vec4 base = texelFetch(uBar, ivec2(texel), 0);
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
  // Follow the same continuous shoulders as the refracted selection, even mid-stretch.
  float radius = min(uBox.z, uBox.w);
  Corner lens = cornerOf(p, uBox, uRadii, uSplits, uSmoothing);
  vec2 n = vec2(0.0);
  float depth = -lens.edge;
  // Most of the bar is outside the lens even before rounding its corners.
  if (depth > -HAIRLINE_WIDTH - uPixel) depth = -cornerDistance(lens, 0.0, n);
  const float spectralDepth = 0.4;
  float band = 14.0;
  if (depth > 0.0 && depth < band) {
    // Rotate the sampling axis 15 degrees before exchanging x and y.
    // Across the top the red image trails to the right, along the left
    // side it trails down. The order reverses at the opposite edge.
    vec2 axis = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n;
    // At full lift the outer samples reach 1/19 of the lens diameter.
    vec2 stepLocal = axis * (2.0 * radius * uLift / (19.0 * 3.0));
    vec2 invSize = 1.0 / vec2(textureSize(uBar, 0));
    vec2 uv = texel * invSize;
    vec2 stepUV = stepLocal * invSize / uFragToLocal.xy;
    vec2 bg = p * uLocalToBackdrop.xy + uLocalToBackdrop.zw;
    vec2 stepBG = stepLocal * uLocalToBackdrop.xy;

    // Seven equally spaced images with triangular spectral responses.
    // Reuse the centre read. Both sides contribute to green.
    vec3 sum = vec3(0.0, base.g * 3.0, 0.0);
    for (int i = 1; i <= 3; ++i) {
      float k = float(i);
      vec3 warm = readLayer(uv + k * stepUV, bg + k * stepBG);
      vec3 cool = readLayer(uv - k * stepUV, bg - k * stepBG);
      sum += vec3(k * warm.r, (3.0 - k) * (warm.g + cool.g), k * cool.b);
    }
    // UiUi's control foreground fades across a fixed 14-point edge band.
    float falloff = depth / band;
    float weight = (1.0 - falloff) * smoothstep(0.0, uPixel, depth);
    base.rgb = mix(base.rgb, base.a * sum / vec3(6.0, 9.0, 6.0), weight * uLift);
  }
  // Tabs keep the transmitted colours. Only the segment takes the thumb's face tint.
  vec2 fade = uSegment ? vec2(0.24, 0.65) : vec2(0.16, spectralDepth);
  if (depth > -HAIRLINE_WIDTH - uPixel && depth < radius * fade.y) {
    float face = coverage(-depth);
    float t = max(depth, 0.0) / max(radius, 1.0);
    if (face > 0.0) {
      vec3 seen = base.rgb / max(base.a, 1e-4);
      vec3 lit = uSegment ? thumbFace(seen, n, t, false) : seen;
      lit = finishThumb(lit, n, -depth, false);
      float weight = face * uLift * (1.0 - smoothstep(fade.x, fade.y, t));
      base.rgb = mix(base.rgb, base.a * lit, weight);
    }
    float edge = thumbHairline(p, n, -depth) * (1.0 - face) * uLift;
    base = mix(base, vec4(0.0, 0.0, 0.0, 1.0), edge);
  }
  outColor = base * uOpacity;
}
`;const j=8,Oi=7.33,pn=24,Ni=["uFragToLocal","uLocalToBackdrop","uLocalToFrost","uPixel","uBackdrop","uFrost","uFrosted","uLabels","uLabeled","uLabelMap","uSelectionColor","uBodyEnd","uLensEnd","uLensKind","uLensExpansion","uPillEnd","uBox","uRadii","uSplits","uShape","uShapeTint","uShapeLight","uShapeGlow","uSmoothing","uOptics","uParams","uFace","uLighting","uSharp","uLight","uTouch","uTint","uSolid","uShadow","uOpacity","uBar","uOrigin","uSegment","uLift"],It=0,Ft=1,et=2,De=3,Ci=[0];function Di(i){const e=i.shapes.length===1?i.shapes[0]:void 0;if(e&&e.role==="body"&&tt(e))return{shapes:i.shapes,bodyEnd:1,lensEnd:1,merge:Ci};const t=[];let n=0,s=0;for(const l of i.shapes)l.role!=="body"||!tt(l)||(n+=1,t.length<j&&t.push(l));for(const l of i.shapes)l.role!=="lens"&&l.role!=="thumb"&&l.role!=="slider"||!tt(l)||(s+=1,t.length<j&&t.push(l));for(const l of i.shapes)l.role!=="pill"||!tt(l)||t.length<j&&t.push(l);const r=Math.min(n,j),o=Math.min(n+s,j),a=t.map((l,c)=>{const u=c<r?0:c<o?r:o;let d=0,f=-1;for(let b=u;b<c;b+=1){const v=t[b];if(!v)continue;const S=Ui(v,l);d=Math.max(d,S),l.containerSpacing!==void 0&&v.containerSpacing!==void 0&&gn(v,l)<0&&(f=Math.max(f,S))}return f<0?d:f});return{shapes:t,bodyEnd:r,lensEnd:o,merge:a}}function tt(i){return i.alpha>0&&i.rect.width>0&&i.rect.height>0}function gn(i,e){const t=Math.abs(i.rect.x+i.rect.width/2-(e.rect.x+e.rect.width/2))-(i.rect.width+e.rect.width)/2,n=Math.abs(i.rect.y+i.rect.height/2-(e.rect.y+e.rect.height/2))-(i.rect.height+e.rect.height)/2;return Math.max(t,n)}function Ui(i,e){const t=Math.min(i.merge,e.merge,pn*4);if(t<=0)return 0;const n=Oi*t/pn,s=gn(i,e);if(i.containerSpacing!==void 0&&e.containerSpacing!==void 0){const o=Math.min(i.containerSpacing,e.containerSpacing,t);if(s>=o)return 0;if(s>o/2){const f=2*(1-s/o);return o*f*f*(3-2*f)}const a=Math.min(i.rect.width,i.rect.height,e.rect.width,e.rect.height),l=Math.min(o,2*Math.max(0,s)),c=l+(o-l)*a/(a+.8*o);if(s>=0)return c;const u=Math.min(...i.radii,...e.radii),d=f=>Math.hypot(Math.max(0,u-f/2),u)-u;return u<=0?c:Math.min(c,Math.max(4,c/d(0))*d(-s))}if(i.taperMerge&&e.taperMerge&&s>0){const o=n*.8;if(s<o)return 2*s+t*(1-s/o)**2;const a=Math.max(0,(n-s)/(n-o));return 2*o*a*a*(3-2*a)}const r=Math.min(1,Math.max(0,(n-s)/n));return t*r*r*(3-2*r)}function mn(i,e=!0){let t=Y;for(const n of i.shapes){const s=n.rect,r=_i(n,e);t=te(t,At(s.x-r,s.y-r,s.width+2*r,s.height+2*r))}return t}const Ue=10,Bt=i=>i?1:0;function zi(i){const e=[];for(const t of i)t==="thumb"?e.push(3,2):t==="lens"&&e.push(4,1,8);return e.push(5,1,6),[...new Set(e)]}const Gi=8,bn=[{name:"glass single",macro:"GLASS_SINGLE"},{name:"glass pills",macro:"GLASS_PILLS"},{name:"glass slider",macro:"GLASS_SLIDER"},{name:"glass switch",macro:"GLASS_SWITCH"},{name:"glass bar",macro:"GLASS_BAR"},{name:"glass multi",macro:"GLASS_MULTI"},{name:"glass extended",macro:"GLASS_EXTENDED"},{name:"glass compact bar",macro:"GLASS_COMPACT_BAR"},{name:"tab dispersion",macro:"GLASS_TAB_DISPERSION",source:Bi},{name:"glass outline",macro:"GLASS_OUTLINE"}],Hi=bn.map(({macro:i,source:e=Ii})=>e.replace(/^(#version 300 es\r?\n)/,`$1#define ${i}
`).replace('#include "corners.glsl"',Pi).replace('#include "lighting.glsl"',Fi));function Ot(i){const e=i.shapes.length,t=i.bodyEnd,n=i.lensEnd-t,s=e-i.lensEnd;if(n===0&&s===0)return t===1&&i.shapes[0]?.outline?9:t===1?0:5;if(t===1&&n===0&&s>0)return 1;if(t===0&&n===1&&s===0){const r=i.shapes[0]?.role;if(r==="slider")return 2;if(r==="thumb")return 3}return t===1&&n===1&&i.shapes[1]?.role==="lens"?4:6}function Xi(){return{pixel:Number.NaN,opacity:Number.NaN,frosted:Number.NaN,labeled:Number.NaN,labelMap0:Number.NaN,labelMap1:Number.NaN,labelMap2:Number.NaN,labelMap3:Number.NaN,bodyEnd:Number.NaN,lensEnd:Number.NaN,pillEnd:Number.NaN,lensKind:Number.NaN,material:null,materialLo:void 0,materialHi:void 0}}function qi(i){i.pixel=Number.NaN,i.opacity=Number.NaN,i.frosted=Number.NaN,i.labeled=Number.NaN,i.labelMap0=Number.NaN,i.labelMap1=Number.NaN,i.labelMap2=Number.NaN,i.labelMap3=Number.NaN,i.bodyEnd=Number.NaN,i.lensEnd=Number.NaN,i.pillEnd=Number.NaN,i.lensKind=Number.NaN,i.material=null,i.materialLo=void 0,i.materialHi=void 0}function Vi(i,e){if(i.appearance!==e.appearance||i.bezel!==e.bezel||i.pull!==e.pull||i.falloff!==e.falloff||i.bleed!==e.bleed||i.sharp!==e.sharp||i.lighten!==e.lighten||i.fill!==e.fill||(i.lightAngle??null)!==(e.lightAngle??null)||i.lift!==e.lift||i.gain!==e.gain||i.curve!==e.curve||i.saturation!==e.saturation||i.shine!==e.shine||i.sheen!==e.sheen||i.hairline!==e.hairline||i.hairlineCap!==e.hairlineCap||(i.crisp??1)!==(e.crisp??1)||i.dim!==e.dim||!!i.touch!=!!e.touch||(i.solid??0)!==(e.solid??0))return!1;const t=i.tint,n=e.tint;if(t!==n&&(!t||!n||t[0]!==n[0]||t[1]!==n[1]||t[2]!==n[2]||t[3]!==n[3]))return!1;const s=i.shadow,r=e.shadow;return s===r?!0:!s||!r?!1:s.x===r.x&&s.y===r.y&&s.blur===r.blur&&s.spread===r.spread&&s.color[3]===r.color[3]}class vn{constructor(e,t){this.gl=e,this.programs=new Array(Ue).fill(null),this.pending=new Array(Ue).fill(null),this.failed=Array.from({length:Ue},()=>null),this.box=new Float32Array(j*4),this.radii=new Float32Array(j*4),this.splits=new Float32Array(j*4),this.shape=new Float32Array(j*4),this.tint=new Float32Array(j*4),this.light=new Float32Array(j),this.glow=new Float32Array(j*3),this.smoothing=new Float32Array(j),this.outlines=new Map,this.bar=null,this.batching=!1,this.bound={program:null,framebuffer:void 0,scissor:!1,targetWidth:-1,targetHeight:-1,blend:null,backdrop:null,frost:null,labels:null},this.completion=Me(e),this.parallel=this.completion!==null;const n=Bt(this.parallel);this.programs[n]=this.finish(t??nt(e,n)),this.empty=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.empty),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}static begin(e){return nt(e,Bt(Me(e)!==null))}finish(e){const t=this.gl,n=Le(t,e),s=Fe(t,n,Ni);return t.useProgram(n),t.uniform1i(s.uBackdrop,It),t.uniform1i(s.uFrost,Ft),t.uniform1i(s.uLabels,et),s.uBar&&t.uniform1i(s.uBar,De),{program:n,u:s,held:Xi()}}prepare(e){this.begin(this.variant(e)),e.shapes[e.bodyEnd]?.selectionLens&&this.begin(8)}warmNext(e){if(this.gl.isContextLost())return!1;let t=!1;for(const n of e){const s=this.resolve(n);if(!(this.programs[s]||this.pending[s]||this.failed[s])&&(this.begin(s),t=!0,!(this.parallel&&s!==6)))return this.parallel||this.settle(),!0}return t}settle(e=!0){let t=!1;for(let n=0;n<Ue;n+=1){const s=this.pending[n];if(s){if(!Ke(this.gl,s,this.completion)||this.parallel&&!e){t=!0;continue}this.pending[n]=null;try{const r=this.finish(s);this.programs[n]=r,this.parallel&&n!==6&&this.prime(n,r)}catch(r){this.failed[n]=[r]}this.bound.program=null}}return t}prime(e,t){const n=this.gl;let s=null;e===4&&(n.activeTexture(n.TEXTURE0+De),s=oe(n,1,1)),n.bindFramebuffer(n.FRAMEBUFFER,s?.framebuffer??null),n.viewport(0,0,1,1),n.enable(n.SCISSOR_TEST),n.scissor(0,0,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of[It,Ft,et,De])n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,this.empty);n.useProgram(t.program),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),q(n,s),this.forget()}isLinked(e){return this.programs[this.resolve(e)]!==null}begin(e){!this.programs[e]&&!this.pending[e]&&(this.pending[e]=nt(this.gl,e))}resolve(e){return!this.parallel&&(e===1||e===4)?7:e===0?Bt(this.parallel):e}variant(e){return this.resolve(Ot(e))}programFor(e){let t=this.programs[e];if(t)return t;const n=this.failed[e];if(n)throw n[0];const s=this.programs[6],r=this.pending[e];return e!==8&&s&&this.parallel&&(!r||!Ke(this.gl,r,this.completion))?(this.begin(e),s):(this.pending[e]=null,t=this.finish(r??nt(this.gl,e)),this.programs[e]=t,this.bound.program=null,t)}beginBatch(){this.forget(),this.batching=!0}endBatch(){this.batching=!1,this.forget(),this.gl.disable(this.gl.BLEND)}forget(){const e=this.bound;e.program=null,e.framebuffer=void 0,e.scissor=!1,e.targetWidth=-1,e.targetHeight=-1,e.blend=null,e.backdrop=null,e.frost=null,e.labels=null;for(const t of this.programs)t&&qi(t.held)}draw(e){const[t,n,s,r]=e.scissor;if(s<=t||r<=n||!e.set.shapes.length)return;this.batching||this.forget();const o=e.set.lensEnd===e.set.bodyEnd+1?e.set.shapes[e.set.bodyEnd]:null;o?.selectionLens&&o.lift>0&&o.alpha>0?this.drawTab(e,o):this.drawGlass(e),this.batching||this.gl.disable(this.gl.BLEND)}drawTab(e,t){const n=this.gl,[s,r,o,a]=e.scissor,[l,c,u,d]=e.fragToLocal,f=t.rect,b=Math.min(t.lift,1),v=f.x+f.width/2,S=f.y+f.height/2,x=(v-u)/l,g=(S-d)/c,m=f.width/(2*Math.abs(l)),E=f.height/(2*Math.abs(c)),y=Math.min(f.width,f.height)*b/19,T=Math.ceil(y/Math.abs(l))+1,_=Math.ceil(y/Math.abs(c))+1;if(x+m+T<=s||x-m-T>=o||g+E+_<=r||g-E-_>=a)return this.drawGlass(e);const M=Math.min(s,Math.max(s-T,Math.floor(x-m)-T)),P=Math.min(r,Math.max(r-_,Math.floor(g-E)-_)),N=Math.max(o,Math.min(o+T,Math.ceil(x+m)+T))-M,O=Math.max(a,Math.min(a+_,Math.ceil(g+E)+_))-P;if(!this.bar||this.bar.width<N||this.bar.height<O){const V=Math.max(this.bar?.width??0,Math.ceil(N/64)*64),le=Math.max(this.bar?.height??0,Math.ceil(O/64)*64);q(n,this.bar),n.activeTexture(n.TEXTURE0+De),this.bar=oe(n,V,le),this.bound.framebuffer=void 0,this.bound.scissor=!1}this.drawGlass({...e,framebuffer:this.bar.framebuffer,targetWidth:this.bar.width,targetHeight:this.bar.height,scissor:[0,0,N,O],fragToLocal:[l,c,u+M*l,d+P*c],blend:!0,opacity:1});const I=this.programFor(8);this.bind(e,I),n.activeTexture(n.TEXTURE0+De),n.bindTexture(n.TEXTURE_2D,this.bar.texture),n.uniform2f(I.u.uOrigin,M,P);const G=e.set.bodyEnd;n.uniform4fv(I.u.uBox,this.box,G*4,4),n.uniform4fv(I.u.uRadii,this.radii,G*4,4),n.uniform4fv(I.u.uSplits,this.splits,G*4,4),n.uniform1fv(I.u.uSmoothing,this.smoothing,G,1),this.setLighting(I.u,e.surface.material),n.uniform1i(I.u.uSegment,t.selectionLens==="segment"?1:0),n.uniform1f(I.u.uLift,b),n.uniform1f(I.u.uOpacity,Math.min(1,Math.max(0,e.opacity))),n.drawArrays(n.TRIANGLES,0,3)}setLighting(e,t){const n=this.gl;n.uniform4f(e.uOptics,t.appearance==="dark"?1:0,Math.max(0,t.bezel),Math.max(0,t.pull),t.falloff===0?0:Math.max(.5,t.falloff));const s=t.lightAngle??null;n.uniform2f(e.uLight,s===null?0:Math.cos(s),s===null?-1:Math.sin(s)),n.uniform4f(e.uLighting,t.shine,t.sheen,t.hairline,t.hairlineCap)}bind(e,t){const n=this.gl,{surface:s}=e,{program:r,u:o}=t,[a,l,c,u]=e.scissor,d=this.bound;d.framebuffer!==e.framebuffer&&(n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),d.framebuffer=e.framebuffer,d.targetWidth=-1),(d.targetWidth!==e.targetWidth||d.targetHeight!==e.targetHeight)&&(n.viewport(0,0,e.targetWidth,e.targetHeight),d.targetWidth=e.targetWidth,d.targetHeight=e.targetHeight),d.scissor||(n.enable(n.SCISSOR_TEST),d.scissor=!0),n.scissor(a,l,c-a,u-l),d.blend!==e.blend&&(e.blend?(n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):n.disable(n.BLEND),d.blend=e.blend),d.program!==t&&(n.useProgram(r),d.program=t);const f=t.held,b=(s.size.width>0?s.screen.width/s.size.width:1)||1,v=(s.size.height>0?s.screen.height/s.size.height:1)||1,S=s.screen.x,x=s.screen.y;n.uniform4f(o.uFragToLocal,e.fragToLocal[0],e.fragToLocal[1],e.fragToLocal[2],e.fragToLocal[3]);const g=e.viewport.width,m=e.viewport.height;if(n.uniform4f(o.uLocalToBackdrop,b/g,v/m,S/g,x/m),e.frost&&o.uLocalToFrost){const[E,y]=e.frost.uvScale;n.uniform4f(o.uLocalToFrost,b*E,v*y,S*E,x*y)}f.pixel!==e.pixel&&(n.uniform1f(o.uPixel,e.pixel),f.pixel=e.pixel),d.backdrop!==e.backdrop&&(n.activeTexture(n.TEXTURE0+It),n.bindTexture(n.TEXTURE_2D,e.backdrop),d.backdrop=e.backdrop)}outlineOf(e){let t=this.outlines.get(e.id);if(t)this.outlines.delete(e.id);else{const n=this.gl,{texels:s,stem:r}=ki(e),o=n.createTexture();n.activeTexture(n.TEXTURE0+et),n.bindTexture(n.TEXTURE_2D,o),this.bound.labels=o,n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA16F,e.columns,e.rows,0,n.RGBA,n.FLOAT,s);for(const[a,l]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,a,l);t={texture:o,radii:[r,r,r,r]}}this.outlines.set(e.id,t);for(const[n,{texture:s}]of this.outlines){if(this.outlines.size<=Gi)break;this.gl.deleteTexture(s),this.outlines.delete(n)}return t}drawGlass(e){const t=this.gl,{surface:n,set:s}=e,r=n.material,o=this.programFor(this.variant(s));this.bind(e,o),this.bar&&e.framebuffer===this.bar.framebuffer&&(t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT));const{u:a,held:l}=o,c=this.bound,u=e.frost?.texture??this.empty;c.frost!==u&&(t.activeTexture(t.TEXTURE0+Ft),t.bindTexture(t.TEXTURE_2D,u),c.frost=u);const d=e.frost?1:0;l.frosted!==d&&(t.uniform1i(a.uFrosted,d),l.frosted=d);const f=s.shapes[0]?.outline&&this.outlineOf(s.shapes[0].outline),b=f?f.texture:e.labels?.texture??this.empty;c.labels!==b&&(t.activeTexture(t.TEXTURE0+et),t.bindTexture(t.TEXTURE_2D,b),c.labels=b);const v=s.shapes[0],S=e.labels&&v?.selectionColor,x=f?0:S?2:e.labels?1:v?.selectionColor?-1:0;S&&t.uniform4f(a.uSelectionColor,S[0],S[1],S[2],S[3]),l.labeled!==x&&(t.uniform1i(a.uLabeled,x),l.labeled=x);const g=e.labels?.map,m=(S||v?.stretchLabels)&&v?.rect,E=g?g[0]*(m?n.size.width/m.width:1):0,y=g?g[1]*(m?n.size.height/m.height:1):0,T=g?g[2]-(m?m.x*E:0):0,_=g?g[3]-(m?m.y*y:0):0;(l.labelMap0!==E||l.labelMap1!==y||l.labelMap2!==T||l.labelMap3!==_)&&(t.uniform4f(a.uLabelMap,E,y,T,_),l.labelMap0=E,l.labelMap1=y,l.labelMap2=T,l.labelMap3=_);const M=s.shapes.length,P=this.box,N=this.radii,O=this.splits,I=this.shape,G=this.tint;for(let C=0;C<M;C+=1){const D=s.shapes[C],Ee=D.rect,U=C*4,se=Ee.width/2,re=Ee.height/2;P[U]=Ee.x+se,P[U+1]=Ee.y+re,P[U+2]=se,P[U+3]=re;const Ie=f?f.radii:D.radii,J=Ie[0],h=Ie[1],w=Ie[2],A=Ie[3];N[U]=J,N[U+1]=h,N[U+2]=w,N[U+3]=A;const L=J>=.001&&J===h&&J===w&&J===A;O[U]=L?0:re*(2*J/Math.max(J+A,.001)-1),O[U+1]=L?0:re*(2*h/Math.max(h+w,.001)-1),O[U+2]=L?0:se*(2*J/Math.max(J+h,.001)-1),O[U+3]=L?0:se*(2*A/Math.max(A+w,.001)-1),I[U]=Math.min(1,Math.max(0,D.lift)),I[U+1]=D.magnify>0?D.magnify:1,I[U+2]=Math.min(1,D.alpha),I[U+3]=s.merge[C]??0;const k=D.tint;G[U]=k?k[0]:0,G[U+1]=k?k[1]:0,G[U+2]=k?k[2]:0,G[U+3]=k?k[3]:0,this.light[C]=Math.min(1,Math.max(-1,D.light)),this.glow[C*3]=D.glow?.x??0,this.glow[C*3+1]=D.glow?.y??0,this.glow[C*3+2]=Math.min(1,Math.max(0,D.glow?.strength??0)),this.smoothing[C]=Math.min(1,Math.max(0,D.smoothing??1))}if(l.bodyEnd!==s.bodyEnd&&(t.uniform1i(a.uBodyEnd,s.bodyEnd),l.bodyEnd=s.bodyEnd),l.lensEnd!==s.lensEnd&&(t.uniform1i(a.uLensEnd,s.lensEnd),l.lensEnd=s.lensEnd),s.lensEnd>s.bodyEnd){const C=s.lensEnd===s.bodyEnd+1?s.shapes[s.bodyEnd]:null,D=C?.role==="slider"?C.selectionLens?4:1:C?.role==="thumb"?2:C?.selectionLens?3:0;(D===2||D===3)&&t.uniform1f(a.uLensExpansion,C?.expansion??C?.lift??0),l.lensKind!==D&&(t.uniform1i(a.uLensKind,D),l.lensKind=D)}l.pillEnd!==M&&(t.uniform1i(a.uPillEnd,M),l.pillEnd=M),M>0&&(t.uniform4fv(a.uBox,P,0,M*4),t.uniform4fv(a.uRadii,N,0,M*4),t.uniform4fv(a.uSplits,O,0,M*4),t.uniform4fv(a.uShape,I,0,M*4),t.uniform4fv(a.uShapeTint,G,0,M*4),t.uniform1fv(a.uShapeLight,this.light,0,M),t.uniform3fv(a.uShapeGlow,this.glow,0,M*3),t.uniform1fv(a.uSmoothing,this.smoothing,0,M));const V=Math.min(1,Math.max(0,e.opacity));l.opacity!==V&&(t.uniform1f(a.uOpacity,V),l.opacity=V);const le=l.material;if(!(le===r||le!==null&&l.materialLo===e.materialLo&&l.materialHi===e.materialHi&&Vi(le,r))){l.material=r,l.materialLo=e.materialLo,l.materialHi=e.materialHi,this.setLighting(a,r);const C=r.shadow;t.uniform4f(a.uParams,Math.min(1,Math.max(0,r.bleed)),Math.min(1,Math.max(0,r.dim)),C?C.color[3]:0,r.crisp??1),t.uniform4f(a.uSharp,r.sharp,r.lighten,r.fill,r.spread??en),t.uniform4f(a.uFace,r.lift,r.gain,r.curve,r.saturation);const D=r.tint;D?t.uniform4f(a.uTint,D[0],D[1],D[2],D[3]):t.uniform4f(a.uTint,0,0,0,0),t.uniform1f(a.uSolid,r.solid??0),t.uniform1f(a.uTouch,r.touch?1:0),t.uniform4f(a.uShadow,C?.x??0,C?.y??0,(C?.blur??0)/2,C?.spread??0)}t.drawArrays(t.TRIANGLES,0,3)}dispose(){for(let e=0;e<Ue;e+=1){const t=this.programs[e];t&&(this.gl.deleteProgram(t.program),this.programs[e]=null);const n=this.pending[e];n&&(ce(this.gl,n),this.pending[e]=null)}for(const{texture:e}of this.outlines.values())this.gl.deleteTexture(e);this.outlines.clear(),q(this.gl,this.bar),this.gl.deleteTexture(this.empty)}}function nt(i,e){const t=bn[e];return Ae(i,t.name,Qe,Hi[e])}var Wi=`#version 300 es
// What is behind one glass surface, in one texel: the mean luma of its backdrop, how much the
// luma varies (contrast), the share that is bright, and how much fine detail there is (luma
// steps between points 1.5 px apart: high over text, low over photos and flat color). The body
// box is sampled on a 16 x 16 grid, jittered per cell, which is plenty for statistics. One draw
// measures every surface over the same backdrop: texel x reads box x - uOffset.
precision highp float;
precision highp int;

uniform sampler2D uBackdrop;
uniform vec2 uViewport;
// each body's box in screen CSS px: left, top, right, bottom
uniform vec4 uBoxes[64];
// the texel of uBoxes[0]
uniform int uOffset;

out vec4 outColor;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const int GRID = 16;

void main() {
  vec4 box = uBoxes[int(gl_FragCoord.x) - uOffset];
  vec2 size = box.zw - box.xy;
  float sum = 0.0;
  float squares = 0.0;
  float bright = 0.0;
  float detail = 0.0;
  vec2 invViewport = 1.0 / uViewport;
  vec2 offset = 1.5 * invViewport;
  vec2 baseUv = box.xy * invViewport;
  vec2 stepUv = size / float(GRID) * invViewport;
  for (int y = 0; y < GRID; y += 1) {
    for (int x = 0; x < GRID; x += 1) {
      // A fixed jitter per cell (a cheap hash) keeps a regular grid from locking onto text lines.
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = fract(sin(vec2(dot(cell, vec2(12.9898, 78.233)), dot(cell, vec2(39.3468, 11.135)))) * 43758.5453);
      vec2 uv = baseUv + (cell + jitter) * stepUv;
      float l = dot(texture(uBackdrop, uv).rgb, LUMA);
      float across = dot(texture(uBackdrop, uv + vec2(offset.x, 0.0)).rgb, LUMA);
      float down = dot(texture(uBackdrop, uv + vec2(0.0, offset.y)).rgb, LUMA);
      detail += abs(across - l) + abs(down - l);
      sum += l;
      squares += l * l;
      bright += step(0.6, l);
    }
  }
  float n = float(GRID * GRID);
  float mean = sum / n;
  float deviation = sqrt(max(squares / n - mean * mean, 0.0));
  outColor = vec4(mean, min(deviation * 2.0, 1.0), bright / n, min(detail / n * 2.0, 1.0));
}
`;const xe=64,Ki=3,Nt=120,Yi=4,ji=["uBackdrop","uViewport","uBoxes","uOffset"];class it{constructor(e,t=null){this.gl=e,this.program=null,this.u=null,this.linkPolledAt=-1/0,this.idle=[],this.pending=[],this.ids=[],this.queued=[],this.boxes=new Float32Array(xe*4),this.bytes=new Uint8Array(xe*4),this.waiting=new Map,this.gathering=!1,this.readAt=-1/0,this.linking=t,this.completion=Me(e),this.target=oe(e,xe,1);for(let n=0;n<Ki;n+=1){const s=e.createBuffer();this.idle.push({buffer:s,sync:null,ids:[]})}}static begin(e){return Ae(e,"measure",Qe,Wi)}linked(){if(this.program)return!0;const e=this.linking??=it.begin(this.gl);if(this.completion!==null){const s=performance.now();if(s-this.linkPolledAt<Yi||(this.linkPolledAt=s,!Ke(this.gl,e,this.completion)))return!1}this.linking=null;const t=this.gl,n=Le(t,e);return this.program=n,this.u=Fe(t,n,ji),t.useProgram(n),t.uniform1i(this.u.uBackdrop,0),!0}get busy(){return this.pending.length>0||this.waiting.size>0}nextPollMs(e){if(this.pending.length>0||this.waiting.size>0&&!this.program)return e;if(this.waiting.size>0&&this.idle.length>0){const t=Nt-(performance.now()-this.readAt);return Math.max(e,Math.ceil(t))}return-1}measure(e,t,n,s){if(!(n[2]-n[0]<1||n[3]-n[1]<1)){if(!this.gathering){if(performance.now()-this.readAt<Nt||this.idle.length===0||!this.linked()){this.waiting.set(e,{backdrop:t,box:n,viewport:s});return}this.gathering=!0}if(this.ids.length>=xe){this.waiting.set(e,{backdrop:t,box:n,viewport:s});return}this.waiting.delete(e),this.ids.push(e),this.queued.push({backdrop:t,box:n,viewport:s})}}forget(){this.waiting.clear(),this.queued.length=0,this.ids=[],this.gathering=!1}flush(){if(this.gathering=!1,!this.ids.length)return;this.readAt=performance.now();const e=this.idle.pop();if(!e){this.ids=[],this.queued.length=0;return}const t=this.gl;this.draw(),t.bindFramebuffer(t.FRAMEBUFFER,this.target.framebuffer),t.bindBuffer(t.PIXEL_PACK_BUFFER,e.buffer),t.bufferData(t.PIXEL_PACK_BUFFER,xe*4,t.STREAM_READ),t.readPixels(0,0,xe,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),e.ids=this.ids,this.ids=[],this.pending.push(e),t.flush()}draw(){const e=this.gl,t=this.queued,n=this.program,s=this.u;if(!n||!s){t.length=0;return}e.bindFramebuffer(e.FRAMEBUFFER,this.target.framebuffer),e.viewport(0,0,xe,1),e.enable(e.SCISSOR_TEST),e.disable(e.BLEND),e.useProgram(n),e.activeTexture(e.TEXTURE0);for(let r=0;r<t.length;){const o=t[r];let a=r+1;for(;a<t.length;){const c=t[a];if(c.backdrop!==o.backdrop||c.viewport.width!==o.viewport.width||c.viewport.height!==o.viewport.height)break;a+=1}const l=a-r;for(let c=0;c<l;c+=1){const u=t[r+c].box,d=c*4;this.boxes[d]=u[0],this.boxes[d+1]=u[1],this.boxes[d+2]=u[2],this.boxes[d+3]=u[3]}e.scissor(r,0,l,1),e.bindTexture(e.TEXTURE_2D,o.backdrop),e.uniform2f(s.uViewport,o.viewport.width,o.viewport.height),e.uniform1i(s.uOffset,r),e.uniform4fv(s.uBoxes,this.boxes,0,l*4),e.drawArrays(e.TRIANGLES,0,3),r=a}t.length=0}collect(){const e=this.gl;if(e.isContextLost())return[];if(this.waiting.size>0&&this.idle.length>0&&performance.now()-this.readAt>=Nt){const s=[...this.waiting];this.waiting.clear();for(const[r,{backdrop:o,box:a,viewport:l}]of s)this.measure(r,o,a,l);this.flush()}const t=[],n=this.bytes;for(;this.pending.length&&!e.isContextLost();){const s=this.pending[0],r=s.sync;if(r&&e.getSyncParameter(r,e.SYNC_STATUS)!==e.SIGNALED)break;this.pending.shift(),r&&e.deleteSync(r),s.sync=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,s.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),s.ids.forEach((o,a)=>{t.push({id:o,luma:(n[a*4]??0)/255,contrast:(n[a*4+1]??0)/255,bright:(n[a*4+2]??0)/255,detail:(n[a*4+3]??0)/255})}),s.ids=[],this.idle.push(s)}return t}reset(){const e=this.gl;this.forget(),this.readAt=-1/0;for(const t of this.pending)t.sync&&e.deleteSync(t.sync),t.sync=null,t.ids=[],this.idle.push(t);this.pending.length=0}dispose(){const e=this.gl;for(const t of[...this.idle,...this.pending])t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer);this.idle.length=0,this.pending.length=0,q(e,this.target),this.program&&e.deleteProgram(this.program),ce(e,this.linking),this.program=null,this.linking=null}}var $i=`#version 300 es
// Paints one display list item: a rounded, bordered box, its outer box-shadows, or a bitmap,
// clipped by its chain of (rounded) clips. Output is premultiplied, blended ONE, 1 - SRC_ALPHA.
precision highp float;
precision highp int;

in vec2 vPoint;
flat in vec4 vRect;
flat in vec4 vRadii;
flat in vec4 vPaint;
flat in vec4 vExtra;
flat in vec4 vInk;
flat in int vKind;
flat in int vClip;
flat in int vPage;
flat in float vOpacity;
flat in float vPixel;
flat in vec2 vBase;

uniform highp sampler2D uScroll;
uniform highp sampler2D uClips;
// As many as RUN_PAGES in display-list.ts.
uniform sampler2D uPages[4];

out vec4 outColor;

// Signed distance to a rounded box centred at the origin, radii clockwise from the top left
// (y grows downwards).
float roundedBox(vec2 p, vec2 halfSize, vec4 radii) {
  float radius = p.x < 0.0 ? (p.y < 0.0 ? radii.x : radii.w) : (p.y < 0.0 ? radii.y : radii.z);
  radius = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

float cover(float d) {
  return clamp(0.5 - d / vPixel, 0.0, 1.0);
}

// Abramowitz-Stegun erf: the share of a Gaussian blob past a straight edge.
float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float e = 1.0 - 1.0 / (t * t * t * t);
  return 0.5 * (1.0 + sign(x) * e);
}

vec2 scrollOffset(int index) {
  return texelFetch(uScroll, ivec2(index % 1024, index / 1024), 0).xy;
}

float clipCoverage(vec2 p) {
  float amount = 1.0;
  int index = vClip;
  for (int depth = 0; depth < 8; depth += 1) {
    if (index < 0) break;
    ivec2 at = ivec2((index % 256) * 3, index / 256);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 shift = scrollOffset(int(link.x + 0.5)) - vBase;
    amount *= cover(roundedBox(p - rect.xy - shift - rect.zw * 0.5, rect.zw * 0.5, radii));
    if (amount <= 0.0) return 0.0;
    index = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
  }
  return amount;
}

void main() {
  vec2 halfSize = vRect.zw * 0.5;
  vec2 p = vPoint - vRect.xy - halfSize;
  vec4 color;
  if (vKind == 1) {
    vec2 along = clamp((vPoint - vRect.xy) / max(vRect.zw, vec2(1e-4)), 0.0, 1.0);
    // Stay half a texel inside the source rect so filtering never reads a neighbour.
    vec2 low = min(vPaint.xy, vPaint.zw) + vExtra.xy * 0.5;
    vec2 high = max(vPaint.xy, vPaint.zw) - vExtra.xy * 0.5;
    vec2 uv = clamp(mix(vPaint.xy, vPaint.zw, along), low, high);
    // Pages have no mipmaps, and samplers take only constant indices.
    color = vPage == 0 ? textureLod(uPages[0], uv, 0.0)
      : vPage == 1 ? textureLod(uPages[1], uv, 0.0)
      : vPage == 2 ? textureLod(uPages[2], uv, 0.0)
      : textureLod(uPages[3], uv, 0.0);
    // Most bitmaps (text runs) are square: no rounded box to cover.
    if (max(max(vRadii.x, vRadii.y), max(vRadii.z, vRadii.w)) > 0.0) color *= cover(roundedBox(p, halfSize, vRadii));
  } else if (vKind == 2) {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    float spread = vExtra.y;
    vec4 radii = vec4(
      vRadii.x > 0.0 ? max(vRadii.x + spread, 0.0) : 0.0,
      vRadii.y > 0.0 ? max(vRadii.y + spread, 0.0) : 0.0,
      vRadii.z > 0.0 ? max(vRadii.z + spread, 0.0) : 0.0,
      vRadii.w > 0.0 ? max(vRadii.w + spread, 0.0) : 0.0);
    float d = roundedBox(p - vExtra.zw, max(halfSize + spread, vec2(0.0)), radii);
    float shade = vExtra.x > 0.0 ? 1.0 - gaussianEdge(d / vExtra.x) : cover(d);
    // An outer shadow only shows outside the border box it belongs to.
    color = vInk * shade * (1.0 - outer);
  } else {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    vec4 border = vExtra;
    vec4 fill = vPaint * outer;
    if (max(max(border.x, border.y), max(border.z, border.w)) > 0.0) {
      vec2 innerLow = vec2(border.w, border.x);
      vec2 innerSize = max(vRect.zw - vec2(border.y + border.w, border.x + border.z), vec2(0.0));
      vec4 innerRadii = max(vRadii - vec4(max(border.w, border.x), max(border.x, border.y), max(border.y, border.z), max(border.z, border.w)), vec4(0.0));
      float inner = innerSize.x > 0.0 && innerSize.y > 0.0
        ? cover(roundedBox(vPoint - vRect.xy - innerLow - innerSize * 0.5, innerSize * 0.5, innerRadii))
        : 0.0;
      vec4 ring = vInk * max(outer - inner, 0.0);
      color = ring + fill * (1.0 - ring.a);
    } else {
      color = fill;
    }
  }
  float clipped = vClip >= 0 ? clipCoverage(vPoint) : 1.0;
  outColor = color * (vOpacity * clipped);
}
`,Qi=`#version 300 es
// Display list items as instanced quads (four vertices from gl_VertexID, no vertex buffer).
// Items are captured in viewport CSS px. Each frame they shift by how far their scroller has
// moved, and items owned by a glass surface also follow that surface (anchor -> now).
precision highp float;
precision highp int;

layout(location = 0) in vec4 aRect;
layout(location = 1) in vec4 aRadii;
// box: fill; bitmap: uv rect in its atlas page (all colors premultiplied)
layout(location = 2) in vec4 aPaint;
// box: border widths (top, right, bottom, left); shadow: sigma, spread, x, y; bitmap: 1 / page size
layout(location = 3) in vec4 aExtra;
// box: border color; shadow: color
layout(location = 4) in vec4 aInk;
// kind, clip index (-1 none), scroller index, opacity
layout(location = 5) in vec4 aMeta;
// the owner's screen origin and scale when the item was captured
layout(location = 6) in vec4 aAnchor;
// owner slot (0: the page); bitmap: which of uPages it is on
layout(location = 7) in vec4 aOwner;

uniform highp sampler2D uScroll;
uniform highp sampler2D uOwners;
uniform highp sampler2D uClips;
// 0: the target is the viewport; 1: the target is one surface's own canvas space (labels)
uniform int uSpace;
// label space: where local (0, 0) of the surface lands, in CSS px (the bleed)
uniform vec2 uLocalOrigin;
// target device px per CSS px
uniform float uScale;
// target size in device px
uniform vec2 uTarget;
// target region in device px [x0, y0, x1, y1]; quads wholly outside are culled
uniform vec4 uCull;
// 1: draw only the page's items in the scrollers the scroll table marks (its third number)
uniform int uOnly;

out vec2 vPoint;
flat out vec4 vRect;
flat out vec4 vRadii;
flat out vec4 vPaint;
flat out vec4 vExtra;
flat out vec4 vInk;
flat out int vKind;
flat out int vClip;
flat out int vPage;
flat out float vOpacity;
flat out float vPixel;
flat out vec2 vBase;

// xy: how far the scroller has moved; z: 1 when it is marked (see uOnly).
vec3 scrollerAt(int index) {
  return texelFetch(uScroll, ivec2(index % 1024, index / 1024), 0).xyz;
}

// The item's clip chain against its whole quad [low, high] (item space), walked as
// items.frag's clipCoverage walks it: at most 8 clips. Returns -2 when one clip leaves every
// fragment of the quad uncovered, else the chain to apply per fragment, with the clips at its
// head that cover every fragment fully peeled off (-1 when they all do). \`margin\` keeps both
// tests at least two output pixels clear of any edge's anti-aliasing.
int clipChain(int first, vec2 base, vec2 low, vec2 high, float margin) {
  int index = first;
  int start = first;
  bool peeling = true;
  for (int depth = 0; depth < 8; depth += 1) {
    if (index < 0) return start;
    ivec2 at = ivec2((index % 256) * 3, index / 256);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 cMin = rect.xy + scrollerAt(int(link.x + 0.5)).xy - base;
    vec2 cMax = cMin + rect.zw;
    // Wholly outside: the rounded box distance is at least the margin, so cover() is 0.
    if (high.x <= cMin.x - margin || high.y <= cMin.y - margin || low.x >= cMax.x + margin || low.y >= cMax.y + margin) return -2;
    int next = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
    // Wholly inside: inside the rect shrunk by the margin and clear of every corner's square
    // (radius plus margin) the distance is at most -margin, so cover() is exactly 1.
    vec2 inLow = cMin + margin;
    vec2 inHigh = cMax - margin;
    bool inside = low.x >= inLow.x && low.y >= inLow.y && high.x <= inHigh.x && high.y <= inHigh.y
      && !(low.x < inLow.x + radii.x && low.y < inLow.y + radii.x)
      && !(high.x > inHigh.x - radii.y && low.y < inLow.y + radii.y)
      && !(high.x > inHigh.x - radii.z && high.y > inHigh.y - radii.z)
      && !(low.x < inLow.x + radii.w && high.y > inHigh.y - radii.w);
    if (peeling && inside) start = next;
    else peeling = false;
    index = next;
  }
  // A chain longer than 8 keeps its start, so the fragment walks the same 8 clips.
  return index < 0 ? start : first;
}

void main() {
  int kind = int(aMeta.x + 0.5);
  int slot = int(aOwner.x + 0.5);
  vec4 now = slot > 0 ? texelFetch(uOwners, ivec2(0, slot), 0) : vec4(0.0, 0.0, 1.0, 1.0);
  vec2 base = slot > 0 ? texelFetch(uOwners, ivec2(1, slot), 0).xy : vec2(0.0);
  // Item space: capture coordinates plus scrolling. An owned item moves with its surface, so
  // the scrolling the surface itself already shows (its base scroller) is taken out.
  vec3 scroller = scrollerAt(int(aMeta.z + 0.5));
  vec2 shift = scroller.xy - base;
  vec4 rect = vec4(aRect.xy + shift, aRect.zw);

  // Item space -> target CSS px is a scale and an offset.
  vec2 scale = vec2(1.0);
  vec2 offset = vec2(0.0);
  if (slot > 0) {
    vec2 anchorScale = max(aAnchor.zw, vec2(1e-4));
    if (uSpace == 1) {
      scale = 1.0 / anchorScale;
      offset = uLocalOrigin - aAnchor.xy * scale;
    } else {
      scale = now.zw / anchorScale;
      offset = now.xy - aAnchor.xy * scale;
    }
  } else if (uSpace == 1) {
    offset = uLocalOrigin;
  }
  float pixel = 1.0 / (uScale * min(scale.x, scale.y));

  float grow = 0.0;
  if (kind == 0) grow = pixel;
  if (kind == 2) grow = aExtra.y + 3.0 * aExtra.x + max(abs(aExtra.z), abs(aExtra.w)) + pixel;
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 origin = rect.xy - grow;
  vec2 span = rect.zw + 2.0 * grow;
  vec2 point = origin + corner * span;

  vec2 low = (origin * scale + offset) * uScale;
  vec2 high = ((origin + span) * scale + offset) * uScale;
  bool outside = high.x <= uCull.x || high.y <= uCull.y || low.x >= uCull.z || low.y >= uCull.w || aMeta.w <= 0.0;
  if (uOnly == 1 && (slot > 0 || scroller.z < 0.5)) outside = true;
  int clip = int(aMeta.y + (aMeta.y < 0.0 ? -0.5 : 0.5));
  if (!outside && clip >= 0) {
    // The fragment's point never leaves the quad by more than a pixel (multisampling); a whole
    // pixel past that, plus a float margin, both clip tests stay exact.
    clip = clipChain(clip, base, origin, origin + span, 2.0 * pixel + 0.0625);
    if (clip == -2) outside = true;
  }
  vec2 target = (point * scale + offset) * uScale;
  // Targets are stored top row first, so CSS y grows with clip-space y.
  gl_Position = outside ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(target / uTarget * 2.0 - 1.0, 0.0, 1.0);

  vPoint = point;
  vRect = rect;
  vRadii = aRadii;
  vPaint = aPaint;
  vExtra = aExtra;
  vInk = aInk;
  vKind = kind;
  vClip = clip;
  vPage = int(aOwner.y + 0.5);
  vOpacity = aMeta.w;
  vPixel = pixel;
  vBase = base;
}
`;const Zi=["uScroll","uOwners","uClips","uPages","uSpace","uLocalOrigin","uScale","uTarget","uCull","uOnly"],Ct=4,xn=5,wn=6,yn=7;class st{constructor(e,t){this.gl=e,this.vaos=new Map,this.groups=new Map,this.clipVersion=-1,this.frameScroll=new Float32Array(4),this.frameScrollVersion=Number.NaN,this.uploadedScrollVersion=Number.NaN,this.frameOwners=null,this.ownersStale=!1,this.program=Le(e,t??st.begin(e)),this.u=Fe(e,this.program,Zi),this.buffer=e.createBuffer(),this.scroll=new Ye(e,1024),this.scrollOnly=new Ye(e,1024),this.owners=new Ye(e,2),this.clips=new Ye(e,768),this.empty=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.empty),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.useProgram(this.program),e.uniform1i(this.u.uScroll,Ct),e.uniform1i(this.u.uOwners,xn),e.uniform1i(this.u.uClips,wn),e.uniform1iv(this.u.uPages,Array.from({length:Lt},(n,s)=>yn+s)),this.scroll.upload(new Float32Array(4),1),this.scrollOnly.upload(new Float32Array(4),1),this.owners.upload(new Float32Array(8),2),this.clips.upload(new Float32Array(12),3)}static begin(e){return Ae(e,"item",Qi,$i)}clearVaos(){const e=this.gl;for(const t of this.vaos.values())e.deleteVertexArray(t);this.vaos.clear()}vaoFor(e){const t=this.vaos.get(e);if(t)return t;const n=this.gl,s=n.createVertexArray(),r=he*4;n.bindVertexArray(s),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);for(let o=0;o<8;o+=1)n.enableVertexAttribArray(o),n.vertexAttribDivisor(o,1),n.vertexAttribPointer(o,4,n.FLOAT,!1,r,e*r+o*16);return this.vaos.set(e,s),s}sync(e,t,n){const s=this.gl,{data:r,groups:o,rebuilt:a,dirtyStart:l,dirtyEnd:c}=e.instances(t);if(a?(s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,r.byteLength?r:new Float32Array(he),s.DYNAMIC_DRAW),this.clearVaos(),this.groups=o):c>l&&(s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferSubData(s.ARRAY_BUFFER,l*he*4,r.subarray(l*he,c*he))),n!==this.clipVersion){const u=e.clipData();this.clips.upload(u.data,Math.max(1,u.count)*3),this.clipVersion=n}}setFrame(e,t,n){this.frameScroll=e,this.frameScrollVersion=t,this.frameOwners=n,this.ownersStale=!0}hasItems(e){return(this.groups.get(e)?.count??0)>0}paint(e,t,n,s){const r=this.groups.get(e);if(!r||r.count===0||!this.beginPaint(e!==0,t,n))return;const o=this.gl;this.drawRuns(r.runs,s),o.bindVertexArray(null),o.disable(o.BLEND)}paintMany(e,t,n,s){if(!e.length||!this.beginPaint(!0,t,n))return;const r=this.gl;for(let o=0;o<e.length;o+=1){const a=this.groups.get(e[o]);!a||a.count===0||this.drawRuns(a.runs,s)}r.bindVertexArray(null),r.disable(r.BLEND)}drawRuns(e,t){const n=this.gl;for(const s of e){for(let r=0;r<Lt;r+=1){const o=s.pages[r];this.bind(yn+r,(o===void 0?null:t.texture(o))??this.empty)}n.bindVertexArray(this.vaoFor(s.start)),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,s.count)}}reset(){this.clearVaos(),this.groups=new Map,this.clipVersion=-1,this.frameScrollVersion=Number.NaN,this.uploadedScrollVersion=Number.NaN,this.frameOwners=null,this.ownersStale=!1}dispose(){const e=this.gl;this.clearVaos(),e.deleteBuffer(this.buffer),e.deleteTexture(this.empty),this.scroll.dispose(),this.scrollOnly.dispose(),this.owners.dispose(),this.clips.dispose(),e.deleteProgram(this.program)}beginPaint(e,t,n){const s=this.gl,[r,o,a,l]=n.region;if(a<=r||l<=o)return!1;if(!n.only&&this.uploadedScrollVersion!==this.frameScrollVersion){const u=this.frameScroll;this.scroll.upload(u,Math.max(1,u.length/4)),this.uploadedScrollVersion=this.frameScrollVersion}if(e&&this.ownersStale&&this.frameOwners){const u=this.frameOwners();this.owners.upload(u,Math.max(2,u.length/4)),this.ownersStale=!1}s.bindFramebuffer(s.FRAMEBUFFER,t.framebuffer),s.viewport(0,0,t.width,t.height),s.enable(s.SCISSOR_TEST),s.scissor(r,o,a-r,l-o),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(this.program);const c=this.u;return s.uniform1i(c.uSpace,n.space),s.uniform2f(c.uLocalOrigin,n.localOrigin[0],n.localOrigin[1]),s.uniform1f(c.uScale,n.scale),s.uniform2f(c.uTarget,t.width,t.height),s.uniform4f(c.uCull,r,o,a,l),s.uniform1i(c.uOnly,n.only?1:0),n.only?(this.scrollOnly.upload(n.only,Math.max(1,n.only.length/4)),this.bind(Ct,this.scrollOnly.texture)):this.bind(Ct,this.scroll.texture),this.bind(xn,this.owners.texture),this.bind(wn,this.clips.texture),!0}bind(e,t){const n=this.gl;n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,t)}}const Re=64,rt=128,we=60,Ji=12,es=2e5,ts=400,ns=600,Dt=300,Ut=2,is=6e5,ss=24,Sn=6,rs=1e4,zt=200,ot=150,os=3,as=.5;class ls{constructor(e,t,n,s=n){this.canvas=e,this.gl=t,this.desynchronized=n,this.mobile=s,this.list=new mi,this.gpu=null,this.starting=null,this.slots=new Map,this.kept=new Map,this.facts=new Map,this.page={target:null,signature:"",valid:[],usedAt:0,changedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0,this.scrollVersion=0,this.scrolledAt=-1/0,this.lastOffsets=new Float32Array(0),this.frameIndex=0,this.recentWidths=new Float64Array(we),this.recentHeights=new Float64Array(we),this.recentCount=0,this.recentNext=0,this.drewAt=-1/0,this.planned=new Set,this.regions=new Map,this.spots=new Map,this.frostNeed=new Map,this.frosts=new Map,this.pictures=[],this.jobs=[],this.sortedJobs=[],this.textureOrder=new Map,this.ownerById=new Map,this.ownerBuf=new Float32Array(0),this.sent=null,this.lateness=0,this.easedUntil=-1/0,this.onWiped=null,this.atlas=new ci(t),this.maxTexture=t.getParameter(t.MAX_TEXTURE_SIZE);const r=t.getParameter(t.MAX_VIEWPORT_DIMS);this.maxCanvas=Math.min(this.maxTexture,r[0]??4096,r[1]??4096,8192),this.starting=En(t),Me(t)===null&&this.start()}start(){if(this.gpu)return!0;const e=this.starting;if(!e||this.gl.isContextLost())return!1;const t=Me(this.gl);for(const n of[e.item,e.frost.down,e.frost.blur,e.glass])if(!Ke(this.gl,n,t))return!1;return this.starting=null,this.gpu=Tn(this.gl,e),!0}warm(e,t=!0){const n=this.gpu?.glass;if(!n||this.gl.isContextLost())return!1;const s=zi(e),r=n.parallel&&n.warmNext(s);return n.settle(t)||r?!0:n.warmNext(s)}get startPending(){return this.starting!==null&&!this.gl.isContextLost()}get linksInBackground(){return this.gpu?.glass.parallel??!1}attach(e,t){this.detach(e);const n={canvas:t??new OffscreenCanvas(1,1),sent:!t,context:null,direct:null,stretched:!1,signatureLo:NaN,copiedLo:NaN,nearLo:NaN,nearHi:NaN,cutX:NaN,cutY:NaN,wholeX:!1,wholeY:!1,signatureHi:NaN,stillLo:NaN,stillHi:NaN,drawnAt:-1/0,streak:0,eased:!1,under:new Map,labels:null,labelSignature:"",shown:null,compositeOp:"source-over",unsent:!1};this.desynchronized||this.open(n,0),this.slots.set(e,n)}open(e,t){if(e.context||e.direct)return;const{canvas:n}=e,s=()=>e.direct=n.getContext("bitmaprenderer",{alpha:!0});if(!(this.desynchronized&&t>=es&&s())&&(e.context=n.getContext("2d",{alpha:!0,desynchronized:this.desynchronized}),n.addEventListener?.("contextrestored",()=>{ct(e),this.onWiped?.()}),!(e.context||this.desynchronized&&s())))throw new Error("Cannot present glass without a worker 2D canvas")}ready(e,t){if(e.context||e.direct||e.sent)return;this.open(e,t.width*t.height);const n=e.direct;if(n){const r=new OffscreenCanvas(2,2);r.getContext("2d"),n.transferFromImageBitmap(r.transferToImageBitmap());return}const s=e.context;s&&(e.canvas.width=t.width,e.canvas.height=t.height,s.fillStyle="rgb(0 0 0 / .004)",s.fillRect(0,0,1,1))}detach(e){this.kept.delete(e),this.facts.delete(e);const t=this.slots.get(e);t&&(q(this.gl,t.labels),this.slots.delete(e))}complete(e){const t=e.surfaces;let n=0;for(const r of t){const o=this.kept.get(r.id),a=r.material??o?.material,l=r.shapes??o?.shapes;if(!a||!l){n+=1;continue}o?(o.material=a,o.shapes=l):this.kept.set(r.id,{material:a,shapes:l}),r.material=a,r.shapes=l}const s=n?e.surfaces.filter(r=>r.material&&r.shapes):e.surfaces;return{...e,surfaces:s}}display(e){this.list.apply(e,this.atlas);for(const t of this.atlas.dropped)console.warn(`liquid-glass: bitmap ${t} does not fit the texture atlas and is not drawn`);this.atlas.dropped.clear()}tidy(){return!this.gpu||this.gl.isContextLost()?!1:performance.now()-this.scrolledAt<ns?!0:(this.atlas.compact()||this.atlas.reserve(),!1)}lose(){this.starting=null,this.gpu=null}restore(e,t=this.canvas){this.canvas=t,this.gl=e,this.atlas.restore(e),this.list.invalidate(),this.page={target:null,signature:"",valid:[],usedAt:0,changedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0;for(const s of this.slots.values())ct(s),s.labels=null,s.labelSignature="";this.starting=En(e);const n=this.starting;this.starting=null,this.gpu=Tn(e,n)}get measuring(){return this.gpu?.meter.busy??!1}nextReadingPollMs(e){return this.gpu?.meter.nextPollMs(e)??-1}readings(){const e=this.gpu;return!e||this.gl.isContextLost()?[]:e.meter.collect()}get lost(){return this.gpu===null||this.gl.isContextLost()}render(e,t=!1){const n=this.draw(e);return t||(n.copy+=this.present()),n}hashItems(e){p.exact(this.list.ownerVersion(e)),this.list.scrollStamp(e,this.lastOffsets,null,ut)}present(){if(!this.pictures.length)return 0;const e=performance.now();for(const{bitmap:t,copies:n}of this.pictures){for(const s of n){const{slot:r,canvasWidth:o,canvasHeight:a}=s;(r.canvas.width!==o||r.canvas.height!==a)&&(r.canvas.width=o,r.canvas.height=a,r.compositeOp="source-over"),r.direct?r.direct.transferFromImageBitmap(t):this.copy(t,s),r.unsent=r.sent}t.close()}return this.pictures.length=0,performance.now()-e}get wiped(){for(const{context:e}of this.slots.values())if(e?.isContextLost?.())return!0;return!1}changed(){const e=[];for(const[t,n]of this.slots)!n.context||n.signatureLo===n.copiedLo||Number.isNaN(n.signatureLo)||(n.copiedLo=n.signatureLo,e.push({surface:t,canvas:n.canvas}));return e}outgoing(){const e=[];for(const[t,n]of this.slots){if(!n.unsent||!n.context)continue;n.unsent=!1;const s=n.canvas.transferToImageBitmap();n.context.globalCompositeOperation=n.compositeOp="copy",n.context.drawImage(s,0,0),e.push({surface:t,image:s})}return e}discard(){for(const{bitmap:e}of this.pictures)e.close();this.pictures.length=0}draw(e){this.discard();const t={underlay:0,frost:0,glass:0,copy:0,surfaces:0,partial:0,pixels:0,held:0},n=this.gpu;if(!n||this.gl.isContextLost())return t;const s=this.gl;this.frameIndex+=1,n.frost.beginFrame();const{width:r,height:o,dpr:a}=e.viewport;if(r<=0||o<=0)return t;const l=Math.min(a,this.maxTexture/r,this.maxTexture/o),c=Math.max(1,Math.round(r*l)),u=Math.max(1,Math.round(o*l));(c!==this.sceneWidth||u!==this.sceneHeight)&&this.resizeScene(c,u);const d=[0,0,r,o],f=performance.now();let b=f;this.watchGpu(f);const v={width:r,height:o},S=this.list.scrollOffsets(e.scroll);let x=0;if(!As(S,this.lastOffsets)){if(this.lastOffsets.length===S.length)for(let h=0;h<S.length;h+=4)x=Math.max(x,Math.abs(S[h]-this.lastOffsets[h]),Math.abs(S[h+1]-this.lastOffsets[h+1]));this.scrollVersion+=1,this.lastOffsets.length===S.length?this.scrolledAt=f:this.lastOffsets=new Float32Array(S.length),this.lastOffsets.set(S)}const g=f-this.scrolledAt<ot-20,m=this.lastOffsets;this.list.assignAnchors(e.surfaces,m),this.list.assignAnchors(e.offscreen,m);const E=[],y=this.planned;y.clear();for(const h of e.surfaces){const w=this.slots.get(h.id);if(!w)continue;const A=cs(h,this.factsFor(h),d,this.dprFor(w,h,a,f),this.mobile);if(F(A.canvas)&&F(A.paint)){this.ready(w,A);continue}E.push(A),y.add(h.id)}for(const[h,w]of this.slots)y.has(h)||ct(w);E.sort((h,w)=>h.surface.rank-w.surface.rank||h.surface.id-w.surface.id);for(const h of E){const{material:w,shapes:A}=h.facts;p.begin(),Ss(p,h.surface,A.lo,A.hi,w.lo,w.hi);const{id:L,labelsInGlass:k}=h.surface;k&&this.hashItems(L),p.finish(),h.selfLo=p.lo,h.selfHi=p.hi,p.begin(),p.pair(h.selfLo,h.selfHi),k||this.hashItems(L),p.finish(),h.partLo=p.lo,h.partHi=p.hi,p.begin(),p.pair(h.partLo,h.partHi),p.exact(h.surface.screen.x),p.exact(h.surface.screen.y),p.finish(),h.fullLo=p.lo,h.fullHi=p.hi}const T=[];E.forEach((h,w)=>{let A=0;for(let L=0;L<w;L+=1){const k=E[L];!k||k.surface.rank>=h.surface.rank||k.level<A||(W(k.casts,h.over)||W(h.casts,k.over))&&(A=k.level+1)}h.level=A,(T[A]??=[]).push(h)});const _=T.map(()=>[]);for(let h=T.length-1;h>=0;h-=1){let w=_[h+1]??[];for(const A of T[h]??[])w=hi(w,z(A.paint,d));_[h]=w}const M=[];for(let h=0;h<T.length;h+=1){const w=M[h-1];if(!w){p.begin(),p.exact(this.list.pageVersion),this.list.scrollStamp(0,m,d,ut),p.exact(c),p.exact(u),p.finish(),M.push({key:"page",signature:`${p.lo}:${p.hi}`,lo:p.lo,hi:p.hi,layer:this.page});continue}const A=T[h-1]??[],L=_[h]??[];if(!A.some(B=>L.some(ge=>W(B.footprint,ge)))){M.push(w);continue}const k=this.layers[h]??={target:null,signature:"",valid:[],usedAt:0,changedAt:-1/0};p.begin(),p.pair(w.lo,w.hi);for(const B of A)bs(B.footprint,k.valid,L)&&p.pair(B.fullLo,B.fullHi);p.finish(),M.push({key:`layer${h}`,signature:`${p.lo}:${p.hi}`,lo:p.lo,hi:p.hi,layer:k})}const P=this.frostNeed;P.clear();for(const h of E){const w=M[h.level];if(!w||h.sigma<=0)continue;const A=Fn(w,h.sigma,h.gamma),L=P.get(A);L?L.push(h.read):P.set(A,[h.read])}for(const h of E){const w=this.list.pageStamp(h.paint,this.lastOffsets);if(this.mobile&&h.sigma>0){const{screen:X}=h.surface;p.begin(),p.exact(this.list.pageStamp(h.clear,this.lastOffsets)),this.list.scrollStamp(0,this.lastOffsets,h.clear,ut),p.pair(h.selfLo,h.selfHi);for(const We of[X.x,X.y,X.width,X.height,h.dpr])p.exact(We);p.exact(this.sceneWidth),p.exact(this.sceneHeight),p.finish(),h.stillLo=p.lo,h.stillHi=p.hi}const{screen:A}=h.surface,{cutX:L,cutY:k}=h;p.begin(),p.exact(w),this.list.scrollStamp(0,this.lastOffsets,h.paint,ut,A.x,A.y);for(const X of E){if(X===h)break;Gt(X,h)&&(p.pair(X.partLo,X.partHi),p.exact(at(X.surface.screen.x-A.x)),p.exact(at(X.surface.screen.y-A.y)))}p.finish();const B=p.lo,ge=p.hi;p.begin(),p.pair(B,ge),p.pair(h.selfLo,h.selfHi),p.exact(h.dpr),p.exact(this.sceneWidth),p.exact(this.sceneHeight),p.finish(),h.nearLo=p.lo,h.nearHi=p.hi,p.begin(),p.pair(B,ge),p.exact(at(A.x*a%1)),p.exact(at(A.y*a%1)),p.exact(L),p.exact(k);for(const X of E){if(X===h)break;Gt(X,h)&&p.pair(X.lo,X.hi)}p.finish();const me=p.lo,be=p.hi;p.begin(),p.pair(me,be),p.exact(A.width),p.exact(A.height),p.exact(this.sceneWidth),p.exact(this.sceneHeight),p.finish(),h.backdropLo=p.lo,h.backdropHi=p.hi,p.begin(),p.pair(me,be),p.pair(h.selfLo,h.selfHi),p.exact(h.dpr),p.exact(this.sceneWidth),p.exact(this.sceneHeight),p.finish(),h.lo=p.lo,h.hi=p.hi}const N=[],O=E.filter(h=>{const w=this.slots.get(h.surface.id);if(!w)return!1;if(F(h.canvas))return ct(w),!1;if(w.signatureLo===h.lo&&w.signatureHi===h.hi)return!1;const{body:A}=h;if(x>0&&!(h.wholeX&&h.wholeY)&&Math.max(A[2]-A[0],A[3]-A[1])<x*2)return t.held=t.held?Math.min(t.held,16):16,!1;const L=f-w.drawnAt<ot;return g&&w.nearLo===h.nearLo&&w.nearHi===h.nearHi&&(w.cutX!==w.cutX||w.cutX===h.cutX||w.wholeX&&(L||h.cutX===h.cutX))&&(w.cutY!==w.cutY||w.cutY===h.cutY||w.wholeY&&(L||h.cutY===h.cutY))?(t.held=t.held?Math.min(t.held,ot):ot,!1):!this.mobile||h.sigma<=0||w.stillLo!==h.stillLo||w.stillHi!==h.stillHi||hs(h,E,w.under)>as?!0:(N.push({plan:h,slot:w}),!1)});if(N.length){N.sort((w,A)=>w.slot.drawnAt-A.slot.drawnAt);const h=w=>w.drawnAt+ts-f;if(h(N[0].slot)<=0&&O.push(N.shift().plan),N[0]){const w=Math.max(1,h(N[0].slot));t.held=t.held?Math.min(t.held,w):w}}const I=O.length===0&&f-this.drewAt>=Dt;if(I)for(const h of E)this.slots.get(h.surface.id)?.stretched&&O.push(h);const G=this.regions;G.clear();const V=[],le=[];for(const h of O){const w=this.slots.get(h.surface.id);if(!w)continue;const A=this.changedRegion(h,w);if(F(A)&&!I){w.signatureLo=h.lo,w.nearLo=h.nearLo,w.nearHi=h.nearHi,w.cutX=h.cutX,w.cutY=h.cutY,w.wholeX=h.wholeX,w.wholeY=h.wholeY,w.signatureHi=h.hi;continue}this.open(w,h.width*h.height),V.push(h),w.direct?G.set(h,[0,0,h.width,h.height]):(G.set(h,A),le.push(h))}if(t.surfaces=V.length,e.trace&&(t.redrawn=V.map(h=>h.surface.id)),!V.length)return this.settleLater(t,f),this.sweep(n),t;I||this.fit(V,f-this.drewAt<Dt),this.drewAt=f;for(const h of V)h.set.shapes.length&&n.glass.prepare(h.set);n.painter.sync(this.list,this.atlas,this.list.clipVersion),n.painter.setFrame(m,this.scrollVersion,()=>this.ownerTable(e.surfaces,m));const Zn=this.place(le,G,le.length<V.length),C=new qt(this.canvas.width,this.canvas.height),D=this.frosts;D.clear();const Ee=(h,w)=>{if(h.sigma<=0)return null;const A=Fn(w,h.sigma,h.gamma);let L=D.get(A);if(!L){const k=performance.now(),B=w.layer.target;if(!B)return null;L=n.frost.ensure(w.key,{target:B,signature:w.signature,valid:w.layer.valid},h.sigma,h.gamma,P.get(A)??[h.read],v),D.set(A,L),t.frost+=performance.now()-k}return L};let U=[];const se=this.jobs;se.length=0;const re=[];this.textureOrder.clear();const Ie=V.reduce((h,w)=>Math.max(h,w.level),-1);for(let h=0;h<=Ie;h+=1){const w=M[h],A=T[h];if(!(!w||!A)){b=performance.now(),h===0?this.ensurePage(n,w,_[0]??[],l,d):w.key!==M[h-1]?.key&&this.ensureLayer(n,w,M[h-1],T[h-1]??[],_[h]??[],l,d,v,Ee),w.layer.usedAt=this.frameIndex,t.underlay+=performance.now()-b;for(const L of A){const k=G.get(L),B=this.slots.get(L.surface.id);if(!k||!B)continue;const ge=w.layer.target;if(!ge)continue;const me=k[2]-k[0],be=k[3]-k[1];(me!==L.width||be!==L.height)&&(t.partial+=1),t.pixels+=me*be;const X=Ee(L,w);b=performance.now();const{direct:We}=B;let Te=We?[0,0]:Zn.get(L)??C.place(me,be);if(Te||(this.drawJobs(n,se,v),se.length=0,t.copy+=this.take(U),U=[],C.reset(),Te=C.place(me,be)),!Te)continue;const Ws=this.labelsFor(n,L,B,l),Jn=[Te[0]-k[0],Te[1]-k[1]],ei={plan:L,fill:We!==null,x:Jn[0],y:Jn[1],region:k,backdrop:ge,frost:X,labels:Ws,backdropKey:this.textureKey(ge.texture),frostKey:X?this.textureKey(X.texture):-1};if(B.signatureLo=L.lo,B.nearLo=L.nearLo,B.nearHi=L.nearHi,B.cutX=L.cutX,B.cutY=L.cutY,B.wholeX=L.wholeX,B.wholeY=L.wholeY,B.signatureHi=L.hi,B.stillLo=L.stillLo,B.stillHi=L.stillHi,B.streak=f-B.drawnAt<zt?B.streak+1:1,B.drawnAt=f,this.mobile&&L.sigma>0){B.under.clear();for(const Jt of E)Ht(Jt,L)&&B.under.set(Jt.surface.id,lt(Jt))}We?re.push({job:ei,slot:B}):(se.push(ei),U.push({slot:B,x:Te[0],y:Te[1],width:me,height:be,dx:k[0],dy:k[1],canvasWidth:L.width,canvasHeight:L.height})),t.glass+=performance.now()-b}}}this.drawJobs(n,se,v),s.disable(s.SCISSOR_TEST),t.copy+=this.take(U);const J=({job:h})=>h.plan.width*h.plan.height;if(re.sort((h,w)=>J(w)-J(h)),I&&re.reverse(),re.forEach(({job:h,slot:w},A)=>{I?this.resize(h.plan.width,h.plan.height):this.tighten(re.slice(A).map(L=>L.job.plan)),t.copy+=this.handOver(n,h,w,v)}),this.mobile&&!this.desynchronized&&a>Ut&&!this.sent){const h=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);h&&(this.sent={sync:h,at:performance.now()}),s.flush()}return this.settleLater(t,f),n.meter.flush(),s.disable(s.SCISSOR_TEST),this.sweep(n),t}watchGpu(e){const t=this.sent;if(!t)return;const n=this.gl,s=e-t.at>=ss,r=n.getSyncParameter(t.sync,n.SYNC_STATUS)===n.SIGNALED;!r&&!s||(n.deleteSync(t.sync),this.sent=null,this.lateness=Math.min(Sn,Math.max(0,this.lateness+(r?-1:1))),this.lateness===Sn&&(this.easedUntil=e+rs))}dprFor(e,t,n,s){const r=s-e.drawnAt<zt,{size:o,bleed:a,shapes:l,material:c,labelsInGlass:u}=t,d=(o.width+a[1]+a[3])*(o.height+a[0]+a[2])*n*n,f=this.mobile&&!this.desynchronized&&d>=is&&c.frost>0&&!u,b=l.filter(({role:v})=>v==="body").length>1;return e.eased=n>Ut&&(r?e.eased||f&&e.streak>=2||s<this.easedUntil&&e.streak>=3:f&&b),e.eased?Ut:n}settleLater(e,t){for(const n of this.slots.values()){if(!n.eased||n.shown===null)continue;const s=Math.max(1,n.drawnAt+zt-t);e.held=e.held?Math.min(e.held,s):s}for(const n of this.slots.values()){if(!n.stretched||n.shown===null)continue;const s=Math.max(1,this.drewAt+Dt-t);e.held=e.held?Math.min(e.held,s):s;return}}reset(){const e=this.gl;this.discard();for(const t of this.slots.values())q(e,t.labels);this.slots.clear(),this.kept.clear(),this.facts.clear(),q(e,this.page.target);for(const t of this.layers)q(e,t?.target);this.page={target:null,signature:"",valid:[],usedAt:0,changedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0,this.scrollVersion=0,this.lastOffsets=new Float32Array(0),this.frameIndex=0,this.recentCount=0,this.recentNext=0,this.drewAt=-1/0,this.list.reset(),this.atlas.reset(),this.gpu&&(this.gpu.painter.reset(),this.gpu.frost.reset(),this.gpu.meter.reset())}dispose(){const e=this.gl;if(this.discard(),this.gpu&&(this.gpu.painter.dispose(),this.gpu.frost.dispose(),this.gpu.glass.dispose(),this.gpu.meter.dispose()),this.starting){const{item:t,frost:n,glass:s,measure:r}=this.starting;for(const o of[t,n.down,n.blur,s,r])ce(e,o);this.starting=null}q(e,this.page.target);for(const t of this.layers)q(e,t?.target);for(const t of this.slots.values())q(e,t.labels);this.atlas.dispose(),this.slots.clear(),e.getExtension("WEBGL_lose_context")?.loseContext()}resizeScene(e,t){this.gpu?.meter.forget(),q(this.gl,this.page.target);for(const n of this.layers)q(this.gl,n?.target);this.page={target:null,signature:"",valid:[],usedAt:0,changedAt:-1/0},this.layers=[],this.sceneWidth=e,this.sceneHeight=t}factsFor(e){const t=this.facts.get(e.id);if(t&&t.material.material===e.material&&t.shapes.shapes===e.shapes)return t;const n=t&&t.material.material===e.material?t.material:fs(e.material),s=t&&t.shapes.shapes===e.shapes?t.shapes:us(e),r=t!==void 0&&t.shapes===s&&t.material.shadowReach===n.shadowReach,o={material:n,shapes:s,draw:r?t.draw:ps(s.set,n.shadowReach),boxes:r?t.boxes:ds(s.set,n.shadowReach)};return this.facts.set(e.id,o),o}textureKey(e){let t=this.textureOrder.get(e);return t===void 0&&(t=this.textureOrder.size,this.textureOrder.set(e,t)),t}ownerTable(e,t){const n=this.list.ownerSlots(),s=Math.max(1,n.size)*8;this.ownerBuf.length!==s?this.ownerBuf=new Float32Array(s):this.ownerBuf.fill(0);const r=this.ownerBuf,o=this.ownerById;o.clear();for(const a of e)o.set(a.id,a);for(const[a,l]of n){if(a===0)continue;const c=o.get(a),u=this.list.ownerBaseScroller(a),d=l*8;if(c){const[f,b]=Mt(c);r[d]=c.screen.x,r[d+1]=c.screen.y,r[d+2]=f,r[d+3]=b}else r[d+2]=1,r[d+3]=1;r[d+4]=t[u*4]??0,r[d+5]=t[u*4+1]??0}return o.clear(),r}changedRegion(e,t){const n=e.surface,s=e.set,{material:r,boxes:o}=e.facts,a=e.facts.shapes.hashes,l=[0,0,e.width,e.height],c=s.shapes.length;p.begin(),p.exact(e.width),p.exact(e.height),p.exact(e.dpr),p.exact(n.bleed.length);for(const y of n.bleed)p.exact(y);p.exact(n.size.width),p.exact(n.size.height),p.pair(r.wholeLo,r.wholeHi),p.flag(n.labelsInGlass),n.labelsInGlass&&this.hashItems(n.id),p.exact(s.bodyEnd),p.exact(s.lensEnd),p.exact(c),p.finish();const u=p.lo,d=p.hi;p.begin(),p.pair(e.backdropLo,e.backdropHi),p.pair(r.lo,r.hi),p.finish();const f=p.lo,b=p.hi,v=t.shown,{draw:S}=e.facts,[x,,,g]=n.bleed;if(t.shown={wholeLo:u,wholeHi:d,insideLo:f,insideHi:b,shapes:a,boxes:o,draw:S,left:g,top:x},!v||v.wholeLo!==u||v.wholeHi!==d){if(!v||v.left!==g||v.top!==x||t.canvas.width!==e.width||t.canvas.height!==e.height)return l;const y=te(S,v.draw),T=ve(K([y[0]+g,y[1]+x,y[2]+g,y[3]+x],1/e.dpr),e.dpr,e.width,e.height);return F(T)||ht(T)>.9*ht(l)?l:T}let m=v.insideLo!==f||v.insideHi!==b?e.facts.shapes.inside:Y;if(v.shapes!==a||v.boxes!==o)for(let y=0;y<c;y+=1)a[y*2]===v.shapes[y*2]&&a[y*2+1]===v.shapes[y*2+1]||(m=te(m,te(o[y]??Y,v.boxes[y]??Y)));if(F(m))return Y;for(let y=!0;y;){y=!1;for(let T=s.bodyEnd;T<s.lensEnd;T+=1){const _=o[T];!_||Ne(m,_)||!W(m,_)||(m=te(m,_),y=!0)}}const E=ve(K([m[0]+g,m[1]+x,m[2]+g,m[3]+x],1/e.dpr),e.dpr,e.width,e.height);return ht(E)>.7*ht(l)?l:E}marginOf(e,t){if(t)return Re;const n=this.frameIndex-e.changedAt<=2;return e.changedAt=this.frameIndex,n?0:Re}ensurePage(e,t,n,s,r){const o=t.layer,a=o.signature===t.signature&&o.target!==null,l=a?n.filter(x=>!on(o.valid,x)):n;if(!l.length)return;const c=this.marginOf(o,a),u=this.gl;o.target??=oe(u,this.sceneWidth,this.sceneHeight);const d=[],[f,b,v,S]=this.list.backdrop;for(const x of l){const g=ve(z(K(x,c),r),s,this.sceneWidth,this.sceneHeight);F(g)||(u.bindFramebuffer(u.FRAMEBUFFER,o.target.framebuffer),u.viewport(0,0,this.sceneWidth,this.sceneHeight),u.enable(u.SCISSOR_TEST),u.scissor(g[0],g[1],g[2]-g[0],g[3]-g[1]),u.clearColor(f*S,b*S,v*S,S),u.clear(u.COLOR_BUFFER_BIT),e.painter.paint(0,o.target,{space:0,localOrigin:[0,0],scale:s,region:g},this.atlas),d.push(Bn(g,s)))}o.valid=an(a?o.valid:[],d),o.signature=t.signature}ensureLayer(e,t,n,s,r,o,a,l,c){const u=t.layer,d=n?.layer.target;if(!n||!d)return;const f=u.signature===t.signature&&u.target!==null,b=f?r.filter(y=>!on(u.valid,y)):r;if(!b.length)return;const v=this.marginOf(u,f),S=this.gl,x=u.target??=oe(S,this.sceneWidth,this.sceneHeight),g=[],m=[];for(const y of b){const T=z(z(K(y,v),rn(n.layer.valid,y)),a),_=ve(T,o,this.sceneWidth,this.sceneHeight);F(_)||m.push({region:T,pixels:_})}const E=[];for(const y of s){if(!m.some(({region:_})=>W(y.footprint,_)))continue;const T=this.slots.get(y.surface.id);E.push({plan:y,labels:T?this.labelsFor(e,y,T,o):null,frost:c(y,n)})}for(const{region:y,pixels:T}of m){S.disable(S.SCISSOR_TEST),S.bindFramebuffer(S.READ_FRAMEBUFFER,d.framebuffer),S.bindFramebuffer(S.DRAW_FRAMEBUFFER,x.framebuffer),S.blitFramebuffer(T[0],T[1],T[2],T[3],T[0],T[1],T[2],T[3],S.COLOR_BUFFER_BIT,S.NEAREST),S.bindFramebuffer(S.READ_FRAMEBUFFER,null),S.bindFramebuffer(S.DRAW_FRAMEBUFFER,null);let _=!0;for(let M=0;M<E.length&&_;M+=1){const P=E[M].plan.footprint;if(W(P,y))for(let N=M+1;N<E.length;N+=1){const O=E[N].plan.footprint;if(W(O,y)&&W(P,O)){_=!1;break}}}if(e.glass.beginBatch(),_){const M=[];for(const{plan:P,labels:N,frost:O}of E){if(!W(P.footprint,y))continue;const I=P.surface,[G,V]=P.scale;e.glass.draw({surface:I,set:P.set,framebuffer:x.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:ve(z(P.footprint,y),o,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(o*G),1/(o*V),-I.screen.x/G,-I.screen.y/V],pixel:1/(o*Math.min(G,V)),backdrop:d.texture,viewport:l,frost:O,labels:N,blend:!0,opacity:I.opacity,materialLo:P.facts.material.lo,materialHi:P.facts.material.hi}),!(I.labelsInGlass&&N)&&e.painter.hasItems(I.id)&&M.push(I.id)}e.glass.endBatch(),M.length&&e.painter.paintMany(M,x,{space:0,localOrigin:[0,0],scale:o,region:T},this.atlas)}else{for(const{plan:M,labels:P,frost:N}of E){if(!W(M.footprint,y))continue;const O=M.surface,[I,G]=M.scale;e.glass.draw({surface:O,set:M.set,framebuffer:x.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:ve(z(M.footprint,y),o,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(o*I),1/(o*G),-O.screen.x/I,-O.screen.y/G],pixel:1/(o*Math.min(I,G)),backdrop:d.texture,viewport:l,frost:N,labels:P,blend:!0,opacity:O.opacity,materialLo:M.facts.material.lo,materialHi:M.facts.material.hi}),!(O.labelsInGlass&&P)&&e.painter.hasItems(O.id)&&(e.glass.endBatch(),e.painter.paint(O.id,x,{space:0,localOrigin:[0,0],scale:o,region:T},this.atlas),e.glass.beginBatch())}e.glass.endBatch()}g.push(Bn(T,o))}u.valid=an(f?u.valid:[],g),u.signature=t.signature}labelsFor(e,t,n,s){const r=t.surface;if(!r.labelsInGlass||!e.painter.hasItems(r.id))return null;const o=this.gl,a=t.set.shapes[0]?.selectionColor&&t.dpr<2&&Math.max(t.width,t.height)*2<=this.maxTexture,l=t.dpr*(a?2:1),c=a?1:r.bleed[0],u=a?1:r.bleed[3],d=a?Math.ceil((r.size.width+2)*l):t.width,f=a?Math.ceil((r.size.height+2)*l):t.height;(!n.labels||n.labels.width!==d||n.labels.height!==f)&&(q(o,n.labels),n.labels=oe(o,d,f),n.labelSignature=""),p.begin(),this.hashItems(r.id),p.finish();const b=`${p.lo}:${p.hi}:${r.bleed.join(",")}:${l}:${s}`;return n.labelSignature!==b&&(o.bindFramebuffer(o.FRAMEBUFFER,n.labels.framebuffer),o.disable(o.SCISSOR_TEST),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),e.painter.paint(r.id,n.labels,{space:1,localOrigin:[u,c],scale:l,region:[0,0,d,f]},this.atlas),n.labelSignature=b),{texture:n.labels.texture,map:[l/d,l/f,u*l/d,c*l/f]}}drawJobs(e,t,n){if(!t.length)return;const s=this.gl;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,this.canvas.width,this.canvas.height),s.disable(s.SCISSOR_TEST),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);const r=this.sortedJobs;r.length=0;for(const o of t)r.push(o);r.sort(ms),e.glass.beginBatch();for(const o of r)this.drawPlaceholder(e,o,n);e.glass.endBatch(),r.length=0;for(const{plan:o,backdrop:a}of t){const l=gs(o);F(l)||e.meter.measure(o.surface.id,a.texture,l,n)}}drawPlaceholder(e,{plan:t,fill:n,x:s,y:r,region:o,backdrop:a,frost:l,labels:c},u){const d=t.surface,{width:f,height:b,dpr:v}=t,[S,x,g,m]=d.bleed,E=this.canvas.height;if(t.set.shapes.length===0)return;const y=z(t.facts.draw,[-m,-S,d.size.width+x,d.size.height+g]),T=z(ve([y[0]+m,y[1]+S,y[2]+m,y[3]+S],v,f,b),o);if(F(T))return;const _=n?this.canvas.width/f:1,M=n?E/b:1;e.glass.draw({surface:d,set:t.set,framebuffer:null,targetWidth:this.canvas.width,targetHeight:E,scissor:[s+Math.floor(T[0]*_),E-r-Math.ceil(T[3]*M),s+Math.ceil(T[2]*_),E-r-Math.floor(T[1]*M)],fragToLocal:[1/(_*v),-1/(M*v),-s/v-m,(E/M-r)/v-S],pixel:1/v,backdrop:a.texture,viewport:u,frost:l,labels:c,blend:!0,opacity:1,materialLo:t.facts.material.lo,materialHi:t.facts.material.hi})}take(e){if(!e.length)return 0;const t=performance.now();return this.pictures.push({bitmap:this.canvas.transferToImageBitmap(),copies:e}),performance.now()-t}copy(e,t){const{slot:n,x:s,y:r,width:o,height:a,dx:l,dy:c,canvasWidth:u,canvasHeight:d}=t,f=n.context;f&&(o===u&&a===d?n.compositeOp!=="copy"&&(f.globalCompositeOperation="copy",n.compositeOp="copy"):(n.compositeOp!=="source-over"&&(f.globalCompositeOperation="source-over",n.compositeOp="source-over"),f.clearRect(l,c,o,a)),f.drawImage(e,s,r,o,a,l,c,o,a))}resize(e,t){const{canvas:n}=this;n.width!==e&&(n.width=e),n.height!==t&&(n.height=t)}fit(e,t){let{width:n,height:s}=this.canvas,r=0,o=0;for(const a of e)this.slots.get(a.surface.id)?.direct&&(r=Math.max(r,a.width),o=Math.max(o,a.height));r<=n&&o<=s||(t||(n=s=0),this.resize(Math.max(n,r),Math.max(s,o)))}tighten(e){if(e.length<os)return;const t=Math.max(...e.map(s=>s.width)),n=Math.max(...e.map(s=>s.height));t*n*2<this.canvas.width*this.canvas.height&&this.resize(t,n)}handOver(e,t,n,s){const{width:r,height:o}=this.canvas;n.stretched=r!==t.plan.width||o!==t.plan.height,this.recentCount=0,this.drawJobs(e,[t],s),this.gl.disable(this.gl.SCISSOR_TEST),this.gl.finish();const a={x:0,y:0,dx:0,dy:0,width:r,height:o};return this.take([{slot:n,...a,canvasWidth:r,canvasHeight:o}])}place(e,t,n){const s=this.spots;if(s.clear(),!e.length)return s;let r=0,o=0;const a=e.map(x=>{const g=t.get(x)??[0,0,x.width,x.height],m=g[2]-g[0],E=g[3]-g[1];return r+=m*E,o=Math.max(o,m),{plan:x,w:m,h:E}});a.sort((x,g)=>g.h-x.h||g.w-x.w);const l=(x,g)=>{s.clear();const m=new qt(x,g);for(const{plan:E,w:y,h:T}of a){const _=m.place(y,T);if(!_)return!1;s.set(E,_)}return!0},c=Math.min(this.maxCanvas,On(Math.max(o,Math.sqrt(r)*1.25,rt),rt)),u=new qt(c,this.maxCanvas);for(const{w:x,h:g}of a)u.place(x,g);const d=Math.min(this.maxCanvas,On(Math.max(u.used,rt),rt));this.recentWidths[this.recentNext]=c,this.recentHeights[this.recentNext]=d,this.recentNext=(this.recentNext+1)%we,this.recentCount=Math.min(this.recentCount+1,we);let f=0,b=0;const v=this.canvas.width*this.canvas.height;let S=!1;for(let x=1;x<=this.recentCount;x+=1){const g=(this.recentNext+we-x)%we;if(f=Math.max(f,this.recentWidths[g]??0),b=Math.max(b,this.recentHeights[g]??0),this.mobile&&x===Ji&&v>4*f*b){this.recentCount=x,S=!0;break}}return S||=this.recentCount>=we&&v>2*f*b,(n||!S)&&l(this.canvas.width,this.canvas.height)||(this.canvas.width=Math.max(c,f,n?this.canvas.width:0),this.canvas.height=Math.max(d,b,n?this.canvas.height:0),l(this.canvas.width,this.canvas.height)||s.clear()),s}sweep(e){e.frost.sweep();for(let t=0;t<this.layers.length;t+=1){const n=this.layers[t];n?.target&&this.frameIndex-n.usedAt>120&&(e.meter.forget(),q(this.gl,n.target),n.target=null,n.signature="",n.valid=[])}}}function En(i){return{item:st.begin(i),frost:Je.begin(i),glass:vn.begin(i),measure:Me(i)===null?it.begin(i):null}}function Tn(i,e){const{item:t,frost:n,glass:s,measure:r}=e;let o=null,a=null,l=null;try{o=new st(i,t),a=new Je(i,n),l=new vn(i,s);const c=new it(i,r);return{painter:o,frost:a,glass:l,meter:c}}catch(c){throw o?o.dispose():ce(i,t),a?a.dispose():(ce(i,n.down),ce(i,n.blur)),l?l.dispose():ce(i,s),ce(i,r),c}}function cs(i,e,t,n,s){const r=Mt(i),o=_e(i,r,e.shapes.read),a=z(o,t),{sigma:l,gamma:c,frostReach:u}=e.material,d=l>0?z(K(a,u),t):a,f=K(_e(i,r,e.shapes.near),2*l),b=z(f,t),v=K(o,l>0?u:0),[S,x,g,m]=i.bleed,E=z(_e(i,r,[-m,-S,i.size.width+x,i.size.height+g]),t),{width:y,height:T}=i.size,_=te(K(e.draw,1),[0,0,y,T]),M=z(_e(i,r,_),E),P=_e(i,r,e.shapes.inside),N=z(P,t),O=8192;return{surface:i,facts:e,set:e.shapes.set,scale:r,read:a,paint:d,clear:b,over:s?z(K(N,Math.max(0,2*l-6)),t):d,casts:s?N:M,canvas:E,footprint:M,sigma:l,gamma:c,width:Math.min(O,Math.max(1,Math.ceil((i.size.width+m+x)*n))),height:Math.min(O,Math.max(1,Math.ceil((i.size.height+S+g)*n))),dpr:n,level:0,selfLo:0,selfHi:0,fullLo:0,fullHi:0,partLo:0,partHi:0,cutX:v[0]>=t[0]&&v[2]<=t[2]?NaN:i.screen.x,cutY:v[1]>=t[1]&&v[3]<=t[3]?NaN:i.screen.y,body:P,wholeX:P[0]>=t[0]&&P[2]<=t[2],wholeY:P[1]>=t[1]&&P[3]<=t[3],nearLo:0,nearHi:0,lo:0,hi:0,backdropLo:0,backdropHi:0,stillLo:0,stillHi:0}}const at=i=>Math.round(i*64)/64,Gt=(i,e)=>i.surface.rank<e.surface.rank&&W(i.casts,e.over),Ht=(i,e)=>i.surface.rank<e.surface.rank&&W(i.footprint,e.paint),lt=({surface:i,scale:e,facts:t})=>_e(i,e,t.shapes.inside);function hs(i,e,t){const n=lt(i);let s=0,r=0;for(const o of e){if(!Ht(o,i))continue;r+=1;const a=t.get(o.surface.id);if(!a)return 1/0;const l=lt(o),c=o.facts.material.shadowReach;if(!W(K(l,c),i.clear)&&!W(K(a,c),i.clear))continue;let u=i.sigma;for(const d of e)d.sigma>u&&Ht(o,d)&&Gt(d,i)&&Ne(lt(d),n)&&(u=d.sigma);for(let d=0;d<4;d+=1)s=Math.max(s,Math.abs(l[d]-a[d])/u)}return r===t.size?s:1/0}function _e(i,e,t){return F(t)?Y:[i.screen.x+t[0]*e[0],i.screen.y+t[1]*e[1],i.screen.x+t[2]*e[0],i.screen.y+t[3]*e[1]]}function fs(i){H.begin(),Ts(H,i),H.finish();const e=H.lo,t=H.hi;H.begin(),H.text(i.kind),H.text(i.appearance),In(H,i.shadow),H.finish();const n=i.frost>=.5?Math.round(i.frost*2)/2:0,s=i.shadow;return{material:i,lo:e,hi:t,wholeLo:H.lo,wholeHi:H.hi,sigma:n,gamma:1,frostReach:Ei(n),shadowReach:s&&s.color[3]>0?1.5*s.blur+Math.max(Math.abs(s.x),Math.abs(s.y))+Math.max(0,s.spread):0}}function us(i){const e=Di(i),t=e.merge.reduce((o,a)=>Math.max(o,a),0);let n=Y,s=Y;const r=[];return e.shapes.forEach((o,a)=>{const l=An(o.rect);a<e.bodyEnd&&(n=te(n,l)),s=te(s,K(l,t+3)),H.begin(),Pn(H,o),H.exact(e.merge[a]??NaN),H.finish(),r.push(H.lo,H.hi)}),H.begin(),Es(H,i.shapes),H.finish(),{shapes:i.shapes,set:e,read:mn(e),near:mn(e,!1),body:n,inside:s,lo:H.lo,hi:H.hi,hashes:r}}function ct(i){i.signatureLo=NaN,i.nearLo=NaN,i.signatureHi=NaN,i.stillLo=NaN,i.stillHi=NaN,i.shown=null}function An(i){return At(i.x,i.y,i.width,i.height)}function Ln(i){const e=Math.min(1.5,Math.max(.25,Math.min(i.rect.width,i.rect.height)/84));return(i.role==="slider"||i.role==="thumb"?46:33)*e}function ds(i,e){const t=i.merge.reduce((n,s)=>Math.max(n,s),0);return i.shapes.map((n,s)=>{const r=s<i.bodyEnd?e+3:s<i.lensEnd?Ln(n)+3:3;return K(An(n.rect),r+t)})}function ps(i,e){const t=Math.max(3,e),n=i.merge.reduce((r,o)=>Math.max(r,o),0)/4;let s=Y;return i.shapes.forEach((r,o)=>{let a=o<i.bodyEnd?t+n*Math.min(4,i.bodyEnd-1):t;o>=i.bodyEnd&&o<i.lensEnd&&(a=Math.max(a,Ln(r))),s=te(s,K(At(r.rect.x,r.rect.y,r.rect.width,r.rect.height),a))}),s}function gs(i){const e=i.facts.shapes.body;if(F(e))return Y;const{screen:t}=i.surface,[n,s]=i.scale;return z(i.read,[t.x+e[0]*n,t.y+e[1]*s,t.x+e[2]*n,t.y+e[3]*s])}function ht(i){return(i[2]-i[0])*(i[3]-i[1])}function ms(i,e){const t=i.plan.facts.material,n=e.plan.facts.material;return Ot(i.plan.set)-Ot(e.plan.set)||i.backdropKey-e.backdropKey||i.frostKey-e.frostKey||t.lo-n.lo||t.hi-n.hi}function bs(i,e,t){if(F(i))return!1;for(const n of e)if(W(i,n))return!0;for(const n of t)if(!F(n)&&i[0]<n[2]+Re&&n[0]-Re<i[2]&&i[1]<n[3]+Re&&n[1]-Re<i[3])return!0;return!1}const Mn=new Float64Array(1),Rn=new Uint32Array(Mn.buffer),ft=2146435073,Xt=2146435074,vs=2146435075,xs=2146435076,ws=2146435077,ys=2146435078;class _n{constructor(){this.lo=0,this.hi=0}begin(){this.lo=625341585,this.hi=2654435769}finish(){this.lo=kn(this.lo),this.hi=kn(this.hi^1540483477)}json(e){Number.isFinite(e)?this.number(e):this.token(ft)}exact(e){e!==e?this.token(ys):this.number(e)}optional(e){e===void 0?this.token(Xt):e===null?this.token(ft):this.json(e)}flag(e){this.token(e===void 0?Xt:e?vs:xs)}text(e){this.exact(e.length);for(let t=0;t<e.length;t+=1)this.word(e.charCodeAt(t))}numbers(e){if(e===void 0)return this.token(Xt);if(e===null)return this.token(ft);this.exact(e.length);for(const t of e)typeof t=="number"?this.json(t):this.token(ft)}pair(e,t){this.word(e),this.word(t)}present(){this.token(ws)}number(e){Mn[0]=e+0,this.word(Rn[0]??0),this.word(Rn[1]??0)}token(e){this.word(e),this.word(e)}word(e){let t=Math.imul(e,3432918353);t=t<<15|t>>>17;let n=this.lo^Math.imul(t,461845907);n=n<<13|n>>>19,this.lo=Math.imul(n,5)+3864292196|0;let s=this.hi^Math.imul(e^e>>>15,2246822507);s=Math.imul(s^s>>>13,3266489909),this.hi=s^s>>>16}}function kn(i){let e=i^i>>>16;return e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),(e^e>>>16)>>>0}const p=new _n,ut=i=>p.exact(i),H=new _n;function Ss(i,e,t,n,s,r){i.json(e.id),i.json(e.rank),i.json(e.screen.width),i.json(e.screen.height),i.json(e.size.width),i.json(e.size.height),i.pair(t,n),i.pair(s,r),i.json(e.opacity),i.numbers(e.bleed),i.flag(e.labelsInGlass)}function Es(i,e){i.exact(e.length);for(const t of e)Pn(i,t)}function Pn(i,e){i.text(e.role),i.json(e.rect.x),i.json(e.rect.y),i.json(e.rect.width),i.json(e.rect.height),i.numbers(e.radii),i.optional(e.smoothing),i.json(e.lift),i.optional(e.expansion),i.json(e.magnify),i.json(e.alpha),i.json(e.merge),i.json(e.containerSpacing??0),i.flag(!!e.taperMerge),i.numbers(e.tint),e.selectionColor&&i.numbers(e.selectionColor),i.text(e.selectionLens??""),i.flag(!!e.stretchLabels),e.outline&&i.json(e.outline.id),i.json(e.light),e.glow&&i.numbers([e.glow.x,e.glow.y,e.glow.strength])}function Ts(i,e){i.text(e.kind),i.text(e.appearance),i.json(e.frost),i.json(e.bezel),i.json(e.pull),i.json(e.falloff),i.json(e.bleed),i.json(e.sharp),i.json(e.lighten),i.json(e.fill),i.json(e.spread??en),i.json(e.lift),i.json(e.gain),i.json(e.curve),i.json(e.saturation),i.json(e.shine),i.json(e.sheen),i.json(e.hairline),i.json(e.hairlineCap),i.json(e.crisp??1),i.numbers(e.tint),i.json(e.dim),i.json(e.touch?1:0),i.optional(e.solid),In(i,e.shadow),i.optional(e.lightAngle)}function In(i,e){if(e===void 0)return i.optional(void 0);if(e===null)return i.optional(null);i.present(),i.json(e.x),i.json(e.y),i.json(e.blur),i.json(e.spread),i.numbers(e.color)}function Fn(i,e,t){return`${i.key}|${e}|${t}`}function Bn(i,e){return[i[0]/e,i[1]/e,i[2]/e,i[3]/e]}function As(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t+=1)if(i[t]!==e[t])return!1;return!0}function On(i,e){return Math.ceil(i/e)*e}class qt{constructor(e,t){this.width=e,this.height=t,this.x=0,this.y=0,this.row=0,this.used=0}place(e,t){if(e>this.width||t>this.height||(this.x+e>this.width&&(this.y+=this.row,this.x=0,this.row=0),this.y+t>this.height))return null;const n=[this.x,this.y];return this.x+=e,this.row=Math.max(this.row,t),this.used=Math.max(this.used,this.y+this.row),n}reset(){this.x=0,this.y=0,this.row=0}}const Ls=()=>typeof navigator<"u"&&/\bAndroid\b/.test(navigator.userAgent),Ms=()=>typeof navigator<"u"&&/; wv\)/.test(navigator.userAgent),Vt=globalThis,Rs=6.25,_s=256*1024*1024,ks=250,Ps=2,Is=32,Wt=16,Fs=100,Kt=300,Nn={antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance",depth:!1,stencil:!1};let R=null,ze=null,ke=!1,Ge=!1,Yt=null,$=0,ne=null,ie,dt,He=-1/0,ye=null,jt;const Cn=700;let Xe,pt,ee,qe=!1,$t=[],gt=null;function Bs(){gt||(gt=new MessageChannel,gt.port1.onmessage=i=>{Ge&&de("worker.commit",performance.now()-i.data)}),gt.port2.postMessage(performance.now())}const Qt=new Set,Se=new si;let mt;const Dn=4e3;let Ve,bt;const vt=[],Pe=new Map;let fe;const Os=4,xt=.02;let ue;const wt=new Map;function Un(){if(ue!==void 0||!R||R.lost)return;const i=R.nextReadingPollMs(Os);i>=0&&(ue=setTimeout(Ns,i))}function Ns(){if(ue=void 0,!R||R.lost)return;let i;try{i=R.readings()}catch(t){Z(pe(t));return}const e=[];for(const t of i){const n=wt.get(t.id);n&&Math.abs(n.luma-t.luma)<xt&&Math.abs(n.contrast-t.contrast)<xt&&Math.abs(n.bright-t.bright)<xt&&Math.abs(n.detail-t.detail)<xt||(wt.set(t.id,t),e.push(t))}e.length&&ae({type:"backdrop",readings:e,epoch:$}),Un()}function ae(i,e=[]){Vt.postMessage(i,e)}function Z(i){Qt.has(i)||(Qt.add(i),ae({type:"error",message:i,epoch:$}))}const Cs="WebGL2 has no GPU here, so glass would be too slow";function zn(i){const e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER));return/swiftshader|llvmpipe|softpipe|basic render/i.test(t)}function Ds(i){if(ke=i.desynchronized,Ge=i.telemetry,$=i.epoch??0,typeof OffscreenCanvas>"u"){Z("OffscreenCanvas is not available in workers here, so glass cannot be drawn");return}if(ke&&!Yt)try{Yt=new ArrayBuffer(_s)}catch{}Gn(0)}function Gn(i){bt=void 0;const e=Zt(!0);if(!e){const t=ni[i];if(t===void 0||Zt(!1)){vt.length=0,Z("WebGL2 is not available in workers here or has no GPU, so glass cannot be drawn");return}ae({type:"lost",story:"refused at the start",epoch:$}),bt=setTimeout(()=>Gn(i+1),t);return}if(zn(e.gl)){vt.length=0,Z(Cs);return}Hn(e.canvas);try{R=new ls(e.canvas,e.gl,ke,ke||Ls()),R.onWiped=Gs}catch(t){Z(pe(t));return}for(const t of vt.splice(0))Qn(t);Vn()}function Zt(i){const e=new OffscreenCanvas(256,256),t=e.getContext("webgl2",{...Nn,desynchronized:ke,...i&&{failIfMajorPerformanceCaveat:!0}});return t&&!t.isContextLost()?{canvas:e,gl:t}:null}function Hn(i){ze=i;let e=0;i.addEventListener("webglcontextlost",t=>{if(ze!==i)return;clearTimeout(mt),clearTimeout(Ve);const n=Se.lose(performance.now());if(R?.lose(),n===null){Z(`The browser keeps taking the graphics context away: ${Se.story}`);return}e=n,t.preventDefault(),qe=!1,ee&&clearTimeout(ee),ee=void 0,ae({type:"lost",story:Se.story,epoch:$}),Ve=setTimeout(Xn,Dn)}),i.addEventListener("webglcontextrestored",()=>{ze===i&&(clearTimeout(mt),clearTimeout(Ve),mt=setTimeout(()=>{const t=i.getContext("webgl2",{...Nn,desynchronized:ke});ze===i&&t&&!t.isContextLost()&&qn(i,t)},e))})}function Xn(){const i=Zt(!0);if(!i||zn(i.gl)){Ve=setTimeout(Xn,Dn);return}Hn(i.canvas),qn(i.canvas,i.gl)}function qn(i,e){if(R){try{R.restore(e,i)}catch(t){e.isContextLost()||Z(pe(t));return}Se.begin(performance.now()),ae({type:"ready",epoch:$})}}function Vn(){pt=void 0;const i=R;if(!i)return;let e;try{e=i.start()}catch(t){R=null,i.dispose(),Z(pe(t));return}if(!e){i.startPending&&(pt=setTimeout(Vn,Ps));return}Se.begin(performance.now()),ae({type:"ready",epoch:$})}function Wn(){Xe=void 0,(ne||ie!==void 0||ye||R?.tidy())&&(Xe=setTimeout(Wn,Cn))}function yt(i){ee!==void 0||!qe||!R||R.lost||Se.shaky||(ee=setTimeout(Us,i))}function Us(){if(ee=void 0,!R||R.lost)return;if(!R.linksInBackground){const e=performance.now()-He;if(ne||ie!==void 0||e<Kt){yt(Math.max(Wt,Kt-e));return}}let i;try{i=R.warm($t,!ne&&performance.now()-He>Fs)}catch(e){Z(pe(e));return}i&&yt(R.linksInBackground?Wt:Kt)}function zs(i){$=i,ie&&clearTimeout(ie),ie=void 0,clearTimeout(dt),clearTimeout(Xe),Xe=void 0,ue&&clearTimeout(ue),ue=void 0,ne=null,Et=null,ye=null,clearTimeout(jt),He=-1/0,ee&&clearTimeout(ee),ee=void 0,qe=!1,$t=[],wt.clear(),Qt.clear(),$n(!1),R?.reset()}function St(){if(ie||ye)return;const i=He+Rs-performance.now();if(i<=0){Kn();return}ie=setTimeout(()=>{ie=void 0,Kn()},i)}function Kn(){const i=ne;if(ne=null,!i)return;clearTimeout(dt);const e=performance.now();He=e;let t=null;if(R&&!R.lost)try{t=R.render(i,i.due!==void 0)}catch(o){Z(pe(o))}if(Un(),!t||R?.lost)return;const n=t,s=performance.now()-e,r=i.due===void 0?0:i.due-performance.timeOrigin-performance.now();if(r<1){jn(i,n,s);return}ye=()=>{ye=null,jn(i,n,s),ne&&St()},jt=setTimeout(()=>ye?.(),r)}let Et=null;function Gs(){!Et||!R||R.lost||(ne??={...Et,due:void 0},St())}const Hs=200;let Yn;async function Xs(){if(!R||R.lost||R.wiped)return;const i=$,e=await Promise.all(R.changed().map(async({surface:n,canvas:s})=>{const r=await s.convertToBlob().catch(()=>null);return r&&{surface:n,file:r}}));if(i!==$||!R||R.lost||R.wiped)return;const t=e.filter(n=>n!==null);t.length&&ae({type:"copies",copies:t,epoch:$})}function jn(i,e,t){Et=i;const n=performance.now();try{e.copy+=R?.present()??0}catch(r){Z(pe(r));return}if(e.held&&(dt=setTimeout(()=>{ne??={...i,due:void 0},St()},e.held)),R?.wiped)return;(Ms()||Se.shaky)&&(clearTimeout(Yn),Yn=setTimeout(Xs,Hs));const s=R?.outgoing()??[];ae({type:"presented",sequence:i.sequence,at:performance.timeOrigin+performance.now(),...e.redrawn&&{redrawn:e.redrawn},...s.length&&{pictures:s},epoch:$},s.map(({image:r})=>r)),qe||(qe=!0,yt(Is)),Ge&&(Bs(),de("worker.present",t+performance.now()-n),de("worker.underlay",e.underlay),de("worker.frost",e.frost),de("worker.glass",e.glass,e.surfaces),de("worker.copy",e.copy,e.surfaces),e.partial&&de("worker.partial",0,e.partial),de("worker.kpx",0,Math.round(e.pixels/1e3)),fe||(fe=setTimeout(qs,ks)))}function de(i,e,t=1){const n=Pe.get(i);n?(n.count+=t,n.ms+=e):Pe.set(i,{count:t,ms:e})}function qs(){if(fe=void 0,!Pe.size)return;const i={};for(const[e,t]of Pe)i[e]={count:t.count,ms:t.ms};Pe.clear(),ae({type:"telemetry",counters:i,epoch:$})}function $n(i){i!==Ge&&(Ge=i,!i&&(Pe.clear(),fe&&clearTimeout(fe),fe=void 0))}function Vs(){ie&&clearTimeout(ie),ye=null,clearTimeout(jt),clearTimeout(dt),clearTimeout(bt),clearTimeout(mt),clearTimeout(Ve),pt&&clearTimeout(pt),ee&&clearTimeout(ee),fe&&clearTimeout(fe),ue&&clearTimeout(ue),R?.dispose(),R=null,ze=null,Yt=null,Vt.close()}function pe(i){return i instanceof Error?i.message:String(i)}function Qn(i){switch(i.type){case"start":Ds(i);return;case"attach":R?.attach(i.surface,i.canvas);return;case"detach":R?.detach(i.surface),wt.delete(i.surface);return;case"display":if(R)R.display(i.patch),Xe??=setTimeout(Wn,Cn);else for(const e of i.patch.bitmaps)e.image.close();return;case"frame":if(!R)return;ne=R.complete(i),St();return;case"telemetry":$n(i.enabled);return;case"prepare":$t=i.motion,yt(Wt);return;case"reset":zs(i.epoch);return;case"dispose":Vs();return}}Vt.addEventListener("message",i=>{const e=i.data;if(bt!==void 0&&e.type!=="dispose"){vt.push(e);return}try{Qn(e)}catch(t){Z(pe(t))}})})();
