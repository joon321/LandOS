import { describe, expect, it } from 'vitest';

import { reviewStatusSchema } from './index';

describe('reviewStatusSchema', () => {
  it('accepts the documented review states', () => {
    expect(reviewStatusSchema.parse('pending')).toBe('pending');
    expect(reviewStatusSchema.safeParse('unknown').success).toBe(false);
  });
});
