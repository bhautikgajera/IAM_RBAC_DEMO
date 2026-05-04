import { requireRole } from '@/lib/auth/session';
import { getAccessibleAuditLogs } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';
import { DescopeAuditWidget } from '@/components/admin/DescopeWidgets';

const actionStyles: Record<string, string> = {
  login: 'bg-blue-100 text-blue-800',
  logout: 'bg-blue-100 text-blue-800',
  view: 'bg-gray-100 text-gray-800',
  create: 'bg-green-100 text-green-800',
  update: 'bg-yellow-100 text-yellow-800',
  delete: 'bg-red-100 text-red-800',
};

export default async function AuditPage() {
  const user = await requireRole(['Admin']);

  const logs = [...getAccessibleAuditLogs(user)].sort((a, b) =>
    b.timestamp.localeCompare(a.timestamp)
  );

  return (
    <div className="space-y-8">
      {/* Mock Data Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
        <p className="text-sm text-gray-500 mt-1">
          {logs.length} event{logs.length !== 1 ? 's' : ''} recorded
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">Timestamp</th>
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Action</th>
              <th className="px-4 py-3 font-medium">Resource</th>
              <th className="px-4 py-3 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                  {formatDate(log.timestamp)}
                </td>
                <td className="px-4 py-3 text-gray-900">{log.userName}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      actionStyles[log.action] ?? 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {log.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{log.resourceType}</td>
                <td className="px-4 py-3 text-gray-600">{log.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Descope Live Audit Widget */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          Live IAM Audit (Descope)
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Real-time authentication events from Descope
        </p>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <DescopeAuditWidget />
        </div>
      </div>
    </div>
  );
}
