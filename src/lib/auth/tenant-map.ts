import { TENANT_IDS } from '@/lib/mock-data/data';

// Replace these with your own Descope tenant IDs from app.descope.com
// See README.md > Descope Console Setup for instructions
const DESCOPE_TENANT_ID_FIRMA = process.env.DESCOPE_TENANT_ID_FIRMA ?? 'YOUR_TENANT_ID_FIRMA';
const DESCOPE_TENANT_ID_FIRMB = process.env.DESCOPE_TENANT_ID_FIRMB ?? 'YOUR_TENANT_ID_FIRMB';

// Descope tenant ID → internal mock tenant ID
const descopeToInternal: Record<string, string> = {
  [DESCOPE_TENANT_ID_FIRMA]: TENANT_IDS.FIRMA,
  [DESCOPE_TENANT_ID_FIRMB]: TENANT_IDS.FIRMB,
};

const internalToDescope: Record<string, string> = {
  [TENANT_IDS.FIRMA]: DESCOPE_TENANT_ID_FIRMA,
  [TENANT_IDS.FIRMB]: DESCOPE_TENANT_ID_FIRMB,
};

export function mapDescopeTenantId(descopeTenantId: string): string | null {
  return descopeToInternal[descopeTenantId] ?? null;
}

export function mapInternalTenantId(internalTenantId: string): string | null {
  return internalToDescope[internalTenantId] ?? null;
}

export const tenantDisplayNames: Record<string, string> = {
  [DESCOPE_TENANT_ID_FIRMA]: 'Shah & Associates',
  [DESCOPE_TENANT_ID_FIRMB]: 'Patel Financial Services',
};
