import React, { useEffect, useRef, useState } from 'react'
import { Clip } from './Motion'
function Metal({ playing }) {
  const ref = useRef(null),
    live = useRef(),
    [video, fallback] = useState(false)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || video) return
    let disposed = false
    const fail = () => {
      if (!disposed) fallback(true)
    }
    if (
      matchMedia('(max-width: 740px)').matches &&
      navigator.hardwareConcurrency <= 4
    ) {
      fail()
      return
    }
    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    const debug = gl?.getExtension('WEBGL_debug_renderer_info')
    if (
      !gl ||
      (debug &&
        /SwiftShader|llvmpipe|Microsoft Basic/i.test(
          gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
        ))
    ) {
      fail()
      return
    }
    const host = canvas.closest('.hero')
    let scene,
      raf,
      phase = 0,
      last = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      slow = 0,
      active = false
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const scale = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(r.width, 1))
      if (r.width && r.height)
        scene?.resize(Math.round(r.width * scale), Math.round(r.height * scale))
      scene?.draw(phase, x, y)
    }
    const pointer = (e) => {
      const r = host.getBoundingClientRect()
      targetX = ((e.clientX - r.left) / r.width) * 2 - 1
      targetY = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    const reset = () => {
      targetX = targetY = 0
    }
    function draw(time) {
      if (!active || disposed) return
      const dt = last ? Math.min(100, time - last) : 0
      slow = dt > 41 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 18) {
        fail()
        return
      }
      last = time
      phase += (dt * Math.PI) / 6000
      const f = 1 - Math.exp(-dt / 280)
      x += (targetX - x) * f
      y += (targetY - y) * f
      scene.draw(phase, x, y)
      raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(resize)
    canvas.addEventListener('webglcontextlost', fail)
    host.addEventListener('pointermove', pointer)
    host.addEventListener('pointerleave', reset)
    live.current = {
      run(v) {
        active = v
        last = 0
        cancelAnimationFrame(raf)
        if (v && scene) raf = requestAnimationFrame(draw)
      },
    }
    import('./MetalScene')
      .then(({ makeScene }) => {
        if (disposed) return
        scene = makeScene(canvas)
        resize()
        ro.observe(canvas)
        canvas.classList.add('loaded')
        if (active) raf = requestAnimationFrame(draw)
      })
      .catch(fail)
    return () => {
      disposed = true
      live.current = null
      ro.disconnect()
      cancelAnimationFrame(raf)
      canvas.removeEventListener('webglcontextlost', fail)
      host.removeEventListener('pointermove', pointer)
      host.removeEventListener('pointerleave', reset)
      scene?.dispose()
    }
  }, [video])
  useEffect(() => live.current?.run(playing), [playing, video])
  return video ? (
    <Clip src="/art/metal.mp4" priority playing={playing} />
  ) : (
    <canvas ref={ref} />
  )
}
function Accent({ name }) {
  if (name === 'forma')
    return (
      <>
        <div className="inner-room" />
        <div className="sunlight" />
      </>
    )
  if (name === 'sonic')
    return (
      <svg
        className="soundlines"
        preserveAspectRatio="none"
        viewBox="0 0 800 240"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={
              'M0 ' +
              (149 + i * 0.75) +
              ' Q90 ' +
              (96 + i * 4) +
              ' 172 127 T320 127 T482 126 T676 137 T840 124'
            }
            style={{ animationDelay: -i * 0.115 + 's' }}
          />
        ))}
      </svg>
    )
  return (
    <div className="orbits">
      {[1, 2, 3].map((i) => (
        <i key={i}>
          <b />
        </i>
      ))}
    </div>
  )
}
function Layer({ id, playing, still }) {
  return (
    <div
      className={'poster poster-' + id + (playing ? '' : ' still')}
      style={{
        backgroundImage:
          'url(' +
          (id === 'helix'
            ? '/art/metal-still.jpg'
            : id === 'paper-warp'
              ? '/gallery/paper-warp.webp'
              : '/art/' + id + '.webp') +
          ')',
      }}
    >
      {!still &&
        (id === 'helix' ? (
          <Metal playing={playing} />
        ) : id === 'paper-warp' ? (
          <Clip src="/reels/paper-warp.mp4" playing={playing} priority />
        ) : (
          <Accent name={id} />
        ))}
    </div>
  )
}
export default function Backdrop({ id, playing, still }) {
  const [layers, set] = useState([id])
  useEffect(() => {
    set((prev) =>
      still ? [id] : prev.at(-1) === id ? prev : [prev.at(-1), id],
    )
    const t = setTimeout(() => set([id]), 790)
    return () => clearTimeout(t)
  }, [id, still])
  return (
    <div aria-hidden="true" className="backdrop">
      {layers.map((n) => (
        <Layer key={n} id={n} playing={playing && id === n} still={still} />
      ))}
    </div>
  )
}
