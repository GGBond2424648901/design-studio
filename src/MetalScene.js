import * as T from 'three'

// A closed spatial spline with a continuous tangent frame. The rib profile
// perturbs the reflection normal, keeping the silhouette stable in motion.
const pathPoints = [
  [-4.34, -0.94, -0.25],
  [-3.14, -1.34, 1.05],
  [-0.4, -0.04, 1.48],
  [2.8, 1.01, 1.08],
  [4.97, 1.28, 0.36],
  [5.9, 0.15, -0.82],
  [4.38, -1.25, -1.73],
  [1.38, -1.4, -1.81],
  [-1.2, -0.42, -0.95],
  [-2.12, 1.22, 0.15],
  [-1.03, 2.38, 0.68],
  [0.63, 1.93, 0.33],
  [1.79, 0.39, -0.78],
  [1.99, -1.73, 0.25],
  [0.81, -2.68, 1.34],
  [-0.92, -1.96, 1.17],
  [-2.57, 0.24, -1.58],
  [-4.16, 0.27, -1.23],
]
const vertexShader = `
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
}`
const fragmentShader = `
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
}`
export function makeScene(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  })
  renderer.setClearColor(0x030409)
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-6.6, 6.6, 2, -2, 0.1, 35)
  camera.position.z = 11
  const curve = new T.CatmullRomCurve3(
    pathPoints.map((v) => new T.Vector3(...v)),
    true,
  )
  const geometry = new T.TubeGeometry(curve, 480, 0.956, 100, true)
  const tangents = new Float32Array(geometry.attributes.position.count * 3)
  geometry.tangents.forEach((v, i) => {
    for (let j = 0; j <= 100; j++) v.toArray(tangents, (i * 101 + j) * 3)
  })
  geometry.setAttribute('along', new T.BufferAttribute(tangents, 3))
  const uniforms = { phase: { value: 0 }, tilt: { value: new T.Vector2() } }
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
  })
  const loop = new T.Mesh(geometry, material)
  scene.add(loop)
  function resize(w, h) {
    const ratio = w / h
    const width = ratio >= 2.4 ? 13.2 : ratio >= 1.8 ? 12.6 : 8.7
    camera.left = -width / 2
    camera.right = width / 2
    camera.top = width / ratio / 2
    camera.bottom = -camera.top
    loop.position.x = ratio >= 1.8 ? width * (ratio >= 2.7 ? 0.246 : 0.27) : 0
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  function draw(phase, x = 0, y = 0) {
    uniforms.phase.value = phase
    uniforms.tilt.value.set(x, y)
    loop.rotation.set(
      0.07 + 0.17 * Math.sin(phase) + y * 0.082,
      0.035 + 0.14 * Math.cos(phase) + x * 0.084,
      0.028 + 0.082 * Math.sin(phase - 0.76) + x * 0.034,
    )
    loop.position.y = 0.105 * Math.cos(phase) + y * 0.065
    renderer.render(scene, camera)
  }
  return {
    resize,
    draw,
    dispose() {
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
