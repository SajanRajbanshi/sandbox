export interface SandboxMessage {
  type: 'UPDATE_CODE' | 'ping' | 'pong';
  payload?: any;
}

export interface UpdateCodePayload {
  code: string;
}
