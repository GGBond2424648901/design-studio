import * as paper from '@paper-design/shaders-react'
import { useState } from 'react'
export default function Shader({ id }) {
  const name = Object.keys(paper).find((n) => 'paper-' + n.toLowerCase() === id)
  const [choice, set] = useState(0),
    [scale, zoom] = useState(100)
  const presets = paper[name?.[0].toLowerCase() + name?.slice(1) + 'Presets']
  const [ok] = useState(
    () => !!document.createElement('canvas').getContext('webgl2'),
  )
  if (!name || !presets) return <div>作品不存在</div>
  const Render = paper[name],
    params = { ...presets[choice].params }
  if (
    'image' in params ||
    (/Water|Heatmap|Dithering$|LensDistortion|Halftone|FlutedGlass/.test(
      name,
    ) &&
      name !== 'Dithering')
  )
    params.image = '/art/forma.webp'
  params.scale = ((params.scale || 1) * scale) / 100
  return (
    <div
      className="gpu"
      style={ok ? {} : { backgroundImage: 'url(/gallery/' + id + '.webp)' }}
    >
      {ok ? (
        <Render
          key={choice}
          {...params}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <div className="notice">WebGL 2 不可用，正在显示预览图。</div>
      )}
      <div className="controls">
        <strong>{name}</strong>
        {presets.length > 1 && (
          <select
            aria-label="预设"
            value={choice}
            onChange={(e) => set(+e.target.value)}
          >
            {presets.map((p, i) => (
              <option key={i} value={i}>
                {p.name}
              </option>
            ))}
          </select>
        )}
        <label>
          缩放
          <input
            type="range"
            min="20"
            max="240"
            value={scale}
            onChange={(e) => zoom(+e.target.value)}
          />
        </label>
      </div>
    </div>
  )
}
