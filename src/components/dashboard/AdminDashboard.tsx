import Link from 'next/link';
import type { User } from '@/types';
import {
  getAccessibleClients,
  getAccessibleReports,
  getAccessibleUsers,
  getAccessibleAuditLogs,
  getClientById,
} from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';
import StatsCard from './StatsCard';

interface AdminDashboardProps {
  user: User;
}

const quickActions = [
  { label: 'User Management', href: '/users', description: 'Manage team members and roles' },
  { label: 'Audit Log', href: '/audit', description: 'View system activity' },
  { label: 'Permission Matrix', href: '/permissions', description: 'Review role permissions' },
];

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const clients = getAccessibleClients(user);
  const reports = getAccessibleReports(user);
  const users = getAccessibleUsers(user);
  const auditLogs = getAccessibleAuditLogs(user);

  const recentReports = [...reports]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  const recentAudit = [...auditLogs]
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Clients" value={clients.length} />
        <StatsCard label="Total Reports" value={reports.length} />
        <StatsCard label="Total Users" value={users.length} />
        <StatsCard label="Audit Entries" value={auditLogs.length} />
      </div>

      {/* Quick Actions */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="block bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-400 transition-colors"
            >
              <p className="font-medium text-gray-900">{action.label}</p>
              <p className="text-sm text-gray-500 mt-1">{action.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Reports */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h3>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentReports.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 text-gray-900">{r.title}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {getClientById(r.clientId)?.name ?? 'Unknown'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      r.status === 'final' ? 'bg-green-100 text-green-800' :
                      r.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{r.type}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(r.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Audit Activity */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Audit Activity</h3>
        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {recentAudit.map((entry) => (
            <div key={entry.id} className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{entry.userName}</p>
                <p className="text-sm text-gray-500">
                  {entry.action} &middot; {entry.description}
                </p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap">{formatDate(entry.timestamp)}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
