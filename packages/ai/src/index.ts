import type { OrganizationId } from '@landos/schemas';

export interface AiMessage {
  content: string;
  role: 'assistant' | 'system' | 'user';
}

export interface AiRequest {
  messages: readonly AiMessage[];
  organizationId: OrganizationId;
}

export interface AiResponse {
  content: string;
  model: string;
}

export interface AiProvider {
  complete(request: AiRequest): Promise<AiResponse>;
}
