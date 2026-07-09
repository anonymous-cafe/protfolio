export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container narrow center">
        {eyebrow && <p className="eyebrow light-text">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
