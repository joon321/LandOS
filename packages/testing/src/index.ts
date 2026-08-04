export const createTestId = (label: string): string =>
  `test-${label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;
