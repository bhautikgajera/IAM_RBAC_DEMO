import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { hasPermission } from '@/lib/auth/rbac';
import { getAccessibleReports, getClientById } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';

export default async function ReportsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/sign-in');

  const reports = [...getAccessibleReports(user)].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
  const canGenerate = hasPermission(user.role, 'report:generate');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-1">
            {reports.length} report{reports.length !== 1 ? 's' : ''} accessible
          </p>
        </div>
        {canGenerate && (
          <button
            disabled
            title="Mock — not implemented"
            className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm opacity-50 cursor-not-allowed"
          >
            Generate Report
          </button>
        )}
      </div>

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
            {reports.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/reports/${r.id}`}
                    className="text-gray-900 font-medium hover:underline"
                  >
                    {r.title}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {getClientById(r.clientId)?.name ?? 'Unknown'}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      r.status === 'final'
                        ? 'bg-green-100 text-green-800'
                        : r.status === 'draft'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{r.type}</td>
                <td className="px-4 py-3 text-gray-400">
                  {formatDate(r.updatedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
