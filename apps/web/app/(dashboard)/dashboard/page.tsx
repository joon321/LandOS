const priorities = [
  ['Review receipt extraction', 'Inbox', 'High'],
  ['Approve Oak Street vendor', 'Maintenance', 'High'],
  ['Check upcoming lease renewal', 'Lease', 'Medium'],
] as const;

export default function DashboardPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Monday, August 3</p>
          <h1>Today</h1>
          <p className="muted">Your portfolio operating brief.</p>
        </div>
        <button className="primary-button" type="button">
          Capture source
        </button>
      </header>
      <section className="metric-grid">
        <article className="panel metric">
          <span>Needs review</span>
          <strong>4</strong>
        </article>
        <article className="panel metric">
          <span>Open maintenance</span>
          <strong>2</strong>
        </article>
        <article className="panel metric">
          <span>Rent exceptions</span>
          <strong>1</strong>
        </article>
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">AI daily brief</p>
            <h2>Priorities</h2>
          </div>
          <span className="status-pill">Static preview</span>
        </div>
        <div className="list">
          {priorities.map(([title, category, priority]) => (
            <div className="list-row" key={title}>
              <div>
                <strong>{title}</strong>
                <span>{category}</span>
              </div>
              <span>{priority}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
