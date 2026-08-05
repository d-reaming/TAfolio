import ProfileHeader from '../components/about/ProfileHeader';
import SkillsCloud from '../components/about/SkillsCloud';
import Timeline from '../components/about/Timeline';

export default function AboutPage() {
  return (
    <div className="pt-16">
      <ProfileHeader />
      <SkillsCloud />
      <Timeline />
    </div>
  );
}
