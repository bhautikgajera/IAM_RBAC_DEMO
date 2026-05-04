import { requireRole } from '@/lib/auth/session';
import { rolePermissions } from '@/lib/auth/rbac';
import type { Role, Permission } from '@/types';

const allRoles: Role[] = ['Admin', 'Manager', 'Staff', 'Client'];

const allPermissions: { key: Permission; label: string }[] = [
  { key: 'user:manage', label: 'User Management' },
  { key: 'role:assign', label: 'Role Assignment' },
  { key: 'settings:manage', label: 'Settings Management' },
  { key: 'client:view-all', label: 'View All Clients' },
  { key: 'client:view-assigned', label: 'View Assigned Clients' },
  { key: 'client:view-own', label: 'View Own Clients' },
  { key: 'report:generate', label: 'Generate Reports' },
  { key: 'report:view-all', label: 'View All Reports' },
  { key: 'report:view-assigned', label: 'View Assigned Reports' },
  { key: 'report:view-own', label: 'View Own Reports' },
  { key: 'audit:view', label: 'View Audit Log' },
];

export default async function PermissionsPage() {
  await requireRole(['Admin']);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Permission Matrix</h2>
      <p className="text-gray-500 mb-6">Role-based access control overview for all system permissions.</p>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-700 sticky left-0 bg-gray-50">
                Permission
              </th>
              {allRoles.map((role) => (
                <th key={role} className="px-4 py-3 text-center font-medium text-gray-700">
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {allPermissions.map((perm, i) => (
              <tr key={perm.key} className={i % 2 === 1 ? 'bg-gray-50/50' : ''}>
                <td className="px-4 py-3 font-medium text-gray-900">{perm.label}</td>
                {allRoles.map((role) => {
                  const has = (rolePermissions[role] as readonly Permission[]).includes(perm.key);
                  return (
                    <td key={role} className="px-4 py-3 text-center">
                      {has ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-green-50 text-green-700 font-bold">
                          ✓
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-50 text-red-400">
                          ✗
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
