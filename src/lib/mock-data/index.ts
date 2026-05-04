import type { Role, User, Client, Report, AuditLog } from '@/types';
import { users, tenants, clients, reports, auditLogs, TENANT_IDS } from './data';
import { hasPermission, canAccessResource } from '@/lib/auth/rbac';

// =============================================================================
// Re-exports (raw data access)
// =============================================================================

export { users, tenants, clients, reports, auditLogs, TENANT_IDS } from './data';

// =============================================================================
// Lookup Functions (no RBAC — internal use)
// =============================================================================

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getTenantById(id: string) {
  return tenants.find((t) => t.id === id);
}

export function getClientById(id: string): Client | undefined {
  return clients.find((c) => c.id === id);
}

export function getReportById(id: string): Report | undefined {
  return reports.find((r) => r.id === id);
}

// =============================================================================
// RBAC-Filtered Query Functions (primary API for Phase 4-5 pages)
// =============================================================================

export function getAccessibleClients(user: User): Client[] {
  if (hasPermission(user.role, 'client:view-all')) {
    return clients.filter((c) => c.tenantId === user.tenantId);
  }
  if (hasPermission(user.role, 'client:view-assigned') || hasPermission(user.role, 'client:view-own')) {
    return clients.filter(
      (c) => c.tenantId === user.tenantId && user.assignedClientIds.includes(c.id)
    );
  }
  return [];
}

export function getAccessibleReports(user: User): Report[] {
  if (hasPermission(user.role, 'report:view-all')) {
    return reports.filter((r) => r.tenantId === user.tenantId);
  }
  if (hasPermission(user.role, 'report:view-assigned') || hasPermission(user.role, 'report:view-own')) {
    return reports.filter(
      (r) => r.tenantId === user.tenantId && user.assignedClientIds.includes(r.clientId)
    );
  }
  return [];
}

export function getAccessibleAuditLogs(user: User): AuditLog[] {
  if (!hasPermission(user.role, 'audit:view')) return [];
  return auditLogs.filter((a) => a.tenantId === user.tenantId);
}

export function getAccessibleUsers(user: User): User[] {
  if (!hasPermission(user.role, 'user:manage')) return [];
  return users.filter((u) => u.tenantId === user.tenantId);
}

// =============================================================================
// Single-Resource Access Checks (for detail pages)
// =============================================================================

export function canUserViewClient(user: User, clientId: string): boolean {
  return canAccessResource(user, 'client', clientId);
}

export function canUserViewReport(user: User, reportId: string): boolean {
  return canAccessResource(user, 'report', reportId);
}

// =============================================================================
// Testing Helper (Phase 3 integration seam)
// =============================================================================

export function getMockUserByRole(role: Role, tenantId?: string): User {
  const tid = tenantId ?? TENANT_IDS.FIRMA;
  const found = users.find((u) => u.role === role && u.tenantId === tid);
  if (!found) {
    throw new Error(`No mock user found for role=${role}, tenantId=${tid}`);
  }
  return found;
}
