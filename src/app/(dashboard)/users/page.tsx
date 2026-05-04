import { requireRole } from '@/lib/auth/session';
import { getAccessibleUsers } from '@/lib/mock-data';
import Badge from '@/components/ui/Badge';
import { DescopeUserWidget } from '@/components/admin/DescopeWidgets';

export default async function UsersPage() {
  const user = await requireRole(['Admin']);

  const teamUsers = getAccessibleUsers(user);

  return (
    <div className="space-y-8">
      {/* Mock Data Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
        <p className="text-sm text-gray-500 mt-1">
          {teamUsers.length} user{teamUsers.length !== 1 ? 's' : ''} in tenant
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Assigned Clients</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {teamUsers.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900 font-medium">{u.name}</td>
                <td className="px-4 py-3 text-gray-600">{u.email}</td>
                <td className="px-4 py-3">
                  <Badge role={u.role} />
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {u.assignedClientIds.length > 0
                    ? u.assignedClientIds.length
                    : '\u2014'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Descope Live User Management Widget */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          Live IAM Management (Descope)
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Manage users and roles via Descope
        </p>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <DescopeUserWidget />
        </div>
      </div>
    </div>
  );
}
