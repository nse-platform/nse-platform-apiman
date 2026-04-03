import { PortalConfig } from '../types/config';

export interface ApiSummary {
  id: string;
  name: string;
  description?: string;
}

export class ApimanClient {
  constructor(private readonly config: PortalConfig) {}

  async listApis(): Promise<ApiSummary[]> {
    const response = await fetch(`${this.config.endpoint}/organizations/system/apis`, {
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch API catalog (HTTP ${response.status})`);
    }

    return (await response.json()) as ApiSummary[];
  }
}
