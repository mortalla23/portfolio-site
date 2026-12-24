/** En-tête de section : numéro, libellé et titre. `heading` = [numéro, libellé, titre]. */
export default function SectionHead({ heading: [number, label, title] }) {
  return (
    <div className="sec-head" data-reveal>
      <span className="sec-label">{number} · {label}</span>
      <h2 className="sec-title">{title}</h2>
    </div>
  );
}
