import JSON5 from 'json5';
import { PortalConfig } from '../types/config';

const FALLBACK_CONFIG_PATH = '/assets/config.json5';
const LOCAL_CONFIG_PATH = '/assets/local-config.json5';

async function fetchConfig(path: string): Promise<PortalConfig> {
  const response = await fetch(path, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Failed to load ${path} (HTTP ${response.status})`);
  }

  const raw = await response.text();
  return JSON5.parse(raw) as PortalConfig;
}

export async function loadPortalConfig(): Promise<PortalConfig> {
  try {
    return await fetchConfig(LOCAL_CONFIG_PATH);
  } catch {
    return fetchConfig(FALLBACK_CONFIG_PATH);
  }
}
