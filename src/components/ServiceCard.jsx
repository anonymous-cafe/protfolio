import Link from 'next/link';

export default function ServiceCard({ service, featured = false }) {
  return (
    <article className={featured ? 'service-card featured' : 'service-card'}>
      <div className="mini-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      {service.bullets && (
        <ul className="check-list small">
          {service.bullets.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      <Link href="/contact" className="text-link">Discuss Service</Link>
    </article>
  );
}
