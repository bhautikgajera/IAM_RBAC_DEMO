'use client';

import dynamic from 'next/dynamic';

const DescopeFlow = dynamic(
  () => import('@descope/nextjs-sdk').then((mod) => mod.Descope),
  { ssr: false }
);

export default function MfaEnrollmentPage() {
  return (
    <div className="max-w-lg mx-auto py-10">
      <h1 className="text-2xl font-bold mb-2">MFA Enrollment</h1>
      <p className="text-gray-500 mb-6">
        Set up two-factor authentication using an authenticator app (TOTP).
      </p>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <DescopeFlow
          flowId="mfa-enrollment"
          onSuccess={() => window.location.reload()}
          onError={(e: CustomEvent) => console.error('MFA error:', e.detail)}
        />
      </div>
    </div>
  );
}
