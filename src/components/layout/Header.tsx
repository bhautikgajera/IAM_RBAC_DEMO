'use client';

import { usePathname } from 'next/navigation';
import { useUser } from '@descope/nextjs-sdk/client';
import { useCurrentRole } from '@/lib/auth/hooks';
import { tenantDisplayNames } from '@/lib/auth/tenant-map';
import { navigationItems } from '@/lib/navigation';
import Badge from '@/components/ui/Badge';
import LogoutButton from '@/components/LogoutButton';

export default function Header() {
  const pathname = usePathname();
  const { role, descopeTenantId, isLoading } = useCurrentRole();
  const { user } = useUser();

  const pageTitle = navigationItems.find((item) =>
    item.href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname.startsWith(item.href)
  )?.label ?? 'Dashboard';
  const tenantName = tenantDisplayNames[descopeTenantId ?? ''] ?? '';
  const userName = user?.name || user?.email || '';

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">{pageTitle}</h1>

      {isLoading ? (
        <div className="text-sm text-gray-400">Loading...</div>
      ) : role ? (
        <div className="flex items-center gap-4">
          {tenantName && (
            <span className="text-sm text-gray-500">{tenantName}</span>
          )}
          <span className="text-sm font-medium text-gray-700">{userName}</span>
          <Badge role={role} />
          <LogoutButton />
        </div>
      ) : null}
    </header>
  );
}
