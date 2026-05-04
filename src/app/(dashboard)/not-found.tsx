import Link from 'next/link';

export default function DashboardNotFound() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
        <p className="text-gray-500 mb-8">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
