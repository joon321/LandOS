import { dailyPriorities, reviewItems } from './mock-data';

describe('mobile shell mock data', () => {
  it('includes priorities and review work', () => {
    expect(dailyPriorities.length).toBeGreaterThan(0);
    expect(reviewItems.every((item) => item.status === 'pending')).toBe(true);
  });
});
