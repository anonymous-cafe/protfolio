import PageHero from '@/components/PageHero';
import { site } from '@/data/site';

export const metadata = {
  title: 'Terms and Conditions',
  description: 'Terms and conditions for the portfolio website of RAYHAN BISWAS.'
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms"
        title="Terms and Conditions"
        text="Basic terms for using this portfolio website and contacting RAYHAN BISWAS."
      />
      <section className="section-pad legal-page">
        <div className="container narrow content-card">
          <h2>Website Use</h2>
          <p>This website is provided for portfolio, service information, and contact purposes.</p>
          <h2>Service Discussion</h2>
          <p>Submitting a message does not create a client agreement. Project scope, pricing, and timelines must be discussed and agreed separately.</p>
          <h2>Content</h2>
          <p>Portfolio text, design, and assets are for professional presentation. Do not copy or redistribute without permission.</p>
          <h2>Contact</h2>
          <p>For questions, contact {site.email}.</p>
        </div>
      </section>
    </>
  );
}
