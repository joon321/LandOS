const properties = [
  ['124 Oak Street', '4 units', '1 item needs review'],
  ['88 Cedar Avenue', '2 units', 'All clear'],
] as const;

export default function PropertiesPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Property memory</p>
          <h1>Properties</h1>
        </div>
      </header>
      <section className="card-grid">
        {properties.map(([name, units, status]) => (
          <article className="panel property-card" key={name}>
            <div className="property-placeholder" />
            <h2>{name}</h2>
            <p className="muted">{units}</p>
            <span className="status-pill">{status}</span>
          </article>
        ))}
      </section>
    </>
  );
}
