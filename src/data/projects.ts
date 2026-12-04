import type { Project } from '../types';

export const projects: Project[] = [
{
  "id": "estuary",
  "title": "环境材质与天气系统",
  "course": "Unity",
  "category": "渲染",
  "description": "在 Unity 中搭建从清水河道到外海的连续场景，让水面、沙滩、草地与天空响应同一套天气参数。",
  "detailedDescription": "在 Unity 中搭建从清水河道到外海的连续场景，让水面、沙滩、草地与天空响应同一套天气参数。",
  "thumbnail": "/TAfolio/images/studies/estuary-1.webp",
  "images": [
    "/TAfolio/images/studies/estuary-1.webp",
    "/TAfolio/images/studies/estuary-2.webp",
    "/TAfolio/images/studies/estuary-3.webp"
  ],
  "outcomes": [
    "河水与外海　按水深计算河水吸收与散射，以同一波场驱动水面折射和河床焦散。河口渐变接入 Crest 海面，表现风浪、白沫与岸边浅水。",
    "沙滩与植被　模拟沙面吸水、积水和蒸发，以世界空间纹理记录左右脚印。按地形覆盖生成草簇，用叶尖权重控制风摆幅度。",
    "云雾与天气　分条更新体积云散射图集，在局部海域沿视线积分雾层。通过天气配置和 24 小时关键帧联动雨纹、湿沙、风力与分枝闪电。"
  ],
  "semester": "2026"
},
{
  "id": "ashley-material",
  "title": "二次元人物材质渲染",
  "course": "UE5",
  "category": "Shader",
  "description": "基于既有模型与贴图，在 UE5 重建皮肤、眼睛、头发与服装的光照响应。",
  "detailedDescription": "基于既有模型与贴图，在 UE5 重建皮肤、眼睛、头发与服装的光照响应。",
  "thumbnail": "/TAfolio/images/studies/ashley-material-1.webp",
  "images": [
    "/TAfolio/images/studies/ashley-material-1.webp",
    "/TAfolio/images/studies/ashley-material-2.webp",
    "/TAfolio/images/studies/ashley-material-3.webp"
  ],
  "outcomes": [
    "脸部与皮肤　用手绘分区控制肤色明暗，结合面部 SDF 与刘海投影塑造转光时的阴影边界，独立控制鼻侧高光、鼻影与下唇亮部。",
    "眼睛与服装　分层处理角膜反光、虹膜视差与下缘焦散，让反光随光向和视角移动。服装将可调底色与引擎反射混合，保留不同面料的高光差异。",
    "头发与流焰　为背光发片保留底色，在发束中段与末梢挂接火焰序列和短拖尾。以预乘混合控制半透明焰体，让窄亮纹沿卷焰移动。"
  ],
  "semester": "2026"
},
{
  "id": "ashley-strafe",
  "title": "六向 Strafe 移动系统",
  "course": "UE5",
  "category": "动画",
  "description": "用已有动作素材搭建六向移动动画蓝图，让角色保持面向并响应侧移、斜移和连续转向。",
  "detailedDescription": "用已有动作素材搭建六向移动动画蓝图，让角色保持面向并响应侧移、斜移和连续转向。",
  "thumbnail": "",
  "images": [],
  "outcomes": [
    "方向切换　按移动来向划分左右方向区间，衔接斜向与纯侧移姿态。在独立试玩中检查左右切换，右前转纯右时骨架偏转实测 45°。",
    "状态衔接　复用前向素材处理起步与停步，叠加程序化跳跃和冲刺姿态。通过跟随镜头及鼠标环绕检查原地转身与九种运动状态。"
  ],
  "semester": "2026"
},
{
  "id": "lava-study",
  "title": "分形叠加材质",
  "course": "UE5 / HLSL",
  "category": "Shader",
  "description": "以多尺度旋转波构造熔岩高度场，同时驱动表面起伏与裂隙发光。",
  "detailedDescription": "以多尺度旋转波构造熔岩高度场，同时驱动表面起伏与裂隙发光。",
  "thumbnail": "/TAfolio/images/studies/lava-study-1.webp",
  "images": [
    "/TAfolio/images/studies/lava-study-1.webp"
  ],
  "outcomes": [
    "高度与法线　迭代叠加 30 层旋转余弦波，用上一层的正弦偏移扭曲下一层采样，形成折叠纹路。由高度场的屏幕导数恢复表面法线。",
    "裂隙发光　比较前五层与完整高度场，提取低谷并分出暗红余烬和高亮熔芯。按像素覆盖范围衰减细波，抑制远处纹理闪烁。"
  ],
  "semester": "2026"
},
{
  "id": "tissue-eyes",
  "title": "脉动血管与眼球视差材质",
  "course": "UE5 / HLSL",
  "category": "Shader",
  "description": "用程序化血管、眼睑和眼内视差表现肉膜表面的起伏、眨眼与湿润反光。",
  "detailedDescription": "用程序化血管、眼睑和眼内视差表现肉膜表面的起伏、眨眼与湿润反光。",
  "thumbnail": "/TAfolio/images/studies/lava-study-2.webp",
  "images": [
    "/TAfolio/images/studies/lava-study-2.webp"
  ],
  "outcomes": [
    "血管与组织　用扰动曲线生成主血管与侧枝，让脉冲沿管线传播，同步改变管径和表面隆起。分层混合皮下暗色、浅表血丝与湿润粗糙度。",
    "眼睑与视差　以独立相位控制三处眼睑开合，用径向函数生成虹膜纤维。根据观察方向偏移虹膜，并透过瞳孔采样深层丝状结构。"
  ],
  "semester": "2026"
},
  {
    id: "realtime-3dgs",
    title: "基于 Unity 3D Gaussian Splatting 的实时动态交互与簇级破碎系统",
    course: "Unity 技术美术 / 渲染方向",
    category: "渲染",
    description:
      "突破原生3DGS仅支持静态场景的限制，在Unity中实现百万级高斯点云的实时交互与簇级破碎近似，200万Gaussian下保持60FPS+。",
    detailedDescription:
      "基于 3D Gaussian Splatting 的实时动态交互系统：突破原生 3DGS 仅支持静态场景渲染的限制，在不转 Mesh、不改资产格式的前提下，在 Unity 中实现百万级高斯点云的实时交互与簇级破碎近似。\n\n渲染管线二次开发：基于 UnityGaussianSplatting 开源库，在 GPU 解码后阶段注入动态偏移与簇级变换，保持原 Gaussian 资产格式不变，实现 200 万 Gaussian 的实时交互渲染（60FPS+）。\n\n体素哈希聚类破碎：为无拓扑 3DGS 点云自动生成刚性簇（clusterId + local position + cluster transform），实现簇级破碎、重组与冲击响应，并支持局部地面自动保护。\n\n多物理交互模式：簇级破碎 / 解析波形变（涟漪）一键切换，支持任意 3DGS 场景快速接入；破碎效果由物理数据直接驱动显示（碎片显色放大、波前扩散光环）。\n\n工程化：Unity Editor 一键场景配置工具 + 运行时性能面板（粒子数/簇数/物理 dispatch 耗时/GPU 渲染时间/帧率），全部参数 Inspector 可视化。",
    thumbnail: "",
    images: [],
    outcomes: [
      "200万 Gaussian 实时交互渲染 60FPS+",
      "无拓扑点云的簇级破碎与重组",
      "簇级破碎 / 解析波形变一键切换",
      "Unity Editor 一键配置 + 性能面板",
    ],
    semester: "2025",
    links: [],
  },
  {
    id: "shellfur",
    title: "ShellFur 毛发渲染",
    course: "个人项目 / Technical Artist",
    category: "Shader",
    description:
      "基于UE5材质系统与Blueprint实现的Shell Fur多层毛发渲染，通过程序化生成的壳层纹理模拟真实毛发的体积感与光影效果。",
    detailedDescription:
      "使用 UE5 材质编辑器与 Blueprint 构建的多层 Shell Fur 毛发渲染系统。通过沿模型法线方向叠加多个半透明壳层，配合程序化生成的 Height Map 和 Noise Texture，模拟毛发的体积感、密度变化和光影穿透效果。\n\n支持毛发长度、密度、颜色渐变、风力扰动等参数的实时调节。通过 Dynamic Material Instance 可在运行时切换不同毛发风格（短毛/长毛/绒毛）。",
    thumbnail: "/TAfolio/images/ShellFur.png",
    images: ["/TAfolio/images/ShellFur.png"],
    outcomes: [
      "纯材质+蓝图实现，无需第三方插件",
      "多层Shell叠加模拟真实毛发体积感",
      "运行时参数实时调节与风格切换",
    ],
    semester: "2024",
    links: [],
  },
  {
    id: "road-generator",
    title: "Houdini 程序化道路生成",
    course: "个人项目 / Technical Artist",
    category: "工具开发",
    description:
      "使用 Houdini 实现程序化道路生成工具，通过曲线驱动自动生成地形适配的道路模型，支持交叉路口、护栏和标线。",
    detailedDescription:
      "基于 Houdini 的程序化道路生成系统。以输入曲线为驱动，自动生成适配地形的道路模型。核心功能包括：地形投影与高度适配、道路宽度渐变控制、交叉路口自动处理、路边护栏和标线程序化生成。\n\n使用 Houdini VEX 和 SOP 节点链构建完整的生成逻辑，通过 HDA（Houdini Digital Asset）封装为可复用工具，在 UE5 中通过 Houdini Engine 直接调用。",
    thumbnail: "",
    images: [],
    outcomes: [
      "曲线驱动的全自动道路生成",
      "地形投影与交叉路口处理",
      "HDA 封装 + UE5 Houdini Engine 集成",
    ],
    semester: "2025",
    links: [],
  },
];
