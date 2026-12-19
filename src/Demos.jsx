import React, { useState as state, useEffect } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  Boxes,
  Hexagon,
  Sparkles,
  ArrowUp,
  X,
  AudioLines,
  RotateCcw,
  Pause,
  Play,
  ChevronLeft,
} from 'lucide-react'
import './demos.css'
const Helix = React.lazy(() => import('./Helix'))
const Shader = import.meta.env.MODE === 'pages' ? null : React.lazy(() => import('./Shader'))
const art = (name) => 'url(/art/' + name + '.webp)'
function Forma() {
  const [space, set] = state(0)
  const [info, show] = state('')
  const names = ['Lakeside House', 'Atrium No. 02']
  return (
    <div className="forma">
      <section
        className="entire"
        style={{ backgroundImage: art(space ? 'interior' : 'forma') }}
      >
        <nav>
          <b>Forma.</b>
          <button
            onClick={() =>
              document
                .querySelector('#projects')
                .scrollIntoView({ behavior: 'smooth' })
            }
          >
            Projects
          </button>
          {['Studio', 'Journal', 'Contact'].map((s) => (
            <button key={s} onClick={() => show(s)}>
              {s}
            </button>
          ))}
        </nav>
        <article>
          <h1>Forma.</h1>
          <p>
            Architecture
            <br />
            Design Studio
          </p>
          <button aria-label="切换空间" onClick={() => set(1 - space)}>
            <ArrowRight size="4vw" />
          </button>
        </article>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        {names.map((n, i) => (
          <button
            key={i}
            onClick={() => {
              set(i)
              scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <img src={'/art/' + (i ? 'interior' : 'forma') + '.webp'} />
            <h3>
              0{i + 1} / {n} ↗
            </h3>
          </button>
        ))}
      </section>
      {info && (
        <aside>
          <button aria-label="关闭" onClick={() => show('')}>
            <X />
          </button>
          <h2>{info}</h2>
          <p>
            {
              {
                Studio:
                  'We design spaces around the changing light, the surrounding terrain and the people who live there.',
                Journal:
                  'Field notes 01 — A curved concrete eave softens the edge between the mountain and the lake. At dusk its shadow settles into the terrace.',
                Contact: 'Project enquiries · studio@forma.example',
              }[info]
            }
          </p>
        </aside>
      )}
    </div>
  )
}
function Sonic() {
  const [pane, set] = state(''),
    [color, tint] = state(0),
    [bag, put] = state([])
  const colors = ['#ec5312', '#10a5c8', '#9b52ec'],
    labels = ['Sunset', 'Ocean', 'Violet']
  return (
    <div className="sonic entire">
      <div
        className="headset"
        style={{
          backgroundImage: art('sonic'),
          filter: 'hue-rotate(' + [0, 180, 260][color] + 'deg)',
        }}
      />
      <nav>
        <b>Sonic Studio</b>
        {['Products', 'Story', 'Support'].map((x) => (
          <button key={x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
        <button onClick={() => set('Bag')} aria-label="购物袋">
          <ShoppingCart size="2.8vw" />
          {bag.length || ''}
        </button>
      </nav>
      <article>
        <h1>Sonic</h1>
        <p>
          高保真无线耳机
          <br />
          为沉浸而生。
        </p>
        <button onClick={() => set('Products')} aria-label="查看产品">
          <ArrowRight size="3.5vw" />
        </button>
      </article>
      {pane && (
        <aside>
          <button aria-label="关闭" onClick={() => set('')}>
            <X />
          </button>
          <h2>{pane}</h2>
          {pane === 'Products' ? (
            <>
              <AudioLines size={64} />
              <p>
                Sonic One · {labels[color]}
                <br />
                空间音频 / 主动降噪 / 40 小时续航
              </p>
              {colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => tint(i)}
                  aria-label={labels[i]}
                  style={{
                    background: c,
                    width: 36,
                    height: 36,
                    borderRadius: 20,
                    marginRight: 14,
                    outline: i === color ? '2px solid white' : 'none',
                  }}
                />
              ))}
              <p>
                <button
                  className="buy"
                  onClick={() => {
                    put([...bag, color])
                    set('Bag')
                  }}
                >
                  加入购物袋 ↗
                </button>
              </p>
            </>
          ) : pane === 'Bag' ? (
            bag.length ? (
              bag.map((x, i) => (
                <p key={i}>
                  Sonic One · {labels[x]}　
                  <button onClick={() => put(bag.filter((_, j) => j !== i))}>
                    移除
                  </button>
                </p>
              ))
            ) : (
              <p>购物袋为空</p>
            )
          ) : (
            <p>
              {pane === 'Story'
                ? '我们从录音室的监听体验出发，把每一层细节带到街上。'
                : '长按耳罩侧键三秒进入配对模式，在蓝牙列表中选择 Sonic One。'}
            </p>
          )}
        </aside>
      )}
    </div>
  )
}
function Lumen() {
  const [screen, set] = state(''),
    [q, type] = state(''),
    [dialog, write] = state([]),
    [partial, stream] = state('')
  const send = (s) => {
    if (!s.trim() || partial) return
    write((d) => [...d, s])
    stream('思考中…')
    const reply =
      '围绕「' +
      s +
      '」，建议先确定一个主视觉，再用清晰的动作推进叙事。' +
      (/空间|建筑/.test(s)
        ? '用大幅建筑摄影开场，滚动时从远景切换到室内细部。'
        : /色|配色/.test(s)
          ? '试试深墨色 #101116 搭配浅紫 #BBA4FF，把高亮留给关键操作。'
          : '首屏用一句短标题和单一焦点，第二屏展示使用场景，最后用一张细节特写收尾。')
    let i = 0
    type('')
    const t = setInterval(() => {
      if (i < reply.length) stream(reply.slice(0, ++i))
      else {
        clearInterval(t)
        stream('')
        write((d) => [...d, reply])
      }
    }, 35)
  }
  return (
    <div className="lumen entire" style={{ backgroundImage: art('lumen') }}>
      <nav>
        <b>
          <Hexagon size="3vw" color="#8855ee" /> Lumen AI
        </b>
        {['产品', '定价', '文档'].map((s) => (
          <button key={s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
        <button className="buy" onClick={() => set('对话')}>
          开始使用
        </button>
      </nav>
      <article>
        <h1>
          你的创意
          <br />
          AI 助手
        </h1>
        <p>
          面向设计与创意工作的智能对话伙伴，
          <br />
          从灵感、草图到完整方案。
        </p>
        <button className="buy" onClick={() => set('对话')}>
          立即体验 <ArrowUpRight size="2.2vw" />
        </button>
      </article>
      {screen && (
        <aside>
          <button aria-label="关闭" onClick={() => set('')}>
            <X />
          </button>
          <h2>
            <Sparkles /> {screen}
          </h2>
          {screen === '对话' ? (
            <>
              <small>离线交互演示 · 脚本回复</small>
              <div className="talk">
                {dialog.map((m, i) => (
                  <p key={i}>{m}</p>
                ))}
                {partial && <p>{partial}</p>}
              </div>
              {!dialog.length &&
                ['创意发布会配色', '建筑空间展示'].map((t) => (
                  <button className="topic" key={t} onClick={() => send(t)}>
                    {t}
                  </button>
                ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  send(q)
                }}
              >
                <input
                  placeholder="说说你的项目"
                  value={q}
                  onChange={(e) => type(e.target.value)}
                />
                <button disabled={!!partial} aria-label="发送">
                  <ArrowUp />
                </button>
              </form>
            </>
          ) : (
            <>
              <p>
                {
                  {
                    产品: '从需求、色彩到版式。在对话中选择主题，获取设计思路。',
                    定价: '个人体验版 · 免费使用本地示范。',
                    文档: '选择「开始使用」，输入项目名称或选取一个创意主题，查看流式对话示范。',
                  }[screen]
                }
              </p>
              <button className="buy" onClick={() => set('对话')}>
                开始使用
              </button>
            </>
          )}
        </aside>
      )}
    </div>
  )
}
const assets = [
  ['BTC', '4,390,000', '+5.21', '33.3', '#ff922e'],
  ['ETH', '2,860,000', '+4.67', '22.2', '#508cff'],
  ['SOL', '1,725,900', '−2.03', '13.4', '#ae78ff'],
  ['CNY', '3,884,520', '+0.00', '31.1', '#327d90'],
]
function Quantix() {
  const [period, choose] = state(2),
    [hover, focus] = state(-1),
    [coin, set] = state(null),
    [tab, select] = state(0)
  const series = Array.from(
    { length: 90 },
    (_, i) =>
      258 -
      2.45 * i +
      24 * Math.sin(i * 0.26 + period) +
      14 * Math.sin(i * 0.47 + tab) +
      9 * Math.sin(i * 1.1) +
      5 * Math.cos(i * 2.6 + period),
  )
  const pts = series.map((y, i) => [i * 12, y].join(',')).join(' ')
  const h = hover < 0 ? 71 : hover
  return (
    <div className="quantix">
      <nav>
        <b>
          <Boxes size="3.4vw" color="#74a2ff" /> Quantix
        </b>
        {['概览', '市场', '组合', '策略', '报告'].map((s, i) => (
          <button
            key={s}
            className={i === tab ? 'chosen' : ''}
            onClick={() => select(i)}
          >
            {s}
          </button>
        ))}
        <span />
      </nav>
      <main>
        <div className="qrow">
          <div>
            {['资产总览', '市场指数', '持仓总额', '策略回测', '累计收益'][tab]}
            <div className="money">
              ¥{' '}
              {(
                (12860420 + (period - 2) * 125891) *
                (1 - tab * 0.156)
              ).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <em>
              +{(3.68 + period * 0.32).toFixed(2)}%　( +¥
              {(532060 + (period - 2) * 8739).toLocaleString('en-US')}.00 )
            </em>
          </div>
          <div>
            {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((t, i) => (
              <button
                className={period === i ? 'active' : ''}
                onClick={() => choose(i)}
                key={t}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <svg
          preserveAspectRatio="none"
          viewBox="0 0 1068 315"
          onMouseMove={(e) =>
            focus(
              Math.min(
                89,
                Math.max(
                  0,
                  Math.round(
                    (e.nativeEvent.offsetX /
                      e.currentTarget.getBoundingClientRect().width) *
                      89,
                  ),
                ),
              ),
            )
          }
          onMouseLeave={() => focus(-1)}
        >
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#4080ff" stopOpacity=".65" />
              <stop offset="1" stopColor="#1651b8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={'0,315 ' + pts + ' 1068,315'} fill="url(#g)" />
          {series.map((y, i) => (
            <path
              key={i}
              d={'M' + i * 12 + ' ' + y + ' V315'}
              stroke="#4475b0"
              opacity=".18"
            />
          ))}
          <polyline
            points={pts}
            stroke="#86beff"
            strokeWidth="3"
            fill="none"
            style={{ filter: 'drop-shadow(0 0 8px #2574ff)' }}
          />
          <circle
            cx={h * 12}
            cy={series[h]}
            r="9"
            fill="#5195ff"
            stroke="white"
            strokeWidth="3"
            style={{ filter: 'drop-shadow(0 0 12px #8ac2ff)' }}
          />
          {hover >= 0 && (
            <text
              x={Math.min(h * 12, 845)}
              y={series[h] + (series[h] > 145 ? -22 : 42)}
              fill="white"
              fontSize="24"
            >
              ¥ {Math.round(12860420 - series[h] * 8200).toLocaleString()}
            </text>
          )}
        </svg>
        <section>
          {['年化收益率', '最大回撤', '夏普比率', '波动率'].map((s, i) => (
            <div key={s}>
              {s}
              <strong>{['+18.92%', '-6.48%', '2.31', '12.76%'][i]}</strong>
            </div>
          ))}
        </section>
        <div className="qtable">
          <div>
            <span>资产</span>
            <span>持仓市值</span>
            <span>收益率</span>
            <span>权重</span>
          </div>
          {assets.map((a, i) => (
            <button key={i} onClick={() => set(a)}>
              <span>
                <i style={{ background: a[4] }}>{a[0][0]}</i>
                {a[0]}
              </span>
              <span>¥ {a[1]}.00</span>
              <em>{a[2]}%</em>
              <span>{a[3]}%</span>
            </button>
          ))}
        </div>
      </main>
      {coin && (
        <aside>
          <button aria-label="关闭" onClick={() => set(null)}>
            <X />
          </button>
          <h2>{coin[0]}</h2>
          <p>
            持仓市值　¥ {coin[1]}
            <br />
            资产占比　{coin[3]}%<br />
            收益率　{coin[2]}%
          </p>
          <small>本地模拟数据</small>
        </aside>
      )}
    </div>
  )
}
export default function Demos({ id }) {
  const Demo =
    {
      forma: Forma,
      quantix: Quantix,
      sonic: Sonic,
      lumen: Lumen,
      helix: Helix,
    }[id] || Shader || Forma
  return (
    <React.Suspense fallback={<div className="loading">载入作品…</div>}>
      <Demo id={id} />
    </React.Suspense>
  )
}
