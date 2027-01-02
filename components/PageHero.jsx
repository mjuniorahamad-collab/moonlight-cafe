export default function PageHero({ eyebrow, title, description, image, imageAlt = "Ajay Moonlit Resort & Restaurant" }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="overline">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-hero-image">
        <img src={image} alt={imageAlt} loading="eager" fetchPriority="high" decoding="async" />
        <span className="page-hero-image-line" aria-hidden="true" />
      </div>
    </section>
  );
}
