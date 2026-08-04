interface TenantUploadPageProps {
  params: Promise<{ token: string }>;
}

export default async function TenantUploadPage({
  params,
}: TenantUploadPageProps) {
  const { token } = await params;

  return (
    <main className="centered-page">
      <section className="panel upload-panel">
        <div className="brand-mark">L</div>
        <p className="eyebrow">Secure tenant upload placeholder</p>
        <h1>Share maintenance details</h1>
        <p className="muted">
          No files are uploaded in this milestone. Token preview:{' '}
          {token.slice(0, 6)}…
        </p>
        <button className="primary-button" disabled type="button">
          Uploads not connected
        </button>
      </section>
    </main>
  );
}
