// title | catalog index | source path key | lab preset | motion note
const collections=['AI 界面','微交互','转场','视觉材质','数据图表','仪表板','组件与模板','动画引擎']
const caseRows=[
`语音光球|0|voice-orb|10|用振幅驱动中心波形，外缘缓慢呼吸，区分监听和发声。
逐字生成|0|streaming-text|7|按收到的字符增量排版，光标跟随末字，已读部分保持静止。
任务分步执行|0|agent-steps|7|只让当前步骤显示运行环，已完成步骤依次换成对勾。
输入中 · 三点波|0|typing-indicator|1|三颗圆点错峰起伏，为短暂的输入等待留出节奏。
工具调用卡|9|tool-call-card|4|先显示工具名，再沿高度展开返回结果，结束时更新状态。
上下文容量|0|context-meter|6|分段点亮上下文剩余量，接近上限时换色。
多源引用|0|citation|11|引用标签依次展开，浮层从对应标记附近出现。
回答骨架屏|0|response-skeleton|7|扫光沿文本方向移动，真内容到达后从首行开始替换。
检索雷达|0|thinking|10|扫描到节点时短暂点亮，避免所有信息同时闪烁。
提示词建议|0|suggestion-chips|4|候选词依次浮入，选中的词移入输入框。
智能体交接|5|agent-log|5|标记沿连线移交给下一位执行者，同时突出接收端。
生成图像显影|0|image-bloom|10|以小块渐次显影绘制结果，预留固定宽高。
代码生成|0|code-block|7|逐行写入带语法色的代码，保持行号与缩进稳定。
自动补全文本|0|prompt-input|7|灰色建议在原文后出现，接受后转为正文颜色。
等待操作审批|9|decision-inbox|2|分离待确认与已授权两个状态，真实产品须等待用户批准。
重试与恢复|0|status-pill|7|保留失败提示，重试时切到环形等待，成功后短暂确认。`,
`液态开关|1|liq-toggle|3|滑块离开端点时拉长，接近落点后恢复圆形。
喜欢与粒子|1|like|2|爱心短暂收缩后放大，粒子在确认时向外散开。
磁吸分段选择|1|magnet-select|0|滑块先追随拖动，再吸附到最近的选项中心。
滑动确认|1|slide-confirm|3|手柄经过阈值后自动完成余下行程，随后显示确认。
一次性验证码|1|one-time-code|2|每格输入后焦点前移，最后一格完成时合并校验。
复制到剪贴板|6||2|双页图标短暂错位，成功后替换为对勾再复位。
悬浮程序坞|1|dock|11|图标按照与指针的距离连续放大，保持底部对齐。
星级评分|9|rating|2|按指针经过顺序逐颗点亮，选中星轻微放大。
复选框描线|9|checkbox|2|填充背景后沿笔画方向绘制对勾，最后划去任务文字。
头像群展开|2|11-avatar-group-hover|11|分散重叠头像，为悬停的成员让出空间。
下拉刷新|1|pull|0|拖动拉长指示器，到达阈值开始旋转，刷新后回弹。
表情反应条|1|emoji-reactions|11|指针越过表情时只放大当前选项并显示名称。
错误轻摇|2|12-error-state-shake|2|水平方向快速衰减摆动，错误提示留在原位。
悬停箭头|6||11|文字向左腾出空间，箭头从短线伸展为完整方向标。
滑动调音|1|sound|1|拉动音量时扇形声波依次出现，数字同步变化。
通知角标|2|03-notification-badge|6|铃铛先沿挂点摆动，数量变化后角标轻弹。`,
`双层页面推进|2|08-page-side-by-side|5|新视图从右侧接管焦点，旧视图向后缩小并让位。
中心弹窗|2|06-modal|4|遮罩先显现，面板从中心小幅缩放并淡入。
侧栏抽屉|2|07-panel-reveal|9|抽屉沿屏幕边缘滑入，背景仅改变亮度。
标签滑轨|2|16-tabs-sliding|3|共享指示条在标签间移动并适配不同文字宽度。
照片共享元素|10||4|相册缩略图从原位置扩展到阅读视图，关闭时沿原路返回。
下拉菜单|2|05-menu-dropdown|4|菜单从触发器下沿展开，列表项短距离错峰出现。
手风琴展开|2|21-accordion|4|展开一项时同步挪动后续项目，收起时保持标题位置。
卡片换位|1|card-swap|0|前卡横向离开后退到底层，下一张平稳接位。
扇形快捷操作|2|20-plus-menu-morph|0|加号旋转成关闭图标，操作依次沿弧线散开。
圆形揭幕|11||8|从操作点扩大圆形裁切区域，逐步覆盖旧页面。
堆叠通知|1|toast-stack|7|最新消息在前，历史消息向上退一层并缩小。
详情翻面|10||4|跨越侧面时切换内容，用水平透视强调正反面关系。
滑动删除|10||5|横移列表行暴露删除区，再收拢高度并补位。
遮罩百叶窗|11||8|多条裁切带延迟展开，保持主体位置固定。
提示浮层|2|17-tooltip|11|指向标记后在附近显示浮层，离开时缩回锚点。
面包屑下钻|9|breadcrumb|5|新路径向右展开，内容沿相同方向切入。`,
`流动丝绸|3|waves|10|多层曲面以不同相位漂移，让高光沿褶皱流动。
极光光幕|3|mesh-gradient|10|渐变光带沿弧线缓慢偏移，用于深色背景。
金属同心纹|3|liquid-metal|10|扭曲闭合轮廓并移动高光，模拟抛光金属表面。
点阵引力场|3|dot-grid|10|移动中心改变附近点阵的半径和偏移。
水面涟漪|3|water|10|多道波纹从落点扩散，边缘对比度随距离衰减。
毛玻璃光栅|3|fluted-glass|10|将运动色块分割为竖向条带，模拟玻璃折射。
熔岩气泡|3|metaballs|10|距离接近时等值面相连，分离时恢复独立轮廓。
螺旋隧道|3|spiral|10|围绕同一中心旋转渐开线，保持连续的视觉深度。
日光穿透|3|god-rays|10|扇形光线从画面外投下，亮度在各束间游走。
四色网格渐变|3|mesh-gradient|10|几个颜色中心独立漂移，交界处保持柔和。
扫描半调|3|halftone-dots|10|移动明暗场转为网点面积变化，保持网格间距。
星尘轨道|3|dot-orbit|10|不同半径的粒子沿倾斜轨道公转，远侧降低亮度。
脉冲边框|3|pulsing-border|10|光斑沿圆角边界移动，中心区域保持稳定。
空间线框立方体|15||11|投影旋转的三维顶点，用远近差异表现深度。
霓虹山脊|15||10|透视网格向近处流动，高低起伏形成地形。
三维转台|20||10|沿竖轴旋转棱柱，按面朝向重新计算明暗。`,
`面积趋势揭示|4|area|8|先出现横向趋势，再跟随节点显示读数，固定纵轴。
分组柱状图|4|bar|8|同一组共享基线，各组由左向右错开生长。
环形占比|4|pie|6|从顶部开始按比例绘制多段圆弧，中心同步更新占比。
雷达能力图|4|radar|8|保持维度方向固定，在两组数据间插值。
实时心电轨迹|4|line|8|波峰沿水平轴推进，尾迹逐渐淡去。
日历热力图|4|heatmap|8|横向扫描每周，格子深浅随数值变化。
堆叠柱形|1|stacked-bars|8|下段高度变化时上段保持连接，连续展示构成变化。
速度仪表|4|radial|6|指针随读数移动，刻度静止，阈值区间固定。
气泡分布|4|composed|0|以半径和位置同时编码数据，移动时保持对象身份。
双线对照|4|line|8|两条趋势共用一个游标，便于读取同期差异。
桑基流向|4|sankey|8|沿不同宽度的流带推进亮点，突出分支路径。
蜡烛图回放|4|composed|8|每个时间段先绘上下影线，再展示开收盘差。
排名换位|4|bar|6|条长变化带动排序切换，同一条目保持配色。
极坐标花瓣|4|radial|8|固定角宽，以半径变化展示周期强弱。
滚动数表|16||6|表格数值从上次读数过渡到最新目标，位数保持对齐。
函数切线|21||8|沿曲线移动采样点，切线反映局部导数。`,
`工作台面板|5|dashboard|9|折叠侧栏时让主要图表同步补齐宽度。
指标增量|5|dashboard/stat-cards.tsx|6|保留指标名称与单位，数值和迷你曲线一起刷新。
表格筛选|5|data-table|5|不符合条件的行先折叠，剩余条目按原顺序补位。
任务看板|10||0|抬起任务卡并移动到目标列，在落点预留空间。
时间范围选择|5|dashboard/orders-chart-card.tsx|8|移动选区时同时更新上方的局部趋势。
批量处理|5|data-grid|7|选中行后浮出批量操作栏，数量与选择保持同步。
提醒中心|5|notification-center|9|从右侧展开消息列表，已读状态逐项更新。
数据表排序|5|data-table|0|交换排序方向后，整行随稳定标识换位。
容量分配|5|settings|6|容量条按类型占比重新分配，保持总长度不变。
分页过渡|9|pagination|5|页码变化带动列表横向切换，保留表头。
文件上传队列|9|progress-tracker|6|多项进度独立推进，每项结束时替换为完成图标。
导航搜索|5|app-shell|4|命令框展开后按关键词缩小可选范围。
系统状态灯|5|agent-log|7|分组轮询服务状态，活动项单独亮起。
团队切换|5|dashboard/dashboard-team-menu.tsx|4|新空间标识与标题同步替换，导航结构不动。
时间线排程|5|dashboard|5|拖动时间块后向最近日期吸附，关联阶段顺移。
响应式栅格|5|templates|4|视口变窄时卡片从三列过渡到两列。`,
`音乐播放器|1|seek|3|封面旋转，播放位置沿轨道前进并更新秒数。
图片前后对比|1|image-compare|8|移动分割线揭示相同构图的两种处理效果。
轮播焦点|1|carousel|5|居中图片放大，侧面图片保持可见以提示下一张。
签名描绘|1|signature|8|按笔画顺序绘制签名，最后补上收笔横线。
调色板折扇|1|palette|0|色卡围绕共同的固定点展开成扇形。
日期区间|9|date-picker|3|从起始日期连续延长选区，跨行时保持日期顺序。
登录表单|5|auth|7|先填入凭据示意，验证通过后按钮过渡为确认状态。
浮动标签|1|label-input|11|聚焦时标签缩小并移向上边框，为输入内容腾出空间。
杂志首屏|7||7|标题、图片和行动按钮依次入场，保持阅读顺序。
定价周期|7||6|切换月付和年付时在同一位置更新折算价格。
文字轮换|8||7|变化的词在固定裁切窗口内纵向交接。
折叠票据|1|folding-bill|4|票据逐段向下展开，最后显示合计项。
多图折叠墙|1|image-accordion|4|聚焦图片获得更多宽度，其他图片保留预览。
视频时间尺|1|time-scrubber|3|游标经过关键帧时更新悬浮缩略图。
颜色选择器|9|color-picker|1|色轮游标与预览色块同步，显示当前色相。
消息气泡|9|comment-thread|7|新消息从对应一侧弹出，前文保持可读。`,
`弹簧收敛|10||0|越过目标后围绕平衡点衰减，比较位移与速度。
贝塞尔路径|11||1|沿三次曲线推进，辅助线展示控制点与路径关系。
惯性滑行|13||1|松手后速度逐步衰减，尾迹间距同步缩短。
拖拽吸附|13||0|靠近网格节点后显示候选落点，松手时对齐。
缓动对照|17||1|相同时长同时起跑，对照匀速、加速、减速。
错峰波列|11||1|相邻元素保持固定延迟，组成连续波列。
弹性碰撞|18||0|落地时短暂压扁，回弹高度逐次降低。
跟随延迟|16||0|多个追随点按固定时差依次经过目标。
轨迹描边|14||8|沿闭合花形绘制轮廓，用光点指示当前笔尖。
矢量变形|14||4|保持顶点对应关系，从多边形平滑变化为星形。
播放与暂停|12||2|将播放三角形拆为两部分并过渡为暂停条。
关键帧寻址|22||1|沿时间线移动播放头，对照不同关键点的位置变化。
逐帧编码|19||1|以固定间隔采样旋转图案，呈现离散帧与当前帧。
镜头推近|23||5|多层景物按距离改变缩放速度，形成纵深。
滚动视差|10||5|同一水平位移下，近景移动快于远景。
摆锤周期|21||1|以摆角确定坐标，指示极值处减速、中心处加速。`]
const casePaths={
 0:k=>'components/orbui/'+k+'.tsx',1:k=>'blocks/'+k+'/'+({"liq-toggle":"Toggle.tsx","like":"Like.tsx","magnet-select":"MagneticSelect.tsx","slide-confirm":"SlideConfirm.tsx","one-time-code":"Otp.tsx","dock":"GlassDock.tsx","pull":"Balance.tsx","emoji-reactions":"Reactions.tsx","sound":"Sound.tsx","card-swap":"CardSwap.tsx","toast-stack":"ToastStack.tsx","stacked-bars":"StackedBars.tsx","seek":"Seek.tsx","image-compare":"Compare.tsx","carousel":"Carousel.tsx","signature":"Signature.tsx","palette":"Palette.tsx","label-input":"LabelInput.tsx","folding-bill":"FoldingBill.tsx","image-accordion":"Accordion.tsx","time-scrubber":"Scrub.tsx"})[k],
 2:k=>'skills/transitions-dev/'+k+'.md',3:k=>'packages/shaders/src/shaders/'+k+'.ts',
 4:k=>'src/registry/charts/echarts-'+k+'-chart.tsx',5:k=>'components/application/'+k,
 9:k=>'components/'+k+'.tsx'
}
const examples=caseRows.flatMap((group,g)=>group.split('\n').map((line,j)=>{
 const [title,ref,key,preset,note]=line.split('|')
 return {id:g*16+j,g,j,title,ref:+ref,path:key?casePaths[ref](key):'',preset:+preset,note,group:collections[g],period:[4.2,3.4,4.6,7,5.4,5,4.8,4][g]}
})).sort((a,b)=>a.j-b.j||a.g-b.g)
function sourceFor(e,catalog){
 const r=catalog[e.ref]
 if(!e.path)return r
 const file=e.path.includes('.')
 const local=r.licensePath.slice(0,r.licensePath.lastIndexOf('/')+1)+e.path
 const deep=r.deep.split(/\/(?:tree|blob)\//)[0]+'/'+(file?'blob':'tree')+'/'+r.commit+'/'+e.path
 return {...r,local,deep}
}

globalThis.motionCases=rows=>examples.map(e=>{
 const r=sourceFor(e,rows)
 return {...r,...e,source:r.name,name:e.title,category:e.group,tags:r.name+' '+r.tags,summary:e.note}
})

