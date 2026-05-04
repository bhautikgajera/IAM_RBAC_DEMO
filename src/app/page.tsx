import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Accounting IAM/RBAC Demo</h1>
        <p className="text-gray-600 mb-8">
          Descope Authentication + Role-Based Access Control
        </p>
        <Link
          href="/sign-in"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
