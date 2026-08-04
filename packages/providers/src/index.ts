import type { OrganizationId } from '@landos/schemas';

export interface StoredObject {
  contentType: string;
  key: string;
  organizationId: OrganizationId;
  size: number;
}

export interface StorageProvider {
  createUploadUrl(object: StoredObject): Promise<URL>;
  createViewUrl(object: StoredObject): Promise<URL>;
}

export interface NotificationMessage {
  body: string;
  recipient: string;
  subject?: string;
}

export interface NotificationProvider {
  send(message: NotificationMessage): Promise<{ externalId: string }>;
}
