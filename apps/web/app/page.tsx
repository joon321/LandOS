import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="landing">
      <div className="brand-mark">L</div>
      <p className="eyebrow">LandOS foundation</p>
      <h1>Property operations, organized by AI.</h1>
      <p className="lede">
        This milestone provides a static product shell. No production services
        are connected.
      </p>
      <div className="button-row">
        <Link className="primary-button" href="/dashboard">
          Open dashboard
        </Link>
        <Link className="secondary-button" href="/sign-in">
          Authentication placeholder
        </Link>
      </div>
    </main>
  );
}
