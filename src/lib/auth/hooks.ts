'use client';

import { useSession, useUser } from '@descope/nextjs-sdk/client';
import type { Role } from '@/types';

const VALID_ROLES: Role[] = ['Admin', 'Manager', 'Staff', 'Client'];

export function useCurrentRole(): { role: Role | null; descopeTenantId: string | null; isLoading: boolean } {
  const { isAuthenticated, isSessionLoading } = useSession();
  const { user, isUserLoading } = useUser();

  if (isSessionLoading || isUserLoading) {
    return { role: null, descopeTenantId: null, isLoading: true };
  }

  if (!isAuthenticated || !user) {
    return { role: null, descopeTenantId: null, isLoading: false };
  }

  // Extract role and tenant ID from user's tenant data
  const tenantIds = Object.keys(user.customAttributes?.tenants ?? {});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userTenants = (user as any).userTenants as Array<{ tenantId?: string; roleNames?: string[] }> | undefined;

  let roleStr: string | undefined;
  let descopeTenantId: string | null = null;

  if (userTenants && Array.isArray(userTenants) && userTenants.length > 0) {
    roleStr = userTenants[0]?.roleNames?.[0];
    descopeTenantId = userTenants[0]?.tenantId ?? null;
  } else if (tenantIds.length > 0) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    roleStr = (user.customAttributes as any)?.tenants?.[tenantIds[0]]?.roles?.[0] as string | undefined;
    descopeTenantId = tenantIds[0];
  }

  if (!roleStr) return { role: null, descopeTenantId, isLoading: false };

  const matched = VALID_ROLES.find(
    (r) => r.toLowerCase() === roleStr!.toLowerCase()
  );
  return { role: matched ?? null, descopeTenantId, isLoading: false };
}

export function useAuth() {
  const { isAuthenticated, isSessionLoading } = useSession();
  return { isAuthenticated, isLoading: isSessionLoading };
}
