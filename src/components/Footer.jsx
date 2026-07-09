import Link from 'next/link';
import { navItems, services, site } from '@/data/site';

const footerServices = services.slice(0, 6);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand light">
            <span className="brand-mark">{site.initials}</span>
            <span>
              <strong>{site.name}</strong>
              <small>Performance Marketing</small>
            </span>
          </Link>
          <p>{site.tagline}</p>
          <div className="footer-contact">
            <a href={`mailto:${site.footerEmail}`}>{site.footerEmail}</a>
            <span>{site.location}</span>
          </div>
          <div className="social-links">
            <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href={site.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>
            <a href={site.social.x} target="_blank" rel="noreferrer" aria-label="X">x</a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Useful Links</h3>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          {footerServices.map((service) => (
            <Link key={service.title} href="/services">{service.title}</Link>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>Copyright © 2026 {site.name}. All Rights Reserved.</span>
        <div>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
