import {scan} from './inspect.mjs'
import path from 'node:path'
console.log('静态复核候选：全属性过渡、布局动画、常驻图层、循环、结束事件依赖、减少动态效果分支')
scan(path.resolve(process.argv[2]||'.'),/transition\s*:\s*(?:all|width|height|left|top|margin)|will-change\s*:|\binfinite\b|transitionend|animationend|prefers-reduced-motion/i)
