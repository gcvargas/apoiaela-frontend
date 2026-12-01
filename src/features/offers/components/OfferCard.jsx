export default function OfferCard({ offer }) {
  if (!offer) return null;
  return (
    <article>
      <h2>{offer.title}</h2>
      {offer.organization && <p>{offer.organization}</p>}
      {/* TODO: metadados e link para detalhes. */}
    </article>
  );
}
