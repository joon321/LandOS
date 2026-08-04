export const designTokens = {
  color: {
    background: '#FFFFFF',
    border: '#E9E7F2',
    muted: '#6B6878',
    primary: '#6C4CF1',
    surface: '#F7F6FB',
    text: '#17151F',
  },
  radius: {
    card: 16,
    control: 12,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    body: 'Inter',
    system: 'SF Pro',
  },
} as const;

export type DesignTokens = typeof designTokens;
