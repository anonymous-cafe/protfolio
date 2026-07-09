import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { faqs, services } from '@/data/site';

export const metadata = {
  title: 'Services',
  description: 'Paid ads, analytics, tracking, landing page, WordPress, and conversion optimization services by RAYHAN BISWAS.'
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Digital Marketing, Tracking, and Conversion Services"
        text="Focused services for businesses that need better paid campaigns, cleaner measurement, faster pages, and practical reporting."
      />

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="What I Do"
            title="Services I Offer"
            text="No unnecessary complexity. Just focused implementation that supports business growth and measurable performance."
          />
          <div className="services-grid wide">
            {services.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </div>
      </section>

      <section className="section-pad section-soft-blue">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Best For</p>
            <h2>Businesses That Need Clear Marketing Performance</h2>
            <p>
              This service stack is best for businesses that already run ads or plan to run ads and need a stronger setup for conversion measurement, landing pages, and campaign decisions.
            </p>
          </div>
          <div className="feature-list-card">
            <ul className="check-list">
              <li>Businesses running Google Ads or Meta Ads</li>
              <li>E-commerce brands that need purchase tracking</li>
              <li>Local businesses that need calls, leads, and messages</li>
              <li>Service providers that need clean landing pages</li>
              <li>Teams that want better analytics and reporting</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="FAQ"
            title="Common Questions"
            text="Quick answers about the work, setup, and project style."
          />
          <div className="faq-grid">
            {faqs.map((faq) => (
              <article className="faq-card" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Need help with ads, tracking, or landing pages?" />
    </>
  );
}
