import { ArrowUpRight, Download } from 'lucide-react';
import { personalInfo as me } from '../data/personal';
import CopyButton from '../components/CopyButton';

export default function ContactPage() {
  return <section className="shell inner-page contact">
    <div className="section-heading">
      <p className="eyebrow">Contact</p>
      <h1>联系我</h1>
    </div>
    <div className="contact-list">
      <div className="contact-row">
        <small>电子邮箱</small><a href={'mailto:' + me.email}>{me.email}</a>
        <CopyButton value={me.email} email />
      </div>
      <a className="contact-row" href={me.github} target="_blank" rel="noreferrer">
        <small>GitHub</small><span>{me.name}</span><ArrowUpRight size={20} />
      </a>
      <a className="contact-row" href={me.resume} download={me.download}>
        <small>个人简历</small><span>技术美术实习 · PDF</span><Download size={19} />
      </a>
    </div>
    <div className="contact-scene">
      <img src={import.meta.env.BASE_URL + 'images/cover/dusk.webp'} alt="" />
    </div>
  </section>;
}
