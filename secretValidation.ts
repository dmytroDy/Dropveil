export interface SecretPayload {
  title: string;
  content: string;
  ttlMinutes: number;
  accessCode?: string;
}
