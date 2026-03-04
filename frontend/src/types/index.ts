export type AccountStatus = 'INITIALIZING' | 'QR_READY' | 'AUTHENTICATED' | 'DISCONNECTED';

export interface AccountResponse {
  id: string;
  status: AccountStatus;
  qrCode: string | null;
  error: string | null;
}
