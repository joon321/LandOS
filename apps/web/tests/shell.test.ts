import { describe, expect, it } from 'vitest';

import { dashboardSections } from '../components/navigation';

describe('web application shell', () => {
  it('exposes the required administration sections', () => {
    expect(dashboardSections.map((section) => section.label)).toEqual([
      'Dashboard',
      'Properties',
      'Maintenance',
      'Review queue',
      'Organization',
    ]);
  });
});
