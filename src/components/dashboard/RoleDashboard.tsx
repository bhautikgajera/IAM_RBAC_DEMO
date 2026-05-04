import type { User } from '@/types';
import {
  getAccessibleClients,
  getAccessibleReports,
  getClientById,
} from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';
import StatsCard from './StatsCard';

interface RoleDashboardProps {
  user: User;
}

export default function RoleDashboard({ user }: RoleDashboardProps) {
  const clients = getAccessibleClients(user);
  const reports = getAccessibleReports(user);

  if (user.role === 'Manager') return <ManagerView clients={clients} reports={reports} />;
  if (user.role === 'Staff') return <StaffView clients={clients} reports={reports} />;
  return <ClientView user={user} reports={reports} />;
}

// =============================================================================
// Manager View
// =============================================================================

import type { Client, Report } from '@/types';

function ManagerView({ clients, reports }: { clients: Client[]; reports: Report[] }) {
  const draftCount = reports.filter((r) => r.status === 'draft').length;
  const finalCount = reports.filter((r) => r.status === 'final').length;

  const recentReports = [...reports]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Clients" value={clients.length} />
        <StatsCard label="Total Reports" value={reports.length} />
        <StatsCard label="Draft Reports" value={draftCount} />
        <StatsCard label="Final Reports" value={finalCount} />
      </div>

      {/* Client Overview */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Overview</h3>
        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {clients.map((c) => (
            <div key={c.id} className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-900">{c.name}</span>
              <span className="text-sm text-gray-500">{c.industry}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Reports */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
          <button
            disabled
            title="Mock — not implemented"
            className="px-3 py-1.5 text-sm font-medium rounded-md bg-gray-100 text-gray-400 cursor-not-allowed"
          >
            Generate Report
          </button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Type</th>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// =============================================================================
// Staff View
// =============================================================================

function StaffView({ clients, reports }: { clients: Client[]; reports: Report[] }) {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatsCard label="Assigned Clients" value={clients.length} />
        <StatsCard label="My Reports" value={reports.length} />
      </div>

      {/* Assigned Clients */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Clients</h3>
        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          {clients.map((c) => (
            <div key={c.id} className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-900">{c.name}</span>
              <span className="text-sm text-gray-500">{c.industry}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reports */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reports</h3>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.map((r) => (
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// =============================================================================
// Client View
// =============================================================================

function ClientView({ user, reports }: { user: User; reports: Report[] }) {
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatsCard label="My Reports" value={reports.length} />
      </div>

      {/* Welcome */}
      <p className="text-gray-600">
        Welcome, {user.name}. Here are your reports.
      </p>

      {/* Reports */}
      <section>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Reports</h3>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 text-gray-900">{r.title}</td>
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
                  <td className="px-4 py-3 text-gray-400">{formatDate(r.createdAt)}</td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(r.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
