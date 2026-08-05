import type { Project } from '../types';

export const projects: Project[] = [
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
    thumbnail: "/images/ShellFur.png",
    images: ["/images/ShellFur.png"],
    outcomes: [
      "纯材质+蓝图实现，无需第三方插件",
      "多层Shell叠加模拟真实毛发体积感",
      "运行时参数实时调节与风格切换",
    ],
    semester: "2024",
    links: [],
  },
  {
    id: "anime-stocking",
    title: "Procedural Stocking Material System",
    course: "个人项目 / Technical Artist",
    category: "Shader",
    description:
      "基于 UE5 Material 与 Custom HLSL 实现的程序化袜物材质系统，支持黑色长袜、白色棉袜、湿润袜等材质实例，带姿态驱动褶皱和 Wet/Dirt/Damage 状态系统。",
    detailedDescription:
      "基于 UE5 Material 与 Custom HLSL 实现可复用袜物材质系统，支持黑色半透明长袜、白色棉袜、湿润袜等多种材质实例。\n\n程序化生成织物纹理、袜口罗纹、厚度 Mask、拉伸 Mask 与破损 Mask，减少对手绘贴图的依赖。\n\n实现半透明袜物皮肤透色逻辑，通过 BaseOpacity、Thickness、Stretch 与 SkinTint 参数控制袜子厚薄、透肤和拉伸变薄效果。\n\n构建 AnkleBend / KneeBend 姿态驱动褶皱系统，混合程序化 wrinkle normal，模拟脚踝和膝盖运动中的布料堆积与拉伸。\n\n实现 Wet / Dirt / Damage 状态系统，运行时同步影响 BaseColor、Opacity、Roughness、Specular、Normal 与 Fuzz Rim。\n\n使用 Blueprint 创建 Dynamic Material Instance，通过键盘输入实时切换材质预设、调节动态参数并展示 DebugMode。",
    thumbnail: "/images/Procedural Anime Stocking Material System1.png",
    images: [
      "/images/Procedural Anime Stocking Material System1.png",
      "/images/Procedural Anime Stocking Material System2.png",
    ],
    outcomes: [
      "纯程序化生成纹理，零手绘贴图依赖",
      "6种材质预设一键切换 + Debug 可视化",
      "姿态驱动褶皱系统，支持脚踝和膝盖弯曲",
      "Wet/Dirt/Damage 三状态实时联调",
    ],
    semester: "2025",
    links: [],
  },
  {
    id: "water",
    title: "Water Shader 水面渲染",
    course: "个人项目 / Technical Artist",
    category: "VFX",
    description:
      "UE5材质与蓝图实现的多层水面渲染Shader，支持焦散、SSR反射、深度渐变和交互波纹，适用于开放世界场景。",
    detailedDescription:
      "基于 UE5 材质编辑器与 Blueprint 构建的完整水面渲染方案。使用多层法线混合模拟水面波动，通过 SceneDepth 实现浅水区透明度渐变和岸边泡沫效果。\n\n集成 Screen Space Reflection 与 Planar Reflection 混合方案，在保证画质的同时控制性能开销。支持交互波纹（通过 Render Target 传递扰动源）和动态焦散效果。",
    thumbnail: "/images/Water shader.png",
    images: ["/images/Water shader.png"],
    outcomes: [
      "多层法线混合实现真实水面波动",
      "SSR + Planar Reflection 混合方案",
      "交互波纹与动态焦散效果",
    ],
    semester: "2024",
    links: [],
  },
  {
    id: "character-render",
    title: "Character Render 角色渲染",
    course: "个人项目 / Technical Artist",
    category: "Shader",
    description:
      "UE5蓝图与材质系统实现的完整角色渲染管线，包含PBR皮肤材质、各向异性高光和后期调色，打造高品质角色表现。",
    detailedDescription:
      "使用 UE5 材质编辑器与 Blueprint 搭建的角色渲染管线。基于 PBR 工作流实现皮肤次表面散射近似、各向异性高光（头发/丝绸材质）和角色 RIM Light 边缘光效果。\n\n通过 Post Process Volume 与 LUT 实现风格化调色，支持多种光照环境下的角色表现一致性。全链路使用 Blueprint 进行参数管理和材质实例切换。",
    thumbnail: "",
    images: [],
    outcomes: [
      "PBR皮肤SSS近似方案",
      "各向异性高光 + RIM Light 边缘光",
      "Post Process LUT 风格化调色",
    ],
    semester: "2024",
    links: [],
  },
  {
    id: "hair",
    title: "Maya XGen 毛发制作",
    course: "个人项目 / Technical Artist",
    category: "DCC",
    description:
      "使用 Maya XGen 完成角色毛发、胡须和眉毛的完整制作流程，掌握Guide线控制、Clumping、Cutting和Noise调制等核心技巧。",
    detailedDescription:
      "使用 Maya XGen Interactive Grooming 工具集完成角色毛发制作全流程。从 Guide 线放置与控制开始，掌握密度贴图、区域遮罩、Clumping（簇集）、Cutting（修剪）、Noise（噪点）等核心修饰技巧。\n\n完成毛发材质渲染设置（Arnold Renderer），包括毛发颜色渐变（Ramp）、粗细控制（Taper）和半透明效果。同时具备将 XGen 毛发导出为 Alembic 缓存并在 UE5 中使用的经验。",
    thumbnail: "",
    images: [],
    outcomes: [
      "XGen Guide线控制与区域遮罩",
      "Clumping / Cutting / Noise 全方位修饰",
      "Arnold 毛发材质渲染",
      "XGen → Alembic → UE5 工作流",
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
