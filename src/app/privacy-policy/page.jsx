import PageHero from '@/components/PageHero';
import { site } from '@/data/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the portfolio website of RAYHAN BISWAS.'
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="Privacy Policy"
        text="Simple privacy information for visitors contacting RAYHAN BISWAS through this portfolio website."
      />
      <section className="section-pad legal-page">
        <div className="container narrow content-card">
          <h2>Information Collected</h2>
          <p>This website may collect information you submit through the contact form, including your name, email address, and message.</p>
          <h2>How Information Is Used</h2>
          <p>Your information is used only to respond to your inquiry, discuss project requirements, and communicate about requested services.</p>
          <h2>Third-Party Links</h2>
          <p>This website may link to external platforms such as Facebook, LinkedIn, GitHub, and X. Their own privacy policies apply when you visit those platforms.</p>
          <h2>Contact</h2>
          <p>For privacy-related questions, contact {site.email}.</p>
        </div>
      </section>
    </>
  );
}
