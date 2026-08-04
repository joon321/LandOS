import { z } from 'zod';

export const entityIdSchema = z.string().min(1).brand<'EntityId'>();
export const organizationIdSchema = z.string().min(1).brand<'OrganizationId'>();

export const reviewStatusSchema = z.enum([
  'pending',
  'approved',
  'edited',
  'rejected',
  'deferred',
]);

export const ingestionStatusSchema = z.enum([
  'received',
  'processing',
  'extracted',
  'needs_review',
  'approved',
  'rejected',
  'failed',
]);

export type EntityId = z.infer<typeof entityIdSchema>;
export type IngestionStatus = z.infer<typeof ingestionStatusSchema>;
export type OrganizationId = z.infer<typeof organizationIdSchema>;
export type ReviewStatus = z.infer<typeof reviewStatusSchema>;
