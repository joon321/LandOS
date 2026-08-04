export default function ReviewQueuePage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Capture → extract → approve</p>
          <h1>Review queue</h1>
        </div>
        <button className="primary-button" type="button">
          Upload source
        </button>
      </header>
      <section className="panel review-preview">
        <div className="source-preview">Receipt source preview</div>
        <div>
          <span className="status-pill">94% confidence</span>
          <h2>$184.20 plumbing supplies</h2>
          <p className="muted">Suggested match: 124 Oak Street</p>
          <div className="button-row">
            <button className="primary-button" type="button">
              Approve
            </button>
            <button className="secondary-button" type="button">
              Edit
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
