import Link from 'next/link';

interface AccessDeniedProps {
  title?: string;
  message?: string;
  backHref?: string;
  backLabel?: string;
}

export default function AccessDenied({
  title = 'Access Denied',
  message = 'You do not have permission to view this resource.',
  backHref = '/dashboard',
  backLabel = 'Back to Dashboard',
}: AccessDeniedProps) {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center max-w-md p-8">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">403</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-500 mb-8">{message}</p>
        <Link
          href={backHref}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 text-sm"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
