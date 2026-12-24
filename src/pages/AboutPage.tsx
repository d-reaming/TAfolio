import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { personalInfo as me } from '../data/personal';
import { imageUrl, projects, projectPath } from '../data/projects';

const skills = [
  ['环境渲染', 'Unity · HLSL · Crest', 'estuary'],
  ['角色着色', 'UE5 · 材质编辑器 · HLSL', 'ashley-material'],
  ['角色动画', 'C++ · 动画蓝图 · Orientation Warping', 'ashley-strafe'],
  ['GPU 交互', 'Unity · Compute Shader · 3DGS', 'realtime-3dgs'],
  ['程序化建模', 'Houdini · SOP · VEX · HDA', 'road-generator'],
];

export default function AboutPage() {
  const location = useLocation();
  return <div className="shell inner-page">
    <section className="about-intro">
      <div>
        <p className="eyebrow">About me</p>
        <h1>你好，我是{me.name}</h1>
        <p className="lead">我在{me.school}读{me.major}，目前大三，正在寻找技术美术实习。我的作品主要围绕实时渲染、角色材质与动画系统。</p>
        <p className="lead">我喜欢在引擎里拆开看一个效果。做河口时，我用同一套波浪计算水面折射和河床焦散。做角色时，我固定镜头、转动主光，逐层检查面部阴影和眼睛里的反光。</p>
        <div className="hero-actions">
          <a className="button solid" href={me.resume} download="宣梦浩_技术美术简历.pdf"><Download size={17} /> 下载简历</a>
          <Link className="text-link" to="/contact">联系我 <ArrowRight size={17} /></Link>
        </div>
      </div>
      <figure className="about-image">
        <img src={imageUrl('actor')} alt="侧光下的二次元角色材质" />
        <figcaption>二次元人物材质渲染 · UE5</figcaption>
      </figure>
    </section>
    <section className="about-details">
      <div className="education">
        <h2>教育背景</h2>
        <p className="meta">{me.period}</p>
        <h3>{me.school}</h3>
        <p>{me.major} · 本科 · 广州</p>
      </div>
      <div>
        <h2>技术与项目</h2>
        {skills.map(([name, tools, id]) => {
          const project = projects.find(p => p.id === id)!;
          return <Link key={id} to={projectPath(id)} state={{ background: location }} className="skill-row">
            <span><strong>{name}</strong><small>{tools}</small></span>
            <span>{project.title} <ArrowUpRight size={17} /></span>
          </Link>;
        })}
      </div>
    </section>
  </div>;
}
