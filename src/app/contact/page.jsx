import ContactForm from '@/components/ContactForm';
import PageHero from '@/components/PageHero';
import { site } from '@/data/site';

export const metadata = {
  title: 'Contact',
  description: 'Contact RAYHAN BISWAS for Google Ads, Meta Ads, tracking, analytics, landing page, WordPress, and conversion projects.'
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s Talk About Your Marketing Project"
        text="Send a message about your ads, tracking, analytics, landing page, or website project."
      />

      <section className="section-pad contact-section">
        <div className="container contact-grid">
          <div className="contact-panel">
            <p className="eyebrow light-text">Get In Touch</p>
            <h2>Ready to improve your digital growth system?</h2>
            <p>
              Tell me what you want to build or improve. I can help with paid ads, conversion tracking, analytics, landing pages, WordPress websites, and reporting systems.
            </p>
            <div className="contact-list">
              <a href={`mailto:${site.email}`}><span>Email</span><strong>{site.email}</strong></a>
              <a href={`tel:${site.phone}`}><span>Phone</span><strong>{site.phone}</strong></a>
              <div><span>Location</span><strong>{site.location}</strong></div>
            </div>
            <div className="social-links bigger">
              <a href={site.social.facebook} target="_blank" rel="noreferrer">f</a>
              <a href={site.social.linkedin} target="_blank" rel="noreferrer">in</a>
              <a href={site.social.github} target="_blank" rel="noreferrer">gh</a>
              <a href={site.social.x} target="_blank" rel="noreferrer">x</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
