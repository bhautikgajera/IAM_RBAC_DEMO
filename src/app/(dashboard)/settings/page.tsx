import Link from 'next/link';
import { requireRole } from '@/lib/auth/session';
import { getTenantById } from '@/lib/mock-data';

export default async function SettingsPage() {
  const user = await requireRole(['Admin']);

  const tenant = getTenantById(user.tenantId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Tenant configuration and security settings
        </p>
      </div>

      {/* Tenant Information */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Tenant Information
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-gray-500">Firm Name</dt>
            <dd className="text-gray-900 mt-1">
              {tenant?.name ?? 'Unknown'}
            </dd>
          </div>
          <div>
            <dt className="text-gray-500">Tenant ID</dt>
            <dd className="text-gray-900 mt-1 font-mono text-xs">
              {user.tenantId}
            </dd>
          </div>
        </dl>
      </div>

      {/* Security */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Security</h2>
        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-900 font-medium">
                Multi-Factor Authentication
              </p>
              <p className="text-gray-500 mt-0.5">
                Enroll TOTP authenticator app for additional security
              </p>
            </div>
            <Link
              href="/settings/mfa"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800"
            >
              MFA Setup
            </Link>
          </div>
          <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
            <div>
              <p className="text-gray-900 font-medium">Session Timeout</p>
              <p className="text-gray-500 mt-0.5">
                Sessions expire after inactivity
              </p>
            </div>
            <span className="text-gray-600 font-medium">2 hours</span>
          </div>
        </div>
      </div>

      {/* Access Control */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Access Control
        </h2>
        <div className="flex items-center justify-between text-sm">
          <div>
            <p className="text-gray-900 font-medium">Permission Matrix</p>
            <p className="text-gray-500 mt-0.5">
              View role-to-permission mapping for all roles
            </p>
          </div>
          <Link
            href="/permissions"
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm hover:bg-gray-50"
          >
            View Matrix
          </Link>
        </div>
      </div>
    </div>
  );
}
