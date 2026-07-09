import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import SectionHeader from '@/components/SectionHeader';
import { projects } from '@/data/site';

export const metadata = {
  title: 'Projects',
  description: 'Portfolio projects by RAYHAN BISWAS covering Google Ads, Meta Ads, e-commerce tracking, landing pages, and business websites.'
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Project Work Focused on Growth, Tracking, and Conversion"
        text="These project cards represent the kind of work I build: campaign systems, conversion tracking, analytics, landing pages, and fast portfolio websites."
      />

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Portfolio"
            title="Selected Project Examples"
            text="Use these cards to present your strongest work. Replace the placeholder content with real client or personal project results later."
          />
          <div className="projects-grid three">
            {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Project Quality</p>
            <h2>Every Project Should Have a Business Purpose</h2>
            <p>
              A good project is not only about design or setup. It should support a clear conversion goal, collect useful data, and make the next marketing decision easier.
            </p>
          </div>
          <div className="feature-list-card white-card">
            <ul className="check-list">
              <li>Clear objective before setup</li>
              <li>Mobile-first user experience</li>
              <li>Tracking and conversion events planned early</li>
              <li>Reporting structure connected to action</li>
              <li>Fast and clean implementation</li>
            </ul>
          </div>
        </div>
      </section>

      <CTA title="Have a project idea for ads, tracking, or website growth?" />
    </>
  );
}
