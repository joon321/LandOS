import type { DailyPriority, ReviewItemSummary } from '@landos/domain';
import { entityIdSchema } from '@landos/schemas';

export const dailyPriorities = [
  {
    id: entityIdSchema.parse('priority-1'),
    label: 'Review Oak Street repair',
    priority: 'high',
  },
  {
    id: entityIdSchema.parse('priority-2'),
    label: 'Confirm August rent exceptions',
    priority: 'medium',
  },
] as const satisfies readonly DailyPriority[];

export const reviewItems = [
  {
    confidence: 0.94,
    id: entityIdSchema.parse('review-1'),
    sourceLabel: 'Receipt photo',
    status: 'pending',
    title: '$184.20 plumbing supplies',
  },
  {
    confidence: 0.82,
    id: entityIdSchema.parse('review-2'),
    sourceLabel: 'Lease PDF',
    status: 'pending',
    title: 'Renewal for Unit 3B',
  },
] as const satisfies readonly ReviewItemSummary[];

export const properties = [
  { id: 'property-1', name: '124 Oak Street', units: 4 },
  { id: 'property-2', name: '88 Cedar Avenue', units: 2 },
] as const;
