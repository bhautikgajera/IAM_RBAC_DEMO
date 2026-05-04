import type { Role, Permission, ResourceType, RolePermissionMap, User } from '@/types';
import { clients, reports, auditLogs, users } from '@/lib/mock-data/data';

// =============================================================================
// Role → Permission Map (hierarchical: higher roles include lower permissions)
// =============================================================================

export const rolePermissions = {
  Admin: [
    'user:manage',
    'role:assign',
    'settings:manage',
    'client:view-all',
    'client:view-assigned',
    'client:view-own',
    'report:generate',
    'report:view-all',
    'report:view-assigned',
    'report:view-own',
    'audit:view',
  ],
  Manager: [
    'client:view-all',
    'client:view-assigned',
    'client:view-own',
    'report:generate',
    'report:view-all',
    'report:view-assigned',
    'report:view-own',
  ],
  Staff: [
    'client:view-assigned',
    'client:view-own',
    'report:view-assigned',
    'report:view-own',
  ],
  Client: [
    'client:view-own',
    'report:view-own',
  ],
} as const satisfies RolePermissionMap;

// =============================================================================
// Permission Check
// =============================================================================

export function hasPermission(role: Role, permission: Permission): boolean {
  return (rolePermissions[role] as readonly Permission[]).includes(permission);
}

// =============================================================================
// Resource-Level Access Check
// =============================================================================

export function canAccessResource(
  user: User,
  resourceType: ResourceType,
  resourceId: string
): boolean {
  const { role, tenantId } = user;

  switch (resourceType) {
    case 'client': {
      const client = clients.find((c) => c.id === resourceId);
      if (!client || client.tenantId !== tenantId) return false;

      if (hasPermission(role, 'client:view-all')) return true;
      if (hasPermission(role, 'client:view-assigned'))
        return user.assignedClientIds.includes(resourceId);
      if (hasPermission(role, 'client:view-own'))
        return user.assignedClientIds.includes(resourceId);
      return false;
    }

    case 'report': {
      const report = reports.find((r) => r.id === resourceId);
      if (!report || report.tenantId !== tenantId) return false;

      if (hasPermission(role, 'report:view-all')) return true;
      if (hasPermission(role, 'report:view-assigned'))
        return user.assignedClientIds.includes(report.clientId);
      if (hasPermission(role, 'report:view-own'))
        return user.assignedClientIds.includes(report.clientId);
      return false;
    }

    case 'audit-log': {
      const log = auditLogs.find((a) => a.id === resourceId);
      if (!log || log.tenantId !== tenantId) return false;
      return hasPermission(role, 'audit:view');
    }

    case 'user': {
      const targetUser = users.find((u) => u.id === resourceId);
      if (!targetUser || targetUser.tenantId !== tenantId) return false;
      return hasPermission(role, 'user:manage');
    }

    default:
      return false;
  }
}
