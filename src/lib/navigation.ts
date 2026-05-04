import type { NavItem } from '@/types';

export const navigationItems: NavItem[] = [
  { label: 'Dashboard',       href: '/dashboard',    icon: 'home',      allowedRoles: ['Admin', 'Manager', 'Staff', 'Client'] },
  { label: 'Clients',         href: '/clients',      icon: 'users',     allowedRoles: ['Admin', 'Manager', 'Staff', 'Client'] },
  { label: 'Reports',         href: '/reports',      icon: 'file-text', allowedRoles: ['Admin', 'Manager', 'Staff', 'Client'] },
  { label: 'Audit Log',       href: '/audit',        icon: 'shield',    allowedRoles: ['Admin'] },
  { label: 'User Management', href: '/users',        icon: 'settings',  allowedRoles: ['Admin'] },
  { label: 'Permissions',     href: '/permissions',  icon: 'lock',      allowedRoles: ['Admin'] },
  { label: 'Settings',        href: '/settings',     icon: 'settings',  allowedRoles: ['Admin'] },
];
