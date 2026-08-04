import type { EntityId, OrganizationId, ReviewStatus } from '@landos/schemas';

export interface OrganizationContext {
  organizationId: OrganizationId;
  userId: EntityId;
}

export interface ReviewItemSummary {
  confidence: number;
  id: EntityId;
  sourceLabel: string;
  status: ReviewStatus;
  title: string;
}

export interface DailyPriority {
  id: EntityId;
  label: string;
  priority: 'low' | 'medium' | 'high';
}
