import { session } from '@descope/nextjs-sdk/server';
import { redirect } from 'next/navigation';
import type { Role, Permission, User } from '@/types';
import { getMockUserByRole } from '@/lib/mock-data';
import { hasPermission } from './rbac';
import { mapDescopeTenantId } from './tenant-map';

const VALID_ROLES: Role[] = ['Admin', 'Manager', 'Staff', 'Client'];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DescopeSession = { jwt: string; token: Record<string, any> } | null;

export async function getSession(): Promise<DescopeSession> {
  const s = await session();
  if (!s?.jwt || !s?.token) return null;
  return s as DescopeSession;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractRoleFromToken(token: Record<string, any>): Role | null {
  // C2 Fix: handle dct undefined — fallback to first tenant key
  const tenantId = token.dct || Object.keys(token.tenants ?? {})[0];
  if (!tenantId) return null;

  const roleStr = token.tenants?.[tenantId]?.roles?.[0];
  if (!roleStr) return null;

  // R2-#2 Fix: validate role string against known roles
  const matched = VALID_ROLES.find(
    (r) => r.toLowerCase() === String(roleStr).toLowerCase()
  );
  return matched ?? null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractDescopeTenantId(token: Record<string, any>): string | null {
  return token.dct || Object.keys(token.tenants ?? {})[0] || null;
}

export async function getCurrentUser(): Promise<User | null> {
  const s = await getSession();
  if (!s) return null;

  const role = extractRoleFromToken(s.token);
  const descopeTenantId = extractDescopeTenantId(s.token);
  if (!role || !descopeTenantId) return null;

  const internalTenantId = mapDescopeTenantId(descopeTenantId);
  if (!internalTenantId) return null;

  try {
    return getMockUserByRole(role, internalTenantId);
  } catch {
    return null;
  }
}

/**
 * Server component guard — redirects if unauthorized.
 * WARNING: This function calls redirect() which throws NEXT_REDIRECT.
 * Do NOT wrap calls to this function in try-catch.
 */
export async function requireRole(allowedRoles: Role[]): Promise<User> {
  const s = await getSession();
  if (!s) redirect('/sign-in');

  const role = extractRoleFromToken(s.token);
  const descopeTenantId = extractDescopeTenantId(s.token);
  if (!role || !descopeTenantId) redirect('/sign-in');

  if (!allowedRoles.includes(role)) redirect('/unauthorized');

  const internalTenantId = mapDescopeTenantId(descopeTenantId);
  if (!internalTenantId) redirect('/unauthorized');

  try {
    return getMockUserByRole(role, internalTenantId);
  } catch {
    redirect('/unauthorized');
  }
}

/**
 * Permission-level guard — redirects if user lacks permission.
 * WARNING: This function calls redirect() which throws NEXT_REDIRECT.
 * Do NOT wrap calls to this function in try-catch.
 */
export async function requirePermission(permission: Permission): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect('/sign-in');
  if (!hasPermission(user.role, permission)) redirect('/unauthorized');
  return user;
}
