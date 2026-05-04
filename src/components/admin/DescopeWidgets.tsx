'use client';

import { UserManagement, AuditManagement } from '@descope/nextjs-sdk';
import { useCurrentRole } from '@/lib/auth/hooks';
import { Component, type ReactNode } from 'react';

class WidgetErrorBoundary extends Component<
  { fallbackMessage: string; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallbackMessage: string; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="font-medium">Widget unavailable</p>
          <p className="mt-1 text-amber-600">{this.props.fallbackMessage}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const SETUP_HINT = 'Ensure the current user has "Tenant Admin" role in the Descope console.';

export function DescopeUserWidget() {
  const { descopeTenantId } = useCurrentRole();
  if (!descopeTenantId) {
    return <p className="text-sm text-gray-500">Unable to determine tenant. Please sign in again.</p>;
  }
  return (
    <WidgetErrorBoundary fallbackMessage={`Could not load User Management widget. ${SETUP_HINT}`}>
      <UserManagement tenant={descopeTenantId} widgetId="user-management-widget" />
    </WidgetErrorBoundary>
  );
}

export function DescopeAuditWidget() {
  const { descopeTenantId } = useCurrentRole();
  if (!descopeTenantId) {
    return <p className="text-sm text-gray-500">Unable to determine tenant. Please sign in again.</p>;
  }
  return (
    <WidgetErrorBoundary fallbackMessage={`Could not load Audit widget. ${SETUP_HINT}`}>
      <AuditManagement tenant={descopeTenantId} widgetId="audit-management-widget" />
    </WidgetErrorBoundary>
  );
}
