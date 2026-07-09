import CTA from '@/components/CTA';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import { blogs } from '@/data/site';

export const metadata = {
  title: 'Insights',
  description: 'Insights about paid ads, analytics, conversion tracking, landing pages, and reporting by RAYHAN BISWAS.'
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical Notes on Ads, Tracking, and Conversion"
        text="Short professional articles can help build trust and show how you think about marketing systems."
      />

      <section className="section-pad">
        <div className="container">
          <SectionHeader
            eyebrow="Articles"
            title="Latest Insights"
            text="These are starter posts. Replace them with your own real writing when ready."
          />
          <div className="blog-grid">
            {blogs.map((post) => (
              <article className="blog-card" key={post.title}>
                <div className="blog-meta">
                  <span>{post.category}</span>
                  <time>{post.date}</time>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a className="text-link" href="/contact">Discuss This Topic</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Need help turning data into better marketing decisions?" />
    </>
  );
}
