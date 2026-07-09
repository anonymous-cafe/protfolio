import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import SkillCard from '@/components/SkillCard';
import { skills } from '@/data/site';

export const metadata = {
  title: 'Skills',
  description: 'Skills of RAYHAN BISWAS including Google Ads, Meta Ads, GA4, GTM, Meta Pixel, CAPI, WordPress, React, Next.js, and analytics.'
};

const groups = [
  {
    title: 'Marketing & Ads',
    items: ['Google Ads', 'Meta Ads', 'Performance Marketing', 'Landing Page Design']
  },
  {
    title: 'Analytics & Tracking',
    items: ['GA4', 'Google Tag Manager', 'Meta Pixel', 'Conversion API', 'Server-Side Tracking', 'Digital Analytics']
  },
  {
    title: 'Web & Design',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'WordPress', 'WooCommerce', 'UI/UX', 'Canva', 'Photoshop']
  }
];

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="A Practical Skill Set for Paid Growth and Measurement"
        text="The portfolio is built around paid traffic, analytics, tracking, landing pages, WordPress, and modern frontend development."
      />

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Full Skill List"
            title="Tools and Technologies"
            text="Skills are grouped around real business outcomes: better campaigns, better measurement, and better conversion paths."
          />
          <div className="skills-grid">
            {skills.map((skill) => <SkillCard key={skill.title} skill={skill} />)}
          </div>
        </div>
      </section>

      <section className="section-pad section-soft-blue">
        <div className="container">
          <SectionHeader
            eyebrow="Skill Groups"
            title="How These Skills Work Together"
            text="The strongest results come when ads, tracking, analytics, landing pages, and websites are connected properly."
          />
          <div className="group-grid">
            {groups.map((group) => (
              <article className="group-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-row large">
                  {group.items.map((item) => <small key={item}>{item}</small>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Need a technical marketer for your growth setup?" />
    </>
  );
}
