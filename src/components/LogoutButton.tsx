'use client';

import { useDescope } from '@descope/nextjs-sdk/client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export default function LogoutButton({ className }: { className?: string }) {
  const sdk = useDescope();
  const router = useRouter();

  const handleLogout = useCallback(async () => {
    await sdk.logout();
    router.push('/sign-in');
  }, [sdk, router]);

  return (
    <button
      onClick={handleLogout}
      className={className ?? 'text-sm text-gray-600 hover:text-gray-900'}
    >
      Sign Out
    </button>
  );
}
