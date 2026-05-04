import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import {
  getReportById,
  canUserViewReport,
  getClientById,
  getUserById,
} from '@/lib/mock-data';
import { formatDate } from '@/lib/utils/format';
import AccessDenied from '@/components/AccessDenied';

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) redirect('/sign-in');

  const report = getReportById(id);
  if (!report) {
    return (
      <AccessDenied
        title="Report Not Found"
        message="The report you are looking for does not exist."
        backHref="/reports"
        backLabel="Back to Reports"
      />
    );
  }

  if (!canUserViewReport(user, id)) {
    return (
      <AccessDenied
        message="You do not have permission to view this report."
        backHref="/reports"
        backLabel="Back to Reports"
      />
    );
  }

  const client = getClientById(report.clientId);
  const creator = getUserById(report.createdBy);

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/reports"
        className="text-sm text-gray-500 hover:text-gray-700"
      >
        &larr; Back to Reports
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-900">{report.title}</h1>
        <span
          className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
            report.status === 'final'
              ? 'bg-green-100 text-green-800'
              : report.status === 'draft'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
          }`}
        >
          {report.status}
        </span>
      </div>

      {/* Metadata grid */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-gray-500">Type</dt>
            <dd className="text-gray-900 mt-1 capitalize">{report.type}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Status</dt>
            <dd className="text-gray-900 mt-1 capitalize">{report.status}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Client</dt>
            <dd className="mt-1">
              {client ? (
                <Link
                  href={`/clients/${client.id}`}
                  className="text-gray-900 hover:underline"
                >
                  {client.name}
                </Link>
              ) : (
                <span className="text-gray-400">Unknown</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Created By</dt>
            <dd className="text-gray-900 mt-1">
              {creator?.name ?? 'Unknown'}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Created</dt>
            <dd className="text-gray-900 mt-1">
              {formatDate(report.createdAt)}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Last Updated</dt>
            <dd className="text-gray-900 mt-1">
              {formatDate(report.updatedAt)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Report Content Placeholder */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Report Content
        </h2>
        <p className="text-sm text-gray-500">
          This is a mock report. In a production application, the full report
          content would be displayed here.
        </p>
      </div>
    </div>
  );
}
