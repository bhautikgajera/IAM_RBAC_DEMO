// =============================================================================
// Role & Permission Types
// =============================================================================

export type Role = 'Admin' | 'Manager' | 'Staff' | 'Client';

export type Permission =
  // User & System management
  | 'user:manage'
  | 'role:assign'
  | 'settings:manage'
  // Client data access
  | 'client:view-all'
  | 'client:view-assigned'
  | 'client:view-own'
  // Report access
  | 'report:generate'
  | 'report:view-all'
  | 'report:view-assigned'
  | 'report:view-own'
  // Audit
  | 'audit:view';

export type ResourceType = 'client' | 'report' | 'audit-log' | 'user';

export type RolePermissionMap = Record<Role, Permission[]>;

// =============================================================================
// Domain Types
// =============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  tenantId: string;
  assignedClientIds: string[]; // Staff-to-Client mapping; empty for non-Staff
}

export interface Tenant {
  id: string;
  name: string;
  description: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  tenantId: string;
  industry: string;
  createdAt: string;
}

export interface Report {
  id: string;
  title: string;
  clientId: string;
  tenantId: string;
  createdBy: string; // userId of creator
  status: 'draft' | 'final' | 'archived';
  type: 'financial' | 'tax' | 'audit' | 'quarterly';
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: 'view' | 'create' | 'update' | 'delete' | 'login' | 'logout';
  resourceType: 'user' | 'client' | 'report' | 'settings' | 'auth';
  resourceId: string;
  description: string;
  timestamp: string;
  tenantId: string;
}

// =============================================================================
// Descope JWT Types (All Tenants format)
// =============================================================================

export interface DescopeTokenClaims {
  sub: string;    // Descope user ID
  email: string;
  name: string;
  dct: string;    // Default Current Tenant ID
  tenants: {
    [tenantId: string]: {
      roles: string[];
      permissions: string[];
    };
  };
  amr: string[];  // Authentication Methods Reference (MFA detection)
  iss: string;    // Issuer
  iat: number;    // Issued at (unix timestamp)
  exp: number;    // Expiration (unix timestamp)
}

// =============================================================================
// Navigation & UI Types
// =============================================================================

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  allowedRoles: Role[];
}
