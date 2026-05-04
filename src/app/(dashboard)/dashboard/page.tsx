import { getCurrentUser } from '@/lib/auth/session';
import { redirect } from 'next/navigation';
import AdminDashboard from '@/components/dashboard/AdminDashboard';
import RoleDashboard from '@/components/dashboard/RoleDashboard';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/sign-in');

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Welcome, {user.name}</h2>
      {user.role === 'Admin' ? (
        <AdminDashboard user={user} />
      ) : (
        <RoleDashboard user={user} />
      )}
    </div>
  );
}
