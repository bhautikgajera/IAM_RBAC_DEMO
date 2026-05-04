'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCurrentRole } from '@/lib/auth/hooks';
import { tenantDisplayNames } from '@/lib/auth/tenant-map';
import { navigationItems } from '@/lib/navigation';

const iconMap: Record<string, string> = {
  home: '🏠',
  users: '👥',
  'file-text': '📄',
  shield: '🛡️',
  settings: '⚙️',
  lock: '🔐',
};

export default function Sidebar() {
  const { role, descopeTenantId, isLoading } = useCurrentRole();
  const pathname = usePathname();

  const tenantName = tenantDisplayNames[descopeTenantId ?? ''] ?? '';
  const filteredItems = role
    ? navigationItems.filter((item) => item.allowedRoles.includes(role))
    : [];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <div className="mb-8">
        <div className="text-xl font-bold">AccountingIAM</div>
        {tenantName && (
          <div className="text-xs text-gray-400 mt-1">{tenantName}</div>
        )}
      </div>
      <nav className="space-y-1">
        {isLoading ? (
          <>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-10 bg-gray-800 rounded animate-pulse"
              />
            ))}
          </>
        ) : (
          filteredItems.map((item) => {
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <span>{iconMap[item.icon ?? ''] ?? '📁'}</span>
                <span>{item.label}</span>
              </Link>
            );
          })
        )}
      </nav>
    </aside>
  );
}
