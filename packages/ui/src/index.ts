export { designTokens } from '@landos/config';

export const formatConfidence = (confidence: number): string =>
  `${Math.round(confidence * 100)}%`;
