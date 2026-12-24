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
      <div className="profile">
        <p className="eyebrow">About</p>
        <h1>{me.name}</h1>
        <p className="profile-name">{me.realName} <i /> {me.title}</p>
        <p className="lead">{me.school} · {me.major}专业大三在读<br />求职方向&emsp;技术美术实习</p>
        <div className="hero-actions">
          <a className="rule-link" href={me.resume} download={me.download}><Download size={16} /> 下载简历</a>
          <Link className="text-link" to="/contact">联系我 <ArrowRight size={17} /></Link>
        </div>
      </div>
      <figure className="about-image">
        <img src={imageUrl('actor')} alt="侧光下的二次元角色材质" />
        <figcaption>二次元人物材质渲染&emsp;/&emsp;UE5</figcaption>
      </figure>
    </section>
    <section className="about-details">
      <div className="education">
        <p className="eyebrow">Education</p>
        <h2>教育背景</h2>
        <p className="meta">{me.period}</p>
        <h3>{me.school}</h3>
        <p>{me.major} · 本科 · 广州</p>
      </div>
      <div>
        <p className="eyebrow">Practice</p>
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
