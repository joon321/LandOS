import Link from 'next/link';

export default function SignInPage() {
  return (
    <main className="centered-page">
      <section className="panel auth-panel">
        <div className="brand-mark">L</div>
        <p className="eyebrow">Authentication placeholder</p>
        <h1>Welcome to LandOS</h1>
        <p className="muted">
          Authentication is intentionally not connected in Milestone 1.
        </p>
        <Link className="primary-button" href="/dashboard">
          Continue to static dashboard
        </Link>
      </section>
    </main>
  );
}
