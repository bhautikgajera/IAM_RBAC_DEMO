'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

const DescopeFlow = dynamic(
  () => import('@descope/nextjs-sdk').then((mod) => mod.Descope),
  { ssr: false }
);

export default function SignInPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Sign In</h1>
        <DescopeFlow
          flowId="sign-up-or-in"
          onSuccess={() => router.push('/dashboard')}
          onError={(e: CustomEvent) => console.error('Descope error:', e.detail)}
        />
      </div>
    </div>
  );
}
