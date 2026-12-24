import type { Project } from '../types';

export const imageUrl = (file: string) =>
  import.meta.env.BASE_URL + 'images/studies/' + file + '.webp';

export const coverUrl = (file: string) =>
  import.meta.env.BASE_URL + 'images/covers/' + file + '.webp';

export const shareUrl = (id: string) => import.meta.env.PROD
  ? window.location.origin + import.meta.env.BASE_URL + 'projects/' + encodeURIComponent(id) + '/'
  : window.location.href;

export const projectPath = (id: string) => '/portfolio?project=' + encodeURIComponent(id);

export const projects: Project[] = [
  {
    id: 'estuary',
    title: '环境材质与天气系统',
    category: '渲染',
    tools: ['Unity', 'HLSL', 'Crest'],
    featured: 1,
    hero: { order: 2, image: 'river' },
    cover: 'river',
    description: '从清水河床到外海，让水面、湿沙和云雾随昼夜与降雨变化。',
    role: '我搭建了可自由探索的河口场景，编写河水、沙滩和植被材质，并用同一条天气时间轴控制水面、天空和地表。',
    chapters: [
      { at: 3, title: '河床焦散' }, { at: 38, title: '三维闪电' },
      { at: 73, title: '局部体积雾' }, { at: 100, title: '岸线白沫' },
    ],
    shots: [
      { image: 'river', title: '河道与浅滩', caption: '近岸可以透过水面看到河底，水越深，吸收和散射对颜色的影响越明显。' },
      { image: 'river', title: '晴雨对照', caption: '同一机位下，观察雨纹、水面亮度和岸边沙地的变化。', compare: { image: 'river-rain', left: '晴天', right: '降雨' } },
      { image: 'coast', title: '岸线白沫', caption: '白沫沿浅水区铺开，在岩石和沙岸交界处勾出浪花。', compare: { image: 'coast-foam', left: '关闭', right: '开启' } },
      { image: 'sea-night', title: '局部体积雾', caption: '沿视线在雾区内部积分，衰减远处海面和天际线的对比度。', compare: { image: 'sea-mist', left: '无雾', right: '有雾' } },
      { image: 'sand', title: '沙面足迹', caption: '沿岸行走时，左右脚的落点写入世界空间纹理，在沙面留下连续的脚印。' },
      { image: 'lightning', title: '分枝闪电', caption: '主干与分枝在三维空间生成，可以从海岸的不同位置观察。' },
      { image: 'estuary-1', title: '河口全景', caption: '从上方看河道与外海的过渡，浅水颜色在入海处逐渐消退。' },
      { image: 'estuary-3', title: '天气控制', caption: '用关键帧编排一天的光照和天气，单独调试不同时间段的海天关系。' },
    ],
    notes: [
      ['同一波场，两种水下效果', '水面法线改变折射采样的位置。河床焦散则根据折射光束覆盖面积的变化估算亮度，让水底亮纹和上方波浪同步移动。'],
      ['从河床过渡到外海', '在河口逐渐引入 Crest 的海浪位移和白沫，保留浅滩的透水感。沙地通过吸水、积水和蒸发逐渐变湿或变干，草叶则按根部到叶尖的权重响应风力。'],
      ['把云层计算分到多帧', '把体积云散射写入 2048 × 512 图集，分 16 条轮流更新，降低单帧计算量。代价是整张云图需要多帧才能完成一次刷新。'],
    ],
    credit: '外海的 FFT 波浪由 Crest 提供。我负责河海衔接、近岸材质、云雾、闪电与天气联动。',
  },
  {
    id: 'ashley-material',
    title: '二次元人物材质渲染',
    category: 'Shader',
    tools: ['UE5', 'HLSL'],
    featured: 2,
    hero: { order: 1, image: 'actor' },
    cover: 'actor-lit',
    description: '重建人物的面部明暗、虹膜反光、服装质感与长发流焰。',
    role: '我在 UE5 中重建了角色的分区着色，分别控制面部、眼睛、头发与服装。调光时重点观察五官的辨识度和发丝的背光轮廓。',
    chapters: [{ at: 108, title: '角色着色' }, { at: 134, title: '发梢流焰' }],
    shots: [
      { image: 'actor-lit', title: '正面着色', caption: '观察面部阴影、白发亮部与金属饰件在同一光照下的区别。' },
      { image: 'actor', title: '侧向光照', caption: '转动主光，背光发束保留底色，受光面沿发丝方向出现高光。' },
      { image: 'light-l', title: '主光换侧', caption: '固定相机，移动主光，观察鼻影、刘海投影和面部明暗边界的变化。', compare: { image: 'light-r', left: '光位 A', right: '光位 B' } },
      { image: 'sdf', title: '面部 SDF', caption: '白色区域显示面部受光范围。拖动分界线，查看 SDF 遮罩与面部最终着色的对应位置。', compare: { image: 'light-l', left: 'SDF 遮罩', right: '最终着色' } },
      { image: 'eyes-caustic', title: '眼部焦散', caption: '从虹膜下缘的焦散层切换到合成结果，观察角膜反光和眼神光的位置。', compare: { image: 'eyes-reflect', left: '焦散层', right: '合成结果' } },
      { image: 'actor-mask', title: '发丝分区', caption: '在同一视角切换遮罩与着色结果，查看发束的高光分区。', compare: { image: 'actor-lit', left: '遮罩', right: '着色' } },
      { image: 'hair-off', title: '长发流焰', caption: '对照开启流焰前后的背面轮廓，观察中段和发梢的覆盖范围。', compare: { image: 'hair-on', left: '关闭', right: '开启' } },
      { image: 'actor-warm', title: '暖色轮廓光', caption: '近距离观察碎发的轮廓以及灯光颜色对皮肤、发片和眼睛的影响。' },
      { image: 'hair-fire', title: '卷焰细节', caption: '较细的高亮纹路沿卷焰移动，在发束外缘形成短拖尾。' },
    ],
    notes: [
      ['脸部阴影跟随光向', '用手绘分区和面部 SDF 塑造明暗边界，再叠加刘海投影。鼻侧高光、鼻底阴影和下唇亮部独立控制，避免转光时五官一起落入暗部。'],
      ['把眼睛与服装分层', '角膜反光、虹膜视差与下缘焦散分别响应视线和光向。白布用可调底色控制明暗，金属饰件则更多地保留引擎反射。'],
      ['让火焰跟着发束走', '在发束中段和末梢挂接火焰序列与拖尾，用预乘混合处理焰体边缘。调节亮纹宽度和透明度，减少发片叠加造成的过曝。'],
    ],
    credit: '模型、贴图和基础动作来自既有 Ashley 角色素材。我负责 UE5 材质、光照响应及发焰效果。',
  },
  {
    id: 'ashley-strafe',
    title: '六向 Strafe 移动系统',
    category: '动画',
    tools: ['UE5', 'C++', '动画蓝图'],
    featured: 3,
    cover: 'strafe',
    description: '用六组循环动作衔接斜移和横移，让角色始终保持面向。',
    role: '我将已有的移动素材接入 UE5 动画蓝图，用 C++ 计算方向、选择动作并修正偏转角，串联起步、冲刺、跳跃与落地。',
    chapters: [{ at: 187, title: '六向移动' }],
    shots: [
      { image: 'strafe', title: '侧移姿态', caption: '保留双脚与地面参照。视频从 03:07 开始，可连续观察左右切换时的落脚位置。' },
      { image: 'strafe-turn', title: '斜向过渡', caption: '观察移动方向偏离角色正面时，腿部朝向与上身姿态的区别。' },
      { image: 'strafe-side', title: '连续移动', caption: '从后方观察发束、身体和双脚在连续转向中的相对位置。' },
      { image: 'strafe-air', title: '腾空姿态', caption: '按垂直速度区分上升和下落，重新接触地面后先进入落地状态。' },
    ],
    notes: [
      ['六组动作覆盖整圈方向', '将速度转到角色局部空间，选择最接近的循环动作。方向在分界附近来回变化时，用 5° 的迟滞区间避免频繁切换。'],
      ['用骨架偏转补齐纯侧移', '从右前方转向正右时，继续使用 45° 的右前动作，通过 Orientation Warping 再补 45°。单次修正限制在 ±55° 内。'],
      ['连接九种运动状态', '复用前向起停素材，为冲刺与跳跃叠加姿态。在独立试玩中用跟随和环绕镜头检查原地转身、急停和落地过渡。'],
    ],
    credit: '基础循环与起停片段来自 Ashley 角色动作库。方向选择、状态过渡、骨架偏转与试玩控制由我实现。',
  },
  {
    id: 'lava-study',
    title: '分形叠加材质',
    category: 'Shader',
    tools: ['UE5', 'HLSL', 'GLSL'],
    featured: 4,
    hero: { order: 3, image: 'lava-ue' },
    cover: 'lava-ue',
    description: '程序化熔岩。用多尺度旋转波同时生成岩壳起伏与发光裂隙。',
    role: '我先在 GLSL 中构建连续变化的熔岩高度场，再将核心计算移入 UE5 材质，在平面和球面上检查法线与发光细节。',
    chapters: [{ at: 143, title: '熔岩裂隙' }],
    shots: [
      { image: 'lava-ue', title: '引擎效果', caption: 'UE5 实机画面。同一种材质分别铺到平面和球面，观察发光纹路随曲面变化的效果。' },
      { image: 'magma-5', title: '高度叠加', caption: '同一时刻的两次采样。前五层确定大块走向，后续细波把平滑的坡面折成沟壑。', compare: { image: 'magma-30', left: '前 5 层', right: '完整 30 层' } },
      { image: 'magma-map', title: '表面法线', caption: '由表面高度的屏幕空间导数重建法线，颜色编码三个方向分量。' },
      { image: 'magma-valley', title: '裂隙遮罩', caption: '用粗尺度高度减去完整高度，取局部凹陷。越白的位置余烬越亮。' },
      { image: 'magma', title: '熔芯发光', caption: '在 GLSL 原型中合成岩壳与熔芯，裂隙紧贴高度场的低谷。' },
    ],
    notes: [
      ['让波纹形成折叠', '逐层旋转采样方向并提高频率，把上一层的正弦偏移带到下一层。30 层余弦波叠加后，纹路顺着大尺度的形状弯折。'],
      ['只点亮局部的裂隙', '直接按绝对高度着色会把低处整片点亮。保留前五层作为局部基准，用 0.78 倍的粗高度减去完整高度，再用两段平滑阈值划分暗红余烬与明亮熔芯。'],
      ['压低远处的细波', '用像素覆盖范围衰减过细的波，牺牲部分微小起伏，降低远处的法线闪烁。'],
    ],
    credit: '首图来自 UE5。分层图由同一份 GLSL 原型在固定时间输出，便于逐项检查计算结果。',
  },
  {
    id: 'tissue-eyes',
    title: '脉动血管与眼球视差材质',
    category: 'Shader',
    tools: ['UE5', 'HLSL', 'GLSL'],
    featured: 5,
    cover: 'vein-flesh',
    description: '在起伏的组织表面生成血管、独立眨动的眼睑与有纵深的虹膜。',
    role: '我用程序化曲线和高度场构建组织表面，让血管的脉动影响起伏，再把眼球分成眼睑、角膜、虹膜和瞳孔内层。',
    chapters: [{ at: 161, title: '肉膜之眼' }],
    shots: [
      { image: 'vein-flesh', title: '组织表面', caption: '表层血丝、较深的血管和湿润反光叠加在同一组褶皱上。' },
      { image: 'vein-left', title: '虹膜视差', caption: '固定时间与光源，只改变观察方向。对照瞳孔相对眼睑的位置和内部可见的丝状结构。', compare: { image: 'vein-right', left: '左视角', right: '右视角' } },
      { image: 'vein-base', title: '血管隆起', caption: '暂时去掉表面颜色，观察加入血管高度后，法线与高光在管壁两侧的变化。', compare: { image: 'vein-shell', left: '基础褶皱', right: '叠加血管' } },
      { image: 'vein-shell', title: '脉冲传播', caption: '同一机位相隔 0.45 秒的两帧。沿主血管观察局部的管径和阴影变化。', compare: { image: 'vein-pulse', left: '1.00 秒', right: '1.45 秒' } },
      { image: 'vein-blink', title: '眼睑开合', caption: '三处眼睑错开开合时间，眼皮遮住眼球时也一同遮住角膜高光。' },
    ],
    notes: [
      ['让脉冲改变轮廓', '沿扰动曲线生成主血管与侧枝，传递压力脉冲，同时改变管径和局部隆起。用合成高度的导数求法线，让高光也跟着移动。'],
      ['从眼睑看到瞳孔内部', '眼睑开口裁切整个眼球，径向函数生成虹膜纤维。根据视线偏移虹膜，再沿瞳孔向内采样深层结构，形成多层视差。'],
      ['分开控制颜色与湿润度', '皮下暗色、浅表血丝与表面粗糙度分别计算，让同一条血管既能改变颜色，也能改变反光宽度。'],
    ],
    credit: '图集来自 GLSL 原型的分层输出，视频展示动态材质效果。',
  },
  {
    id: 'realtime-3dgs',
    title: '3DGS 实时交互与簇级破碎',
    category: '渲染',
    tools: ['Unity', 'Compute Shader'],
    cover: 'splat-cover',
    description: '让三维高斯点云受到局部冲击后破碎、重组，或沿波前产生涟漪。',
    role: '我在开源高斯点云渲染器上加入 GPU 动态变换，用体素哈希把没有网格拓扑的高斯点划成刚性簇，并制作场景配置工具和运行时面板。',
    shots: [
      { image: 'splat-break', title: '局部冲击', caption: 'Break 模式下，冲击点附近的高斯簇发生位移。右上角面板显示该帧为 76 FPS。' },
      { image: 'splat-before', title: '初始场景', caption: 'Idle 模式，面板记录 1,495,461 个高斯点与 10,003 个簇，该帧为 71 FPS。' },
      { image: 'splat-after', title: '恢复场景', caption: '切回涟漪模式，观察墙面、玩具和地板恢复后的空间位置。' },
      { image: 'splat-wave', title: '涟漪形变', caption: '用解析波形改变局部位置，观察波前通过室内物体时的连续扭曲。' },
    ],
    notes: [
      ['在 GPU 解码后介入', '保留高斯资产的原始存储格式，在解码后加入位移和旋转，避免先将整个场景转换成网格。'],
      ['按簇处理破碎和重组', '记录每个点的簇编号和局部坐标，冲击时更新簇变换，再还原成员位置。刚性簇减少了需要模拟的对象数量，簇内部则保持相对静止。'],
      ['录屏中的帧率', '工程测试平台为 RTX 4060、DX12、Unity 6000.5.6f1 与 URP 17.5。面板显示场景共 1,495,461 点、10,003 簇。静止与冲击截图的 71 和 76 FPS 是两个瞬时读数，未统计平均帧率、每帧可见点数或内部渲染分辨率。'],
    ],
    credit: '渲染基座来自 Aras Pranckevičius 的 UnityGaussianSplatting。动态变换、体素聚类与交互工具由我扩展。',
    source: { label: 'UnityGaussianSplatting', url: 'https://github.com/aras-p/UnityGaussianSplatting' },
  },
  {
    id: 'shellfur',
    title: 'ShellFur 壳层毛发渲染',
    category: 'Shader',
    tools: ['UE5', 'Blueprint'],
    cover: 'fur',
    description: '沿法线叠加壳层，用高度、噪声和根梢渐变塑造毛束体积。',
    role: '我用蓝图管理实例化网格，用 UE5 材质沿法线偏移壳层。材质实例与关卡蓝图中的层数上限都设为 41 层。',
    shots: [
      { image: 'fur', title: '球面轮廓', caption: '从侧面观察球体边缘，逐层错开的毛束打破原本平滑的轮廓。' },
      { image: 'fur-detail', title: '局部细节', caption: '近距离观察根部与末梢之间的色差，以及噪声形成的疏密变化。' },
      { image: 'fur-original', title: '整体体积', caption: '从正面看背光区域，较深的毛根透过上层毛束形成层次。' },
    ],
    notes: [
      ['从壳层生成毛束', '让每层表面沿法线偏移，用高度纹理决定每束毛能延伸到哪层，再叠加噪声打散均匀的外轮廓。'],
      ['分开控制形态与配色', '材质实例把层间步长设为 1、噪声平铺设为 20。毛根和亮部单独配色，重力与风分别控制下垂和侧向偏移。'],
      ['轮廓与绘制成本', '更多壳层能减轻侧视时的层间空隙，同时增加多层表面的重叠绘制。近景适合观察分层痕迹，远景则更关注整体轮廓。'],
    ],
    credit: '图集为 UE5 实机截图与原始录屏中的不同观察距离，使用同一个毛发球体。',
  },
  {
    id: 'road-generator',
    title: 'Houdini 程序化道路生成',
    category: '工具开发',
    tools: ['Houdini', 'VEX', 'HDA'],
    cover: 'road',
    description: '从一条中心曲线生成贴合地形的道路，在弯道自动增加采样密度。',
    role: '我用 SOP 节点和 VEX 串起曲线重采样、地形投影、截面定向与道路成形，并将流程封装成可复用的 HDA。',
    shots: [
      { image: 'road', title: '地形贴合', caption: '红色道路沿坡面延伸，弯道跟随输入曲线改变方向。' },
      { image: 'road-bend', title: '曲线调节', caption: '俯视同一个弯道。对比左侧控制点的位置，观察中心曲线与红色路面如何一同改变。', compare: { image: 'road-plan', left: '调整前', right: '调整后' } },
      { image: 'road-edit', title: '坡道侧视', caption: '沿道路方向观察起伏，检查路面和地形之间是否出现悬空或穿插。' },
      { image: 'road-graph', title: '工程视图', caption: '原始 Houdini 工作视图，左侧查看生成结果，右侧检查节点与参数。' },
    ],
    notes: [
      ['直线与弯道分开采样', '以 NURBS 曲线为中心线，通过 VEX 根据方向变化调整采样间距。弯道增加截面以保留形状，直线段减少冗余点。'],
      ['先贴地，再确定截面朝向', '通过 minpos 在输入地形上寻找最近位置，用四元数 orient 记录沿线的截面朝向，减少坡面变化时路面翻转的情况。'],
      ['从曲线得到实体道路', '用 Sweep 沿曲线扫出路面，再以 PolyExtrude 增加厚度。将曲线和地形作为独立输入，修改路线后沿节点链重新生成。'],
    ],
    credit: '画面来自 Houdini 原始工程录屏，展示曲线驱动的贴地路面生成。',
  },
];

export const featured = projects.filter(p => p.featured).sort((a, b) => a.featured! - b.featured!);
export const slides = projects.filter(p => p.hero).sort((a, b) => a.hero!.order - b.hero!.order);
export const chapters = projects.flatMap(p => p.chapters ?? []).sort((a, b) => a.at - b.at);
export const categories = ['全部', ...new Set(projects.map(p => p.category))];
