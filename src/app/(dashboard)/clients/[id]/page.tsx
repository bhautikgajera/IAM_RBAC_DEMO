import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import {
  getClientById,
  canUserViewClient,
  getAccessibleReports,
} from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';
import AccessDenied from '@/components/AccessDenied';

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) redirect('/sign-in');

  const client = getClientById(id);
  if (!client) {
    return (
      <AccessDenied
        title="Client Not Found"
        message="The client you are looking for does not exist."
        backHref="/clients"
        backLabel="Back to Clients"
      />
    );
  }

  if (!canUserViewClient(user, id)) {
    return (
      <AccessDenied
        message="You do not have permission to view this client."
        backHref="/clients"
        backLabel="Back to Clients"
      />
    );
  }

  const clientReports = getAccessibleReports(user).filter(
    (r) => r.clientId === id
  );

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/clients"
        className="text-sm text-gray-500 hover:text-gray-700"
      >
        &larr; Back to Clients
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
        <p className="text-sm text-gray-500 mt-1">{client.industry}</p>
      </div>

      {/* Details card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-gray-500">Email</dt>
            <dd className="text-gray-900 mt-1">{client.email}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Industry</dt>
            <dd className="text-gray-900 mt-1">{client.industry}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Created</dt>
            <dd className="text-gray-900 mt-1">{formatDate(client.createdAt)}</dd>
          </div>
        </dl>
      </div>

      {/* Associated Reports */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Reports ({clientReports.length})
        </h2>
        {clientReports.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clientReports.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/reports/${r.id}`}
                        className="text-gray-900 font-medium hover:underline"
                      >
                        {r.title}
                      </Link>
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
        ) : (
          <p className="text-sm text-gray-500">No reports for this client.</p>
        )}
      </div>
    </div>
  );
}
