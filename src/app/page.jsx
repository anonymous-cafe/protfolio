import Link from 'next/link';
import CTA from '@/components/CTA';
import ProjectCard from '@/components/ProjectCard';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import SkillCard from '@/components/SkillCard';
import { industries, process, projects, services, site, skills, stats } from '@/data/site';

export default function HomePage() {
  const featuredServices = services.slice(0, 6);
  const featuredSkills = skills.slice(0, 8);
  const featuredProjects = projects.slice(0, 4);

  return (
    <>
      <section id="top" className="hero-section">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-badge">Welcome to My Portfolio</p>
            <h1>I Build Marketing Systems That Convert</h1>
            <p className="hero-lead">
              Helping businesses grow through Google Ads, Meta Ads, analytics, tracking, landing pages, and high-performing websites.
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">View My Work</Link>
              <Link href="/contact" className="btn btn-ghost-light">Hire Me</Link>
              <Link href={site.cv} className="btn btn-light" target="_blank">Download CV</Link>
            </div>
            <div className="hero-proof">
              {stats.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-shell">
              <img src={site.profileImage} alt={`${site.name} profile`} />
              <div className="profile-label">
                <strong>{site.name}</strong>
                <span>{site.title}</span>
              </div>
            </div>
            <div className="metric-card top">
              <span>Core Focus</span>
              <strong>Ads + Tracking</strong>
            </div>
            <div className="metric-card bottom">
              <span>Build Type</span>
              <strong>Fast Vercel Site</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container about-preview-grid">
          <div className="image-card">
            <img src="/images/about-system.svg" alt="Digital marketing system illustration" />
          </div>
          <div>
            <p className="eyebrow">About Rayhan</p>
            <h2>Performance-Driven Digital Marketing That Converts</h2>
            <p>
              I'm RAYHAN BISWAS, a Performance Marketing Specialist helping businesses grow through paid advertising, advanced analytics, and conversion tracking. I combine technical implementation with marketing strategy to build scalable digital systems that improve ROI and maximize business performance.
            </p>
            <ul className="check-list">
              <li>Google Ads and Meta Ads campaign systems</li>
              <li>GA4, GTM, Pixel, CAPI, and server-side tracking</li>
              <li>Landing pages, WordPress websites, and conversion optimization</li>
            </ul>
            <Link href="/about" className="btn btn-primary">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Services"
            title="Services Built Around Measurable Growth"
            text="Practical marketing, tracking, analytics, and website services designed to help businesses make better decisions and generate more conversions."
          />
          <div className="services-grid">
            {featuredServices.map((service, index) => <ServiceCard key={service.title} service={service} featured={index === 0} />)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Skills"
            title="Tools and Skills I Work With"
            text="A focused mix of paid advertising, tracking, analytics, frontend, WordPress, and conversion-focused design skills."
          />
          <div className="skills-grid compact">
            {featuredSkills.map((skill) => <SkillCard key={skill.title} skill={skill} />)}
          </div>
          <div className="center mt-40">
            <Link href="/skills" className="btn btn-outline-dark">View All Skills</Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft-blue">
        <div className="container">
          <SectionHeader
            eyebrow="Process"
            title="How I Build a Growth System"
            text="A clean workflow from audit to launch, testing, optimization, and reporting."
          />
          <div className="process-grid">
            {process.map((item) => (
              <article className="process-card" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Projects"
            title="Selected Portfolio Projects"
            text="Project examples focused on advertising, tracking, analytics, landing pages, and fast business websites."
          />
          <div className="projects-grid">
            {featuredProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
          <div className="center mt-40">
            <Link href="/projects" className="btn btn-primary">See All Projects</Link>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Industries"
            title="Business Types I Work With"
            text="Marketing and tracking systems can be adapted for many industries when the offer, audience, and conversion path are clear."
          />
          <div className="industry-grid">
            {industries.map((item) => <div className="industry-pill" key={item}>{item}</div>)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
