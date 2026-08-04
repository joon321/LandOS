import type { IngestionStatus, OrganizationId } from '@landos/schemas';

export type IngestionSourceType =
  | 'bank_statement'
  | 'csv'
  | 'general_document'
  | 'invoice'
  | 'lease'
  | 'receipt'
  | 'tenant_upload';

export interface IngestionSource {
  id: string;
  organizationId: OrganizationId;
  status: IngestionStatus;
  type: IngestionSourceType;
}

export interface ExtractionResult<TPayload> {
  confidence: number;
  payload: TPayload;
  processorVersion: string;
  sourceReferences: readonly string[];
}

export interface ExtractionProvider {
  extract<TPayload>(
    source: IngestionSource,
  ): Promise<ExtractionResult<TPayload>>;
}
