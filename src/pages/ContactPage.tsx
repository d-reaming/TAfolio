import { ArrowUpRight, Download, Github, Mail, FileText } from 'lucide-react';
import { personalInfo as me } from '../data/personal';
import CopyButton from '../components/CopyButton';
import { imageUrl } from '../data/projects';

export default function ContactPage() {
  return <section className="shell inner-page contact">
    <div className="contact-title">
      <p className="eyebrow">Contact</p>
      <h1>联系我</h1>
      <p className="lead">我正在寻找技术美术实习，欢迎通过邮件联系我，也欢迎交流实时渲染与角色动画。</p>
      <img src={imageUrl('estuary-2')} alt="晴天下的河口浅滩" />
    </div>
    <div className="contact-list">
      <div className="contact-row">
        <Mail /><div><small>电子邮箱</small><a href={'mailto:' + me.email}>{me.email}</a></div>
        <CopyButton value={me.email} email />
      </div>
      <a className="contact-row" href={me.github} target="_blank" rel="noreferrer">
        <Github /><div><small>GitHub</small>d-reaming</div><ArrowUpRight size={19} />
      </a>
      <a className="contact-row" href={me.resume} download="宣梦浩_技术美术简历.pdf">
        <FileText /><div><small>个人简历 · PDF</small>下载技术美术简历</div><Download size={19} />
      </a>
    </div>
  </section>;
}
