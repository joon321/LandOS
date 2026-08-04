import type { OrganizationContext } from '@landos/domain';

export interface TransactionContext {
  actor: OrganizationContext;
  auditReason: string;
}

export interface DatabaseTransaction {
  run<T>(context: TransactionContext, operation: () => Promise<T>): Promise<T>;
}
