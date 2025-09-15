
import { Sidebar } from '@/components/dashboard/sidebar';
import type { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 md:p-8 bg-muted/40">
        {children}
      </main>
    </div>
  );
}
