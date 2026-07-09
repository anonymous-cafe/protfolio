import Link from 'next/link';
import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import { process, site, stats } from '@/data/site';

export const metadata = {
  title: 'About',
  description: 'About RAYHAN BISWAS, Performance Marketing Specialist focused on paid ads, analytics, tracking, and conversion systems.'
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Performance Marketing Specialist With Technical Tracking Expertise"
        text="I help businesses connect marketing strategy with accurate measurement, landing pages, websites, and conversion-focused systems."
      />

      <section className="section-pad">
        <div className="container about-page-grid">
          <div className="about-profile-card">
            <img src={site.profileImage} alt={site.name} />
            <div>
              <h2>{site.name}</h2>
              <p>{site.title}</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">My Story</p>
            <h2>Helping Businesses Make Paid Marketing More Measurable</h2>
            <p>
              I started working professionally in digital marketing in 2023. My work focuses on paid advertising, analytics, conversion tracking, server-side tracking, landing page improvement, and business websites. I believe a good marketing system needs three things: the right traffic, a clear conversion path, and accurate tracking.
            </p>
            <p>
              Many businesses run ads without knowing which campaigns, pages, or actions are producing real value. My goal is to fix that gap by building practical systems that help businesses understand performance, improve ROI, and grow with more confidence.
            </p>
            <div className="about-values">
              <div><strong>Clean</strong><span>Simple structure and clear communication.</span></div>
              <div><strong>Fast</strong><span>Fast pages, focused campaigns, quick implementation.</span></div>
              <div><strong>Measurable</strong><span>Tracking and reporting connected to business goals.</span></div>
            </div>
            <div className="button-row">
              <Link href="/contact" className="btn btn-primary">Hire Me</Link>
              <Link href={site.cv} className="btn btn-outline-dark" target="_blank">Download CV</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad section-soft-blue">
        <div className="container">
          <SectionHeader
            eyebrow="Numbers"
            title="Portfolio Snapshot"
            text="A quick view of my professional focus and service coverage."
          />
          <div className="stats-grid dark-stat-grid">
            {stats.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Work Process"
            title="A Clear Process for Every Project"
            text="Every serious marketing project needs planning, clean setup, validation, and ongoing optimization."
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

      <CTA title="Want a cleaner marketing and tracking system?" />
    </>
  );
}
