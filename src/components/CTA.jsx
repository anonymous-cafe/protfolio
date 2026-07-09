import Link from 'next/link';

export default function CTA({ title = 'Ready to build a better marketing system?', text = 'Let’s improve your ads, tracking, analytics, and landing page performance with a clear action plan.' }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div>
            <p className="eyebrow light-text">Start a Project</p>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-light">Contact Me</Link>
            <Link href="/cv/rayhan-biswas-cv.pdf" className="btn btn-ghost-light" target="_blank">Download CV</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
