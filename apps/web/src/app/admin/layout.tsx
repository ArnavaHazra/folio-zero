import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const metadata: Metadata = {
    title: {
        default: 'Admin Dashboard',
        template: '%s | Admin',
    },
    robots: { index: false, follow: false },
};

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/admin/login');
    }

    return (
        <div className="min-h-screen flex">
            <AdminSidebar user={session.user} />
            <main className="flex-1 p-6 lg:p-8 ml-64">
                {children}
            </main>
        </div>
    );
}
