import { useRef, useState, useEffect } from 'react'
import * as T from 'three'
const vertex = `varying vec3 n;varying vec3 p;varying vec2 st;
void main(){n=normalMatrix*normal;st=uv;p=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(p,1.);}`
const fragment = `varying vec3 n;varying vec3 p;varying vec2 st;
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
}`
export default function Helix() {
  const canvas = useRef(null),
    settings = useRef({ speed: 24, count: 46, tone: 0 }),
    [ok, set] = useState(true)
  useEffect(() => {
    let renderer
    try {
      renderer = new T.WebGLRenderer({
        canvas: canvas.current,
        antialias: true,
      })
    } catch {
      set(false)
      return
    }
    const scene = new T.Scene(),
      cam = new T.PerspectiveCamera(33, 1, 0.1, 50)
    cam.position.z = 10
    renderer.setClearColor(0x07070c)
    const uniforms = {
      time: { value: 0 },
      count: { value: 46 },
      tone: { value: 0 },
    }
    const mat = new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
    })
    const obj = new T.Mesh(
      new T.TorusKnotGeometry(1.61, 0.52, 480, 144, 2, 3),
      mat,
    )
    scene.add(obj)
    obj.rotation.set(0.26, 0.22, -0.25)
    function resize() {
      cam.aspect = innerWidth / innerHeight
      cam.position.z = 10 / Math.min(1, cam.aspect)
      cam.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
      renderer.setSize(innerWidth, innerHeight, false)
    }
    resize()
    addEventListener('resize', resize)
    let down = false,
      prev = 0,
      t = 0
    const c = canvas.current
    c.onpointerdown = (e) => {
      c.setPointerCapture(e.pointerId)
      down = true
    }
    c.onlostpointercapture = () => (down = false)
    c.onpointermove = (e) => {
      if (down) {
        obj.rotation.y += e.movementX * 0.009
        obj.rotation.x += e.movementY * 0.009
      }
    }
    renderer.setAnimationLoop((ms) => {
      const dt = Math.min(0.06, (ms - prev) * 0.001)
      prev = ms
      const s = settings.current
      if (!down) {
        t += (dt * s.speed) / 50
        obj.rotation.y += (dt * s.speed) / 100
        obj.rotation.z += (dt * s.speed) / 260
      }
      uniforms.time.value = t
      uniforms.count.value = s.count
      uniforms.tone.value = s.tone
      renderer.render(scene, cam)
    })
    return () => {
      removeEventListener('resize', resize)
      renderer.setAnimationLoop(null)
      obj.geometry.dispose()
      mat.dispose()
      renderer.dispose()
    }
  }, [])
  return (
    <div
      className="gpu"
      style={ok ? {} : { backgroundImage: 'url(/art/helix.webp)' }}
    >
      <canvas ref={canvas} />
      <h3>Helix Form</h3>
      {ok ? (
        <div className="controls">
          拖动旋转
          {[
            ['speed', '转速', 0, 100],
            ['count', '刻纹', 8, 80],
            ['tone', '色调', 0, 7],
          ].map(([k, label, min, max]) => (
            <label key={k}>
              {label}
              <input
                type="range"
                min={min}
                max={max}
                defaultValue={settings.current[k]}
                onInput={(e) => (settings.current[k] = +e.target.value)}
              />
            </label>
          ))}
        </div>
      ) : (
        <div className="notice">
          当前浏览器无法启用 WebGL 2，正在展示作品海报。
        </div>
      )}
    </div>
  )
}
