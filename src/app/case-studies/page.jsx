import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import { caseStudies } from '@/data/site';

export const metadata = {
  title: 'Case Studies',
  description: 'Case study examples for tracking, paid ads, lead generation, and campaign performance systems by RAYHAN BISWAS.'
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Simple Case Study Format for Real Marketing Problems"
        text="Problem, strategy, tools, and result. This structure keeps portfolio proof clear and easy to understand."
      />

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Proof Structure"
            title="Case Study Examples"
            text="Replace these with real client stories later when you have permission to publish results."
          />
          <div className="case-grid">
            {caseStudies.map((study) => (
              <article className="case-card" key={study.title}>
                <h3>{study.title}</h3>
                <div className="case-block">
                  <span>Problem</span>
                  <p>{study.problem}</p>
                </div>
                <div className="case-block">
                  <span>Strategy</span>
                  <p>{study.strategy}</p>
                </div>
                <div className="case-block result">
                  <span>Result</span>
                  <p>{study.result}</p>
                </div>
                <div className="tag-row">
                  {study.tools.map((tool) => <small key={tool}>{tool}</small>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Want your project to become the next case study?" />
    </>
  );
}
