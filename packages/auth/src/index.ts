import type { EntityId, OrganizationId } from '@landos/schemas';

export type OrganizationRole = 'administrator' | 'member' | 'owner';

export interface AuthenticatedActor {
  organizationId: OrganizationId;
  role: OrganizationRole;
  userId: EntityId;
}

export interface AuthProvider {
  getActor(accessToken: string): Promise<AuthenticatedActor | null>;
}
