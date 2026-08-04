export interface TelemetryContext {
  organizationId?: string;
  requestId?: string;
  userId?: string;
}

export interface ObservabilityProvider {
  captureError(error: unknown, context?: TelemetryContext): void;
  captureEvent(
    name: string,
    properties?: Readonly<Record<string, unknown>>,
  ): void;
}
