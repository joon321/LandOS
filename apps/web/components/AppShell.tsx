import Link from 'next/link';
import type { PropsWithChildren } from 'react';

import { dashboardSections } from '@/components/navigation';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="wordmark" href="/dashboard">
          <span className="brand-mark">L</span>
          LandOS
        </Link>
        <nav aria-label="Main navigation">
          {dashboardSections.map((section) => (
            <Link href={section.href} key={section.href}>
              {section.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-note">
          <strong>Foundation mode</strong>
          <span>Static data only</span>
        </div>
      </aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
