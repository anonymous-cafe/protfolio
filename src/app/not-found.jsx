import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="not-found section-pad">
      <div className="container center narrow">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or may have been moved.</p>
        <Link className="btn btn-primary" href="/">Back to Home</Link>
      </div>
    </section>
  );
}
