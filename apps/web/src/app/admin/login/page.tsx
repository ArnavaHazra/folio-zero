import type { Metadata } from 'next';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

export const metadata: Metadata = {
    title: 'Admin Login',
    robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <AdminLoginForm />
        </div>
    );
}
